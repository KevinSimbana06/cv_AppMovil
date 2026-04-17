import React from "react";

import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { EPNPalette } from "../constants/theme";


interface InputFieldPops extends TextInputProps {
    label: string;
    error?: string;
}


export const InputField= ({label, error ,  ...props}: InputFieldPops) => {
    return(
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <TextInput style={[styles.input, error && styles.inputError]}
            placeholderTextColor={EPNPalette.accent}
            {...props}
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};


const styles = StyleSheet.create({
    container:{
        marginBottom: 16,
    },
    label:{
        fontSize: 16,
        fontWeight: "600",
        color:EPNPalette.primary,
        marginBottom: 8,
    },
    input:{
        borderWidth: 1,
        borderColor: EPNPalette.accent,
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: EPNPalette.surface,
        color: EPNPalette.textPrimary,
    },
    inputError:{
        borderColor: EPNPalette.error,
    },
    errorText:{
        color: EPNPalette.error,
        marginTop: 4,
        fontSize: 12,
    }
});