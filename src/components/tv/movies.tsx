import { FlashList } from "@shopify/flash-list";
import React from 'react';
import { StyleSheet } from 'react-native';
import MoviesList from "../shared/movie-list";
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';


import { Movie, TVShow } from "@/types";

const TvMovies = ({ data, title }: { data: (Movie | TVShow)[], title: string }) => {
    return (
        <ThemedView style={styles.posterContainer}>
            <ThemedView style={styles.header}>
                <ThemedText type="title" themeColor="textSecondary">{title}</ThemedText>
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

export default TvMovies

const styles = StyleSheet.create({
    posterContainer: {
        paddingVertical: 15,
        paddingHorizontal: 10,
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
    },
    header: {
        paddingHorizontal: 10,
    }
});
