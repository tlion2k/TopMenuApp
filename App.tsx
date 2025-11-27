// App.js
// Ejemplo básico de Expo + React Navigation con menú superior (Top Tabs)

import * as React from "react";
import { Text, View, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// 1. Creamos el "Tab Navigator" para el menú superior
const Tab = createMaterialTopTabNavigator();

// 2. Definimos algunas pantallas simples

function HomeScreen() {
  return (
    <View style={[styles.screen, { backgroundColor: "#eef2ff" }]}>
      <Text style={styles.title}>Home</Text>
      <Text>Esta es la pantalla principal.</Text>
    </View>
  );
}

function ProfileScreen() {
  return (
    <View style={[styles.screen, { backgroundColor: "#ecfeff" }]}>
      <Text style={styles.title}>Perfil</Text>
      <Text>Aquí podrías mostrar datos del usuario.</Text>
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={[styles.screen, { backgroundColor: "#fef9c3" }]}>
      <Text style={styles.title}>Ajustes</Text>
      <Text>Configuraciones de la aplicación.</Text>
    </View>
  );
}

// 3. Componente principal de la app
export default function App() {
  return (
    // SafeAreaProvider ayuda a respetar barras del sistema (arriba/abajo)
    <SafeAreaProvider>
      <SafeAreaView
        style={[styles.safeArea]}
        edges={["top", "bottom"]}
      >
        {/* NavigationContainer es el "root" de React Navigation */}
        <NavigationContainer>
          {/* createMaterialTopTabNavigator crea un menú de pestañas superior */}
          <Tab.Navigator
            screenOptions={{
              tabBarActiveTintColor: "#111827", // color del texto activo
              tabBarInactiveTintColor: "#6b7280", // color del texto inactivo
              tabBarIndicatorStyle: { backgroundColor: "#2563eb", height: 3 }, // línea bajo la pestaña activa
              tabBarStyle: { backgroundColor: "#f9fafb" }, // fondo de la barra
            }}
          >
            {/* Cada Tab.Screen es una pestaña del menú superior */}
            <Tab.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: "Inicio" }} // texto que se ve en la pestaña
            />
            <Tab.Screen
              name="Profile"
              component={ProfileScreen}
              options={{ title: "Perfil" }}
            />
            <Tab.Screen
              name="Settings"
              component={SettingsScreen}
              options={{ title: "Ajustes" }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// 4. Estilos básicos
const styles = StyleSheet.create({  
  safeArea: {
    flex: 1,
  },
  screen: {
    flex: 1,
    padding: 16,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 8,
  },
});
