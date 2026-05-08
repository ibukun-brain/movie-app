import { makeImgPath } from '@/utils/image'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import React from 'react'
import { StyleSheet, TouchableOpacity } from 'react-native'
import { ThemedText } from '../themed-text'
import { ThemedView } from '../themed-view'

import { Movie, TVShow } from '@/types'

const MoviesList = ({ movie }: { movie: Movie | TVShow }) => {
    const movieTitle = 'title' in movie ? (movie.original_title || movie.title) : (movie.original_name || movie.name)
    const handlePress = () => {
        router.push({
            pathname: "/movie-detail",
            params: {
                id: movie.id,
                movie: JSON.stringify(movie)
            }
        })
    }
    return (
        <ThemedView style={styles.container}>
            <TouchableOpacity onPress={handlePress}>
                <Image
                    source={{ uri: makeImgPath(movie.poster_path || "") }}
                    style={styles.poster}
                />
                <ThemedView style={styles.movieTitleContainer}>
                    <ThemedText type="smallBold" themeColor="textSecondary" style={styles.alignTextCenter}>{movieTitle?.slice(0, 11)} {movieTitle?.length! > 11 ? "..." : ""}</ThemedText>
                    <ThemedText type="small" themeColor="textSecondary" style={styles.alignTextCenter}>{movie.vote_average > 0 ? `⭐ ${movie.vote_average.toFixed(1)}/10` : "Not Rated"}</ThemedText>
                </ThemedView>
            </TouchableOpacity>
        </ThemedView>
    )
}

export default MoviesList

const styles = StyleSheet.create({
    movieTitleContainer: {
        maxWidth: 150,
    },
    alignTextCenter: {
        textAlign: "center"
    },
    container: {
        marginTop: 10,
        gap: 5,
        paddingHorizontal: 5,
    },
    poster: {
        width: 120,
        height: 200,
        borderRadius: 10,
    },
})