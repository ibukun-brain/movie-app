import { makeImgPath } from '@/utils/image'
import { Image } from 'expo-image'
import React from 'react'
import { StyleSheet } from 'react-native'
import { ThemedText } from './themed-text'
import { ThemedView } from './themed-view'

interface SlideProps {
    poster_path: string | null,
    original_title: string | null,
    vote_average: number,
    overview: string,
}

export const MovieSlide = ({ movie }: { movie: SlideProps }) => {
    return (
        <ThemedView style={styles.posterContainer}>
            <Image source={{ uri: makeImgPath(movie.poster_path ?? "") }} style={styles.poster} />
            <ThemedView style={styles.posterDetail}>
                <ThemedText type="title" themeColor="textSecondary">{movie.original_title!}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary"  >{movie.vote_average > 0 ? `⭐ ${movie.vote_average.toFixed(1)}/10` : "Not Rated"}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary" >{movie.overview.slice(0, 100)}...</ThemedText>
            </ThemedView>
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    posterContainer: {
        gap: 10,
        paddingTop: 50,
        flexDirection: "row",
        backgroundColor: "transparent",
        width: "50%",
        justifyContent: "center",
        alignItems: "flex-start",
    },
    poster: {
        width: 120,
        height: 200,
        borderRadius: 10,
    },
    posterDetail: {
        gap: 5,
        backgroundColor: "transparent"
    },
});
