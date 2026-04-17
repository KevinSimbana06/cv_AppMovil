import { Stack } from "expo-router";
import { EPNPalette } from "../constants/theme";
import { CVProvider } from "../context/CVContext";

export default function RootLayout(){
    return(
      <CVProvider>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: EPNPalette.primary },
            headerTintColor: EPNPalette.textOnPrimary,
            headerTitleStyle: { fontWeight: "bold" },
            contentStyle: { backgroundColor: EPNPalette.background },
          }}>

            <Stack.Screen name="index" 
            options={{
              title: "Crear CV",
              headerShown:true,
            }}/>

            <Stack.Screen name="personal_info"
            options={{
              title: "Información Personal",
            }}/>

            <Stack.Screen name="experience"
            options={{
              title: "Experiencia Laboral",
            }}/>


            <Stack.Screen name="education"
            options={{
              title: "Educación",
            }}/>

            <Stack.Screen name="preview"
            options={{
              title: "Vista Previa",
              presentation: "modal",
            }}/>    

        </Stack>
      </CVProvider>
    );
}