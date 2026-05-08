import React from 'react';
import { StyleSheet, View, useColorScheme } from 'react-native';
import Skeleton from 'react-native-reanimated-skeleton';

const UpcomingCardSkeleton = () => {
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
                        flexDirection: 'row',
                        key: 'row',
                        children: [
                            {
                                key: 'poster',
                                width: 120,
                                height: 200,
                                borderRadius: 10,
                            },
                            {
                                key: 'details',
                                marginLeft: 15,
                                flex: 1,
                                justifyContent: 'center',
                                children: [
                                    {
                                        key: 'title',
                                        width: '80%',
                                        height: 20,
                                        borderRadius: 4,
                                        marginBottom: 10,
                                    },
                                    {
                                        key: 'date',
                                        width: '40%',
                                        height: 15,
                                        borderRadius: 4,
                                        marginBottom: 10,
                                    },
                                    {
                                        key: 'overview1',
                                        width: '100%',
                                        height: 12,
                                        borderRadius: 4,
                                        marginBottom: 5,
                                    },
                                    {
                                        key: 'overview2',
                                        width: '90%',
                                        height: 12,
                                        borderRadius: 4,
                                        marginBottom: 5,
                                    },
                                    {
                                        key: 'overview3',
                                        width: '60%',
                                        height: 12,
                                        borderRadius: 4,
                                    },
                                ]
                            }
                        ]
                    }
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
        width: '100%',
        height: 200,
    },
});

export default UpcomingCardSkeleton;
