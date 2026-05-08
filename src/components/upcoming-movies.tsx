import { FlashList } from '@shopify/flash-list';
import { StyleSheet } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import UpcomingMoviesList from './upcoming-movie-list';


import { Movie } from "@/types";

const UpcomingMovies = ({ data }: { data: Movie[] }) => {
    if (!data || data.length === 0) return null;

    return (
        <ThemedView style={styles.container}>
            <ThemedView style={styles.header}>
                <ThemedText type="title" themeColor="textSecondary">Upcoming Movies</ThemedText>
            </ThemedView>
            <ThemedView style={{ flex: 1 }}>
                <FlashList
                    data={data}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        paddingHorizontal: 5,
                    }}
                    renderItem={({ item }) => <UpcomingMoviesList movie={item} />}
                />
            </ThemedView>
        </ThemedView>
    )
}

export default UpcomingMovies

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 10,
        paddingHorizontal: 10,
    },
    header: {
        paddingHorizontal: 10,
    }
});
