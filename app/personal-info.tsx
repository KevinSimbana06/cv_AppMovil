import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { EPNPalette } from "../constants/theme";
import { useCVContext } from "../context/CVContext";
import { PersonalInfo } from "../types/cv.types";



export default function PersonalInfoScreen() {
    const router = useRouter();
    const { cvData, updatePersonalInfo } = useCVContext();

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<PersonalInfo>({
        mode: "onChange",
        defaultValues: cvData.personalInfo,
    });

    useEffect(() => {
        reset(cvData.personalInfo);
    }, [cvData.personalInfo, reset]);

    const onValidSave = (data: PersonalInfo) => {
        updatePersonalInfo({
            ...data,
            fullName: data.fullName.trim(),
            email: data.email.trim(),
            phone: data.phone.trim(),
            location: data.location.trim(),
            summary: data.summary.trim(),
        });
        Alert.alert("Éxito", "Información personal guardada", [
            { text: "OK", onPress: () => router.back()},
        ]);
    };

    const handleSave = handleSubmit(onValidSave);

    return(
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.content}>
                <Controller
                    control={control}
                    name="fullName"
                    rules={{
                        required: "El nombre completo es obligatorio",
                        minLength: {
                            value: 4,
                            message: "Debe tener al menos 4 caracteres",
                        },
                        validate: (value) =>
                            value.trim().length >= 4 || "Ingresa un nombre valido",
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <InputField
                            label="Nombre completo"
                            placeholder="Juan Perez"
                            value={value}
                            onBlur={onBlur}
                            onChangeText={onChange}
                            error={errors.fullName?.message}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="email"
                    rules={{
                        required: "El correo electrónico es obligatorio",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Ingrese un correo electrónico válido",
                        },
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <InputField
                            label="Correo electrónico"
                            placeholder="ejemplo@gmail.com"
                            value={value}
                            keyboardType="email-address"
                            onBlur={onBlur}
                            onChangeText={onChange}
                            autoCapitalize="none"
                            error={errors.email?.message}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="phone"
                    rules={{
                        validate: (value) => {
                            if (!value) {
                                return true;
                            }

                            if (!/^\d+$/.test(value)) {
                                return "El teléfono solo debe contener números";
                            }

                            return value.length <= 10 || "El teléfono debe tener máximo 10 dígitos";
                        },
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <InputField
                            label="Teléfono"
                            placeholder="0987654321"
                            value={value}
                            keyboardType="phone-pad"
                            onBlur={onBlur}
                            onChangeText={(text) => {
                                const digitsOnly = text.replace(/\D/g, "").slice(0, 10);
                                onChange(digitsOnly);
                            }}
                            error={errors.phone?.message}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="location"
                    rules={{
                        validate: (value) =>
                            !value || value.trim().length >= 2 || "La ubicación debe tener al menos 2 caracteres",
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <InputField
                            label="Ubicación"
                            placeholder="Ciudad, País"
                            value={value}
                            onBlur={onBlur}
                            onChangeText={onChange}
                            error={errors.location?.message}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="summary"
                    rules={{
                        maxLength: {
                            value: 400,
                            message: "El resumen no debe superar 400 caracteres",
                        },
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <InputField
                            label="Resumen Profesional"
                            placeholder="Breve descripción de tu perfil profesional"
                            value={value}
                            onBlur={onBlur}
                            onChangeText={onChange}
                            error={errors.summary?.message}
                            multiline
                            numberOfLines={4}
                            style={{ height: 100, textAlignVertical: "top" }}
                        />
                    )}
                />

                <NavigationButton title="Guardar" onPress={handleSave} />

                <NavigationButton 
                    title="Cancelar"
                    onPress={() => {router.back()}}
                    variant="secondary"
                />
             </View>
        </ScrollView>
    )
                
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: EPNPalette.background,
    },
    content:{
        padding: 20,
    },
});
