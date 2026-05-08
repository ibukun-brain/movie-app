import React from 'react';
import { StyleSheet, View, useColorScheme } from 'react-native';
import Skeleton from 'react-native-reanimated-skeleton';

const BannerSkeleton = () => {
    const isDark = useColorScheme() === 'dark';
    const highlightColor = isDark ? '#333' : '#E1E9EE';
    const backgroundColor = isDark ? '#222' : '#F2F8FB';

    return (
        <Skeleton
            containerStyle={styles.container}
            isLoading={true}
            highlightColor={highlightColor}
            boneColor={backgroundColor}
            layout={[
                {
                    key: 'banner',
                    width: '100%',
                    height: 350,
                    borderBottomLeftRadius: 30,
                    borderBottomRightRadius: 30,
                },
            ]}
        >
            <View style={styles.container} />
        </Skeleton>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 350,
    },
});

export default BannerSkeleton;
