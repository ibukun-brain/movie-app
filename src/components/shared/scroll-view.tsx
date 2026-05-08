import { BottomTabInset, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { PropsWithChildren } from "react";
import { Platform, RefreshControl, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";


type ScrollerProps = {
    onRefresh?: () => void;
    isRefreshing?: boolean;
} & PropsWithChildren

const Scroller = ({ children, onRefresh, isRefreshing }: ScrollerProps) => {
    const safeAreaInsets = useSafeAreaInsets();
    const theme = useTheme();
    const insets = {
        ...safeAreaInsets,
        bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
    };
    const contentPlatformStyle = Platform.select({
        android: {
            paddingTop: 0,
            paddingLeft: insets.left,
            paddingRight: insets.right,
            paddingBottom: insets.bottom,
            backgroundColor: "transparent",
        },
        web: {
            paddingTop: Spacing.six,
            paddingBottom: Spacing.four,
        },
    });

    return (
        <ScrollView
            style={[styles.scrollView, { backgroundColor: theme.background }]}
            contentInset={insets}
            contentContainerStyle={contentPlatformStyle}
            showsVerticalScrollIndicator={false}
            refreshControl={
                <RefreshControl
                    refreshing={isRefreshing ?? false}
                    onRefresh={onRefresh}
                />
            }
        >
            {children}
        </ScrollView>
    );
};

export default Scroller;

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
    },
})