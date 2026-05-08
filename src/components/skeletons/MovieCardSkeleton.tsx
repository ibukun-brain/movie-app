import React from 'react';
import { StyleSheet, View, useColorScheme } from 'react-native';
import Skeleton from 'react-native-reanimated-skeleton';

const MovieCardSkeleton = () => {
    const isDark = useColorScheme() === 'dark';
    const highlightColor = isDark ? '#333' : '#E1E9EE';
    const backgroundColor = isDark ? '#222' : '#F2F8FB';

    return (
        <View style={styles.outerContainer}>
            <Skeleton
                containerStyle={styles.container}
                isLoading={true}
                highlightColor={highlightColor}
                boneColor={backgroundColor}
                layout={[
                    {
                        key: 'poster',
                        width: 120,
                        height: 200,
                        borderRadius: 10,
                    },
                    {
                        key: 'title',
                        width: 100,
                        height: 15,
                        marginTop: 10,
                        borderRadius: 4,
                        alignSelf: 'center'
                    },
                    {
                        key: 'rating',
                        width: 60,
                        height: 12,
                        marginTop: 5,
                        borderRadius: 4,
                        alignSelf: 'center'
                    },
                ]}
            >
                <View style={styles.container} />
            </Skeleton>
        </View>
    );
};

const styles = StyleSheet.create({
    outerContainer: {
        marginTop: 10,
        paddingHorizontal: 5,
    },
    container: {
        width: 120,
        alignItems: 'center'
    },
});

export default MovieCardSkeleton;
