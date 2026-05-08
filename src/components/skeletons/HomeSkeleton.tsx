// import Scroller from '@/components/shared/scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import BannerSkeleton from './BannerSkeleton';
import MovieCardSkeleton from './MovieCardSkeleton';
import UpcomingCardSkeleton from './UpcomingCardSkeleton';

const HomeSkeleton = () => {
    return (
        <ThemedView style={{ flex: 1 }}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <BannerSkeleton />

                <ThemedView style={styles.section}>
                    <ThemedView style={styles.header}>
                        <ThemedText type="title" themeColor="textSecondary">Trending Movies</ThemedText>
                    </ThemedView>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 10 }}>
                        {[1, 2, 3, 4].map((i) => (
                            <MovieCardSkeleton key={i} />
                        ))}
                    </ScrollView>
                </ThemedView>

                <ThemedView style={styles.section}>
                    <ThemedView style={styles.header}>
                        <ThemedText type="title" themeColor="textSecondary">Upcoming Movies</ThemedText>
                    </ThemedView>
                    <View style={{ paddingHorizontal: 10 }}>
                        {[1, 2, 3].map((i) => (
                            <UpcomingCardSkeleton key={i} />
                        ))}
                    </View>
                </ThemedView>
            </ScrollView>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    section: {
        paddingVertical: 10,
        paddingHorizontal: 10,
    },
    header: {
        paddingHorizontal: 10,
        marginBottom: 5,
    }
});

export default HomeSkeleton;
