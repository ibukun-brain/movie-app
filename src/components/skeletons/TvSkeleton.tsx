import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import MovieCardSkeleton from './MovieCardSkeleton';

const TvSkeleton = () => {
    return (
        <ThemedView style={{ flex: 1 }}>
            {[1, 2, 3].map((section) => (
                <ThemedView key={section} style={styles.section}>
                    <ThemedView style={styles.header}>
                        <ThemedText type="title" themeColor="textSecondary">
                            {section === 1 ? 'Airing Today TV' : section === 2 ? 'Trending TV' : 'Top Rated TV'}
                        </ThemedText>
                    </ThemedView>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 10 }}>
                        {[1, 2, 3, 4].map((i) => (
                            <MovieCardSkeleton key={i} />
                        ))}
                    </ScrollView>
                </ThemedView>
            ))}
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

export default TvSkeleton;
