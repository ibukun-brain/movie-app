import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { ActivityIndicator, StyleSheet } from "react-native";
import { ThemedView } from "./themed-view";

const Loader = () => {
    const scheme = useColorScheme();
    const colors = Colors[scheme === "unspecified" ? "light" : scheme];
    return (
        <ThemedView style={styles.loaderContainer}>
            <ActivityIndicator size={"large"} color={colors.activeElement} />
        </ThemedView>
    )
}

export default Loader

const styles = StyleSheet.create({
    loaderContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});