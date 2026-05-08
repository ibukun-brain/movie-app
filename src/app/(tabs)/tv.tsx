import Loader from "@/components/loader";
import Scroller from "@/components/shared/scroll-view";
import TvMovies from "@/components/tv/movies";
import TvSkeleton from "@/components/skeletons/TvSkeleton";
import { fetchTVAiringToday, fetchTVTopRated, fetchTVTrending } from "@/utils/api";
import { useQueries, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const TvScreen = () => {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const queryClient = useQueryClient();
  const {
    data: moviesData,
    isLoading,
    isError,
  } = useQueries({
    queries: [
      {
        queryKey: ["tv", "airing_today"],
        queryFn: fetchTVAiringToday,
      },
      {
        queryKey: ["tv", "top_rated"],
        queryFn: fetchTVTopRated,
      },
      {
        queryKey: ["tv", "trending"],
        queryFn: fetchTVTrending,
      },
    ],
    combine: (results) => {
      return {
        data: {
          airingToday: results[0].data,
          topRated: results[1].data,
          trending: results[2].data,
        },
        isLoading: results.some((result) => result.isLoading),
        isError: results.some((result) => result.isError),
      };
    },
  });

  const onRefresh = async () => {
    setIsRefreshing(true);
    await queryClient.refetchQueries({ queryKey: ["movies"] });
    setIsRefreshing(false);
  };

  if (isLoading) {
    return (
      <TvSkeleton />
    );
  }

  if (isError) {
    Alert.alert("Error fetching movies");
  }

  const tvAiringToday = moviesData?.airingToday?.results || [];
  const tvTopRated = moviesData?.topRated?.results || [];
  const tvTrending = moviesData?.trending?.results || [];

  return (<SafeAreaView style={{ flex: 1 }}>
    <Scroller onRefresh={onRefresh} isRefreshing={isRefreshing}>
      <TvMovies title="Airing Today TV" data={tvAiringToday || []} />
      <TvMovies title="Trending TV" data={tvTrending || []} />
      <TvMovies title="Top Rated TV" data={tvTopRated || []} />
    </Scroller>
  </SafeAreaView>)
}
export default TvScreen;
