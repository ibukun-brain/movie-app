import React from 'react';
import { StyleSheet, View, useColorScheme, ScrollView } from 'react-native';
import Skeleton from 'react-native-reanimated-skeleton';

const DetailSkeleton = () => {
    const isDark = useColorScheme() === 'dark';
    const highlightColor = isDark ? '#333' : '#E1E9EE';
    const backgroundColor = isDark ? '#222' : '#F2F8FB';

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <Skeleton
                containerStyle={styles.headerContainer}
                isLoading={true}
                highlightColor={highlightColor}
                boneColor={backgroundColor}
                layout={[
                    {
                        key: 'backdrop',
                        width: '100%',
                        height: 350,
                    },
                    {
                        key: 'poster-row',
                        flexDirection: 'row',
                        position: 'absolute',
                        bottom: 0,
                        left: 20,
                        alignItems: 'flex-end',
                        children: [
                            {
                                key: 'poster',
                                width: 120,
                                height: 200,
                                borderRadius: 10,
                                marginBottom: 10,
                            },
                            {
                                key: 'title',
                                width: 200,
                                height: 40,
                                marginLeft: 15,
                                marginBottom: 20,
                                borderRadius: 4,
                            }
                        ]
                    }
                ]}
            >
                <View style={styles.headerPlaceholder} />
            </Skeleton>

            <View style={styles.content}>
                <Skeleton
                    containerStyle={styles.overviewContainer}
                    isLoading={true}
                    highlightColor={highlightColor}
                    boneColor={backgroundColor}
                    layout={[
                        { key: 'line1', width: '100%', height: 15, marginBottom: 10, borderRadius: 4 },
                        { key: 'line2', width: '100%', height: 15, marginBottom: 10, borderRadius: 4 },
                        { key: 'line3', width: '90%', height: 15, marginBottom: 10, borderRadius: 4 },
                        { key: 'line4', width: '80%', height: 15, borderRadius: 4 },
                    ]}
                >
                    <View style={styles.overviewPlaceholder} />
                </Skeleton>

                <View style={styles.videoSection}>
                    <Skeleton
                        containerStyle={styles.videoTitleContainer}
                        isLoading={true}
                        highlightColor={highlightColor}
                        boneColor={backgroundColor}
                        layout={[{ key: 'video-title', width: 100, height: 25, borderRadius: 4 }]}
                    >
                        <View style={styles.videoTitlePlaceholder} />
                    </Skeleton>

                    {[1, 2].map((i) => (
                        <Skeleton
                            key={i}
                            containerStyle={styles.videoItemContainer}
                            isLoading={true}
                            highlightColor={highlightColor}
                            boneColor={backgroundColor}
                            layout={[{ key: `video-${i}`, width: '100%', height: 210, borderRadius: 12, marginTop: 15 }]}
                        >
                            <View style={styles.videoItemPlaceholder} />
                        </Skeleton>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerContainer: {
        width: '100%',
        height: 350,
    },
    headerPlaceholder: {
        width: '100%',
        height: 350,
    },
    content: {
        paddingHorizontal: 20,
        paddingVertical: 20,
    },
    overviewContainer: {
        width: '100%',
    },
    overviewPlaceholder: {
        width: '100%',
        height: 100,
    },
    videoSection: {
        marginTop: 30,
    },
    videoTitleContainer: {
        width: 100,
    },
    videoTitlePlaceholder: {
        width: 100,
        height: 25,
    },
    videoItemContainer: {
        width: '100%',
    },
    videoItemPlaceholder: {
        width: '100%',
        height: 210,
    }
});

export default DetailSkeleton;
