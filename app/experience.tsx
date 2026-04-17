import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import DatePicker from "react-native-date-picker";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { EPNPalette } from "../constants/theme";
import { useCVContext } from "../context/CVContext";
import { Experience } from "../types/cv.types";

export default function ExperienceScreen() {
  const router = useRouter();
  const { cvData, addExperience, deleteExperience } = useCVContext();
  
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const [formData, setFormData] = useState<Omit<Experience, "id">>({
    company: "",
    position: "",
    startDate: new Date(),
    endDate: new Date(),
    description: "",
  });

  const handleAdd = () => {
    if (!formData.company || !formData.position || !formData.startDate) {
      Alert.alert(
        "Error",
        "Por favor completa al menos empresa, cargo y fecha de inicio"
      );
      return;
    }

    const newExperience: Experience = {
      id: Date.now().toString(),
      ...formData,
    };

    addExperience(newExperience);

    // Limpiar formulario
    setFormData({
      company: "",
      position: "",
      startDate: new Date(),
      endDate: new Date(),
      description: "",
    });

    Alert.alert("Éxito", "Experiencia agregada correctamente");
  };

  const handleDelete = (id: string) => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar esta experiencia?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => deleteExperience(id),
      },
    ]);
  };

  const formatDate = (date: Date) =>
    new Date(date).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Agregar Nueva Experiencia</Text>

        <InputField
          label="Empresa *"
          placeholder="Nombre de la empresa"
          value={formData.company}
          onChangeText={(text) => setFormData({ ...formData, company: text })}
        />

        <InputField
          label="Cargo *"
          placeholder="Tu posición"
          value={formData.position}
          onChangeText={(text) => setFormData({ ...formData, position: text })}
        />

        <View style={styles.dateFieldContainer}>
          <Text style={styles.dateFieldLabel}>Fecha de Inicio *</Text>
          <Pressable
            style={styles.dateButton}
            onPress={() => setShowStartPicker((prev) => !prev)}
          >
          <Text style={styles.dateButtonText}>{formatDate(formData.startDate)}</Text>
          </Pressable>
          {showStartPicker && (
            <DatePicker
              mode="date"
              date={formData.startDate}
              maximumDate={new Date()}
              onDateChange={(date) => {
                setFormData((prev) => {
                  const nextEndDate = date > prev.endDate ? date : prev.endDate;
                  return { ...prev, startDate: date, endDate: nextEndDate };
                });
              }}
            />
          )}
        </View>

        <View style={styles.dateFieldContainer}>
          <Text style={styles.dateFieldLabel}>Fecha de Fin</Text>
          <Pressable
            style={styles.dateButton}
            onPress={() => setShowEndPicker((prev) => !prev)}
          >
            <Text style={styles.dateButtonText}>{formatDate(formData.endDate)}</Text>
          </Pressable>
          {showEndPicker && (
            <DatePicker
              mode="date"
              date={formData.endDate}
              minimumDate={formData.startDate}
              maximumDate={new Date()}
              onDateChange={(date) =>
                setFormData((prev) => ({ ...prev, endDate: date }))
              }
            />
          )}
        </View>

        <InputField
          label="Descripción"
          placeholder="Describe tus responsabilidades y logros..."
          value={formData.description}
          onChangeText={(text) =>
            setFormData({ ...formData, description: text })
          }
          multiline
          numberOfLines={4}
          style={{ height: 100, textAlignVertical: "top" }}
        />

        <NavigationButton title="Agregar Experiencia" onPress={handleAdd} />

        {cvData.experiences.length > 0 && (
          <>
            <Text style={styles.listTitle}>Experiencias Agregadas</Text>
            {cvData.experiences.map((exp) => (
              <View key={exp.id} style={styles.card}>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{exp.position}</Text>
                  <Text style={styles.cardSubtitle}>{exp.company}</Text>
                  <Text style={styles.cardDate}>
                    {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(exp.id)}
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
  dateFieldContainer: {
    marginBottom: 12,
  },
  dateFieldLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: EPNPalette.textPrimary,
    marginBottom: 8,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: EPNPalette.accent,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: EPNPalette.surface,
  },
  dateButtonText: {
    fontSize: 16,
    color: EPNPalette.textPrimary,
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
