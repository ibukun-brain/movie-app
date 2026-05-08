import { MovieSlide } from "@/components/movie-slide";
import Scroller from "@/components/shared/scroll-view";
import { ThemedView } from "@/components/themed-view";
import TrendingMovies from "@/components/trending-movies";
import UpcomingMovies from "@/components/upcoming-movies";
import { Movie } from "@/types";
import { fetchNowPlayingMovies, fetchTrendingMovies, fetchUpcomingMovies } from "@/utils/api";
import { makeImgPath } from "@/utils/image";
import { useQueries, useQueryClient } from "@tanstack/react-query";
import { BlurView } from "expo-blur";
import { ImageBackground } from 'expo-image';
import { router } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, useColorScheme } from "react-native";
import Swiper from "react-native-swiper";

import HomeSkeleton from "@/components/skeletons/HomeSkeleton";

const Movies = () => {
  const [isRefreshing, setIsRefreshing] = useState(false)
  const queryClient = useQueryClient();

  const onRefresh = async () => {
    setIsRefreshing(true);
    await queryClient.refetchQueries({ queryKey: ["movies"] });
    setIsRefreshing(false);
  };
  const scheme = useColorScheme();

  const {
    data: moviesData,
    isLoading,
    isError,
  } = useQueries({
    queries: [
      {
        queryKey: ["movies", "nowPlaying"],
        queryFn: fetchNowPlayingMovies,
      },
      {
        queryKey: ["movies", "upcoming"],
        queryFn: fetchUpcomingMovies,
      },
      {
        queryKey: ["movies", "trending"],
        queryFn: fetchTrendingMovies,
      },
    ],
    combine: (results) => {
      return {
        data: {
          nowPlaying: results[0].data,
          upcoming: results[1].data,
          trending: results[2].data,
        },
        isLoading: results.some((result) => result.isLoading),
        isError: results.some((result) => result.isError),
      };
    },
  });

  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync();
    }
  }, [isLoading]);

  if (isLoading) {
    return <HomeSkeleton />;
  }

  if (isError) {
    Alert.alert("Error fetching movies");
  }

  const nowPlayingMovies = moviesData.nowPlaying?.results || [];
  const upcomingMovies = moviesData.upcoming?.results || [];
  const trendingMovies = moviesData.trending?.results || [];

  return (
    // <SafeAreaView style={{ flex: 1 }}>
    <Scroller
      onRefresh={onRefresh}
      isRefreshing={isRefreshing}
    >
      {/* Now Playing Movies (Sticky Slider) */}
      <ThemedView>
        <Swiper
          showsPagination={false}
          style={{ height: 350 }}
          containerStyle={{ flex: 1 }}
          autoplay={true}
        >
          {nowPlayingMovies.map((movie: Movie) => (
            <ThemedView key={movie.id} style={{ flex: 1 }}>
              <Pressable
                style={{ flex: 1 }}
                onPress={() => router.push({ pathname: "/movie-detail", params: { movie: JSON.stringify(movie) } })}
              >
                <ImageBackground
                  imageStyle={{ borderBottomLeftRadius: 30, borderBottomRightRadius: 30 }}
                  source={{ uri: makeImgPath(movie.backdrop_path ?? "") }}
                  style={StyleSheet.absoluteFill}
                  blurRadius={20}
                >
                  <BlurView
                    intensity={50}
                    style={styles.blurContainer}
                    tint={scheme === "light" ? "light" : "dark"}
                  >
                    <MovieSlide movie={movie} />
                  </BlurView>
                </ImageBackground>
              </Pressable>
            </ThemedView>
          ))}
        </Swiper>
      </ThemedView>

      {/* Trending Movies */}
      <TrendingMovies data={trendingMovies} />
      {/* Upcoming Movies */}
      <UpcomingMovies data={upcomingMovies} />
    </Scroller>
    // </SafeAreaView>
  );
};

export default Movies;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  blurContainer: {
    ...StyleSheet.absoluteFill,
    justifyContent: "center",
    alignItems: "center",
  },
});
