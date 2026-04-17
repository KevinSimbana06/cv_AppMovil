import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";
import { EPNPalette } from "../constants/theme";

interface NavigationButtonProps{
    title: string;
    onPress: () => void;
    variant?: "primary" | "secondary"| "danger";
    style?: ViewStyle;
}


export const NavigationButton =({
    title,
    onPress,
    variant = "primary",
    style,
}: NavigationButtonProps) => {
    return(
        <TouchableOpacity
        style={[styles.button, styles[variant], style]}
        onPress={onPress}
        activeOpacity={0.8}>
        
        <Text
        style={[styles.text, variant ==="secondary" && styles.textSecondary]}
    >
            {title}
        </Text>
        </TouchableOpacity>
    )

    
};

const styles = StyleSheet.create({
        button:{
            padding: 16,
            borderRadius: 8,
            alignItems: "center",
            justifyContent: "center",
            marginVertical: 8,
        },
        primary:{
            backgroundColor: EPNPalette.primary,
        },
        secondary:{
            backgroundColor: "transparent",
            borderWidth: 2,
            borderColor: EPNPalette.accent,
        },
        danger:{
            backgroundColor: EPNPalette.error,
        },
        text:{
            color: EPNPalette.textOnPrimary,
            fontSize: 16,
            fontWeight: "600",
        },
        textSecondary:{
            color: EPNPalette.accent,
        },
});