import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { EPNPalette } from "../constants/theme";
import { useCVContext } from "../context/CVContext";
import { Education } from "../types/cv.types";

export default function EducationScreen() {
  const router = useRouter();
  const { cvData, addEducation, deleteEducation } = useCVContext();
  const currentYear = new Date().getFullYear();

  const defaultValues: Omit<Education, "id"> = {
    institution: "",
    degree: "",
    field: "",
    graduationYear: "",
  };

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Omit<Education, "id">>({
    mode: "onChange",
    defaultValues,
  });

  const onValidAdd = (formData: Omit<Education, "id">) => {
    const newEducation: Education = {
      id: Date.now().toString(),
      institution: formData.institution.trim(),
      degree: formData.degree.trim(),
      field: formData.field.trim(),
      graduationYear: formData.graduationYear.trim(),
    };

    addEducation(newEducation);

    reset(defaultValues);

    Alert.alert("Éxito", "Educación agregada correctamente");
  };

  const handleAdd = handleSubmit(onValidAdd);

  const handleDelete = (id: string) => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar esta educación?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => deleteEducation(id),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Agregar Nueva Educación</Text>

        <Controller
          control={control}
          name="institution"
          rules={{
            required: "La institución es obligatoria",
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <InputField
              label="Institución *"
              placeholder="Nombre de la universidad/institución"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              error={errors.institution?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="degree"
          rules={{
            required: "El título/grado es obligatorio",
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <InputField
              label="Título/Grado *"
              placeholder="Ej: Licenciatura, Maestría"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              error={errors.degree?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="field"
          render={({ field: { onChange, onBlur, value } }) => (
            <InputField
              label="Área de Estudio"
              placeholder="Ej: Ingeniería en Sistemas"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              error={errors.field?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="graduationYear"
          rules={{
            validate: (value) => {
              if (!value) {
                return true;
              }

              if (value.length !== 4) {
                return "El año debe tener 4 dígitos";
              }

              const year = Number(value);
              if (year < 1950) {
                return "Ingresa un año de graduación válido";
              }

              if (year > currentYear) {
                return "El año no puede ser mayor al actual";
              }

              return true;
            },
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <InputField
              label="Año de Graduación"
              placeholder="Ej: 2023"
              value={value}
              onBlur={onBlur}
              onChangeText={(text) => {
                const digitsOnly = text.replace(/\D/g, "").slice(0, 4);
                onChange(digitsOnly);
              }}
              keyboardType="numeric"
              error={errors.graduationYear?.message}
            />
          )}
        />

        <NavigationButton title="Agregar Educación" onPress={handleAdd} />

        {cvData.education.length > 0 && (
          <>
            <Text style={styles.listTitle}>Educación Agregada</Text>
            {cvData.education.map((edu) => (
              <View key={edu.id} style={styles.card}>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{edu.degree}</Text>
                  <Text style={styles.cardSubtitle}>{edu.field}</Text>
                  <Text style={styles.cardInstitution}>{edu.institution}</Text>
                  <Text style={styles.cardDate}>{edu.graduationYear}</Text>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(edu.id)}
                >
                  <Text style={styles.deleteButtonText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}

        <NavigationButton
          title="Volver"
          onPress={() => router.back()}
          variant="secondary"
          style={{ marginTop: 16 }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EPNPalette.background,
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: EPNPalette.primary,
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: EPNPalette.primary,
    marginTop: 24,
    marginBottom: 12,
  },
  card: {
    backgroundColor: EPNPalette.surface,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: EPNPalette.primary,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: EPNPalette.accent,
    marginBottom: 4,
  },
  cardInstitution: {
    fontSize: 14,
    color: EPNPalette.accent,
    marginBottom: 2,
  },
  cardDate: {
    fontSize: 12,
    color: EPNPalette.accent,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: EPNPalette.error,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    color: EPNPalette.textOnPrimary,
    fontSize: 18,
    fontWeight: "bold",
  },
});
