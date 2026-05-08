import { FlashList } from "@shopify/flash-list";
import React from 'react';
import { StyleSheet } from 'react-native';
import MoviesList from "./shared/movie-list";
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';


import { Movie } from "@/types";

const TrendingMovies = ({ data }: { data: Movie[] }) => {
    return (
        <ThemedView style={styles.posterContainer}>
            <ThemedView style={styles.header}>
                <ThemedText type="title" themeColor="textSecondary">Trending Movies</ThemedText>
            </ThemedView>
            <FlashList
                horizontal={true}
                data={data}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                    paddingHorizontal: 5
                }}
                renderItem={({ item }) => <MoviesList movie={item} />}
            />
        </ThemedView>
    )
}

export default TrendingMovies

const styles = StyleSheet.create({
    posterContainer: {
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
    },
    header: {
        paddingHorizontal: 10,
    }
});
