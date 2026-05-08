import { Movie } from '@/types';
import { makeImgPath } from '@/utils/image';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';


const UpcomingMoviesList = ({ movie }: { movie: Movie }) => {
    return (
        <ThemedView>
            <Pressable style={styles.container} onPress={() => router.push({ pathname: "/movie-detail", params: { movie: JSON.stringify(movie) } })}>
                <Image
                    source={{ uri: makeImgPath(movie.poster_path || "") }}
                    style={styles.poster}
                />
                <ThemedView style={styles.movieTitleContainer}>
                    <ThemedText type="subtitle" themeColor="textSecondary">{movie.original_title}</ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">{new Date(movie.release_date).toLocaleDateString("ko")}</ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">{movie.overview.slice(0, 180)} {movie.overview.length > 200 ? "..." : ""}</ThemedText>
                </ThemedView>
            </Pressable>
        </ThemedView>
    )
}

export default UpcomingMoviesList

const styles = StyleSheet.create({
    movieTitleContainer: {
        maxWidth: 250,
        gap: 6,
    },
    alignTextCenter: {
        textAlign: "center"
    },
    container: {
        marginTop: 10,
        gap: 15,
        paddingHorizontal: 5,
        flexDirection: "row",
    },
    poster: {
        width: 120,
        height: 200,
        borderRadius: 10,
    },
})