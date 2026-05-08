import { useTheme } from "@/hooks/use-theme";
import { StyleSheet, TextInput } from "react-native";
import { ThemedView } from "./themed-view";

interface InputProps {
    onChangeText: (text: string) => void
    onSubmitEditing: () => void,
    query: string
}

const Input = ({ onChangeText, onSubmitEditing, query }: InputProps) => {
    const theme = useTheme()
    const color = {
        // backgroundColor: theme.textSecondary,
        color: theme.textSecondary,
        borderColor: theme.textSecondary,
    }
    return (
        <ThemedView style={styles.container}>
            <TextInput value={query} onSubmitEditing={onSubmitEditing} onChangeText={onChangeText} style={[styles.input, color]} placeholder="Search for Movie or TV Show" placeholderTextColor={theme.textSecondary} returnKeyLabel="search"
                autoCorrect={true} returnKeyType="search" />
        </ThemedView>
    )
}

export default Input

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
        marginTop: 10
    },
    input: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 30,
        borderWidth: 1
    }
})