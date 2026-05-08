import Loader from '@/components/loader'
import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { useTheme } from '@/hooks/use-theme'
import { Movie } from '@/types'
import { getMovieDetail, getTvDetail } from '@/utils/api'
import { makeImgPath } from '@/utils/image'
import { Ionicons } from '@expo/vector-icons'
import { useQueries } from '@tanstack/react-query'
import { Image, ImageBackground } from 'expo-image'
import { LinearGradient } from "expo-linear-gradient"
import { useLocalSearchParams } from 'expo-router'
import React from 'react'
import { Pressable, ScrollView, Share, StyleSheet } from 'react-native'
import YoutubePlayer from 'react-native-youtube-iframe'


import DetailSkeleton from '@/components/skeletons/DetailSkeleton'

export default function MovieDetail() {
  const params = useLocalSearchParams()
  const movie: Movie = JSON.parse(params.movie as string)
  const theme = useTheme()
  const {
    data,
    isLoading,
    isError,
  } = useQueries({
    queries: [
      {
        queryKey: ["movie", movie.id],
        queryFn: getMovieDetail,
        // FIX: Movies use original_title, TV shows don't
        enabled: !!movie.original_title,
        staleTime: 1000 * 60 * 10, // 10 minutes
      },
      {
        queryKey: ["tv", movie.id],
        queryFn: getTvDetail,
        // FIX: TV shows use original_name
        enabled: !!movie.original_name && !movie.original_title,
        staleTime: 1000 * 60 * 10, // 10 minutes
      },
    ],
    combine: (results) => {
      return {
        data: {
          movie: results[0].data,
          tv: results[1].data,
        },
        isLoading: results.some((result) => result.isLoading),
        isError: results.some((result) => result.isError),
      };
    },
  });

  const movieDetail = data?.movie;
  const tvDetail = data?.tv;
  const hasData = !!(movieDetail || tvDetail);

  if (isLoading && !hasData) {
    return <DetailSkeleton />;
  }

  const handleShare = async () => {
    const url = movieDetail ? `https://www.themoviedb.org/movie/${movie.id}` : tvDetail?.homepage;

    if (url) {
      try {
        await Share.share({
          title: (movieDetail as any)?.original_title || (tvDetail as any)?.original_name || 'Share',
          url: url,
          message: url,
        });
      } catch (error) {
        console.error(error);
      }
    }
  }

  return (
    // <SafeAreaView >
    <ThemedView style={{ flex: 1 }}>
      <ScrollView>

        {/* Header */}
        <ThemedView style={{ flex: 1 }}>
          <ImageBackground source={{ uri: makeImgPath(movie.backdrop_path || "") }} style={styles.backgroundImage}>
            <LinearGradient colors={["transparent", theme.background]} style={StyleSheet.absoluteFill} />
            {/* Share Button */}
            <ThemedView style={styles.shareBtnContainer}>
              <Pressable onPress={handleShare}>
                <Ionicons name='share-outline' size={28} color={theme.activeElement} />
              </Pressable>
            </ThemedView>
            {/* Poster */}
            <ThemedView style={styles.posterContainer}>
              <ThemedView>
                <Image source={{ uri: makeImgPath(movie.poster_path || "") }} style={styles.poster} />
              </ThemedView>
              <ThemedView style={styles.posterDetail}>
                <ThemedText style={styles.posterTitle} type="title" themeColor="textSecondary">{(movie.original_title || movie.original_name)}</ThemedText>
              </ThemedView>
            </ThemedView>
          </ImageBackground>
        </ThemedView>

        {/* Overview*/}
        <ThemedView style={styles.overview}>
          <ThemedText type='small'>{movie.overview}</ThemedText>
        </ThemedView>

        {/* Movie or TV Detail */}
        {hasData && (
          <ThemedView style={styles.detail}>
            {((movieDetail?.videos?.results || tvDetail?.videos?.results || []).length > 0) && (
              <>
                <ThemedView style={{ flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 15 }}>
                  <Ionicons name="logo-youtube" size={24} color={theme.activeElement} />
                  <ThemedText type='subtitle'>Videos</ThemedText>
                </ThemedView>
                {(movieDetail?.videos?.results || tvDetail?.videos?.results || []).slice(0, 3).map((video) => (
                  <ThemedView key={video.id} style={styles.playerContainer}>
                    <YoutubePlayer
                      height={210}
                      videoId={video.key}
                    />
                  </ThemedView>
                ))}
                {/* {(movieDetail?.videos?.results || tvDetail?.videos?.results || []).slice(3).map((video) => (
                  <TouchableOpacity
                    key={video.id}
                    onPress={() => Linking.openURL(`https://www.youtube.com/watch?v=${video.key}`)}
                    style={styles.videoItem}
                  >
                    <ThemedText style={styles.videoTitle}>🎬 {video.name}</ThemedText>
                  </TouchableOpacity>
                ))} */}
              </>
            )}
          </ThemedView>
        )}


        {isError && !hasData && (
          <ThemedView style={[styles.detail, { alignItems: 'center', marginTop: 20 }]}>
            <ThemedText style={{ color: 'red' }}>Error loading details.</ThemedText>
          </ThemedView>
        )}

      </ScrollView>
    </ThemedView>
    // </SafeAreaView>
  )
}



const styles = StyleSheet.create({
  backgroundImage: {
    height: 350,
    paddingStart: 20,
    justifyContent: "space-between",
  },
  shareBtnContainer: {
    backgroundColor: "transparent",
    alignSelf: "flex-end",
    marginRight: 20,
    marginTop: 60,
  },
  detail: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  posterContainer: {
    backgroundColor: "transparent",
    justifyContent: "flex-start",
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 10,
  },
  posterDetail: {
    backgroundColor: "transparent",
    maxWidth: 200
  },
  posterTitle: {
    fontSize: 38,
    lineHeight: 44,
    marginBottom: 20
  },
  poster: {
    width: 120,
    height: 200,
    borderRadius: 10,
    marginBottom: 10
  },
  overview: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  videoItem: {
    marginBottom: 12,
    padding: 15,
    borderRadius: 12,
    backgroundColor: 'rgba(128, 128, 128, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(128, 128, 128, 0.1)',
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  playerContainer: {
    marginBottom: 10,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  playerTitleRow: {
    padding: 10,
    // paddingHorizontal:,
  },
})