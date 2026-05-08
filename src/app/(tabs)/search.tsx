import Input from "@/components/input";
import Loader from "@/components/loader";
import { ThemedView } from "@/components/themed-view";
import TvMovies from "@/components/tv/movies";
import SearchSkeleton from "@/components/skeletons/SearchSkeleton";
import { useDebounce } from "@/hooks/use-debounce";
import { searchMovies, searchTV } from "@/utils/api";
import { keepPreviousData, useQueries } from "@tanstack/react-query";
import { useState } from "react";
import { Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const SearchScreen = () => {
  const [query, setQuery] = useState("")
  const debouncedQuery = useDebounce(query, 500);

  const {
    data: searchResults,
    isLoading,
    isError,
  } = useQueries({
    queries: [
      {
        queryKey: ["search", "movies", debouncedQuery],
        queryFn: searchMovies,
        enabled: !!debouncedQuery,
        placeholderData: keepPreviousData,
      },
      {
        queryKey: ["search", "tv", debouncedQuery],
        queryFn: searchTV,
        enabled: !!debouncedQuery,
        placeholderData: keepPreviousData,
      },
    ],
    combine: (results) => {
      const movieResult = results[0];
      const tvResult = results[1];
      const hasQuery = !!debouncedQuery;

      return {
        data: {
          movieSearchResult: hasQuery ? movieResult.data : undefined,
          tvSearchResult: hasQuery ? tvResult.data : undefined,
        },
        isLoading: hasQuery && ((movieResult.isLoading && movieResult.fetchStatus !== 'idle') ||
          (tvResult.isLoading && tvResult.fetchStatus !== 'idle')),
        isError: movieResult.isError || tvResult.isError,
      };
    },
  });
  const onChangeText = (text: string) => {
    setQuery(text)
  }
  const onSubmitEditing = () => {
    if (query === "") return
  }

  if (isError) {
    Alert.alert("Error fetching movies");
  }

  const tvSearchResults = searchResults?.tvSearchResult?.results || [];
  const movieSearchResult = searchResults?.movieSearchResult?.results || [];

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ThemedView style={{ flex: 1 }}>
        <Input onChangeText={onChangeText} onSubmitEditing={onSubmitEditing} query={query} />

        {isLoading ? (
          <SearchSkeleton />
        ) : (
          <>
            {tvSearchResults.length > 0 && <TvMovies title="TV Results" data={tvSearchResults} />}
            {movieSearchResult.length > 0 && <TvMovies title="Movie Results" data={movieSearchResult} />}
          </>
        )}
      </ThemedView>
    </SafeAreaView >
  );
};

export default SearchScreen;
