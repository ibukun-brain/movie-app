import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import MovieCardSkeleton from './MovieCardSkeleton';

const SearchSkeleton = () => {
    return (
        <ThemedView style={{ flex: 1 }}>
            <ThemedView style={styles.section}>
                <ThemedView style={styles.header}>
                    <ThemedText type="title" themeColor="textSecondary">Movie Results</ThemedText>
                </ThemedView>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 10 }}>
                    {[1, 2, 3, 4].map((i) => (
                        <MovieCardSkeleton key={i} />
                    ))}
                </ScrollView>
            </ThemedView>

            <ThemedView style={styles.section}>
                <ThemedView style={styles.header}>
                    <ThemedText type="title" themeColor="textSecondary">TV Results</ThemedText>
                </ThemedView>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 10 }}>
                    {[1, 2, 3, 4].map((i) => (
                        <MovieCardSkeleton key={i} />
                    ))}
                </ScrollView>
            </ThemedView>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    section: {
        paddingVertical: 15,
        paddingHorizontal: 10,
    },
    header: {
        paddingHorizontal: 10,
        marginBottom: 5,
    }
});

export default SearchSkeleton;
