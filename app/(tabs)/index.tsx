import { StatusBar } from "expo-status-bar";
import React, { useState } from "react"; // Added useState
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import About from "../../components/About";
import Contact from "../../components/Contact";
import Hero from "../../components/Hero";
import Project from "../../components/Project";
import Skills from "../../components/Skills";

export default function Index() {
  // This 'state' tracks if we are in Dark Mode (true) or Light Mode (false)
  const [isDark, setIsDark] = useState(true);

  // Dynamic colors based on the theme
  const themeContainer = {
    backgroundColor: isDark ? "#25292e" : "#f5f5f5",
  };

  const themeSeparator = {
    backgroundColor: isDark ? "#333" : "#ddd",
  };

  return (
    <ScrollView style={[styles.container, themeContainer]} showsVerticalScrollIndicator={false}>
      {/* Battery/Time icons change color automatically! */}
      <StatusBar style={isDark ? "light" : "dark"} />

      {/* --- THEME TOGGLE BUTTON --- */}
      <TouchableOpacity
        style={[styles.toggleBtn, { backgroundColor: isDark ? "#fff" : "#25292e" }]}
        onPress={() => setIsDark(!isDark)}
      >
        <Text style={[styles.toggleText, { color: isDark ? "#000" : "#fff" }]}>
          {isDark ? "☀️ Switch to Light" : "🌙 Switch to Dark"}
        </Text>
      </TouchableOpacity>

      {/* We pass 'isDark' to every component as a "prop" */}
      <Hero isDark={isDark} />
      <View style={[styles.separator, themeSeparator]} />

      <About isDark={isDark} />
      <View style={[styles.separator, themeSeparator]} />

      <Skills isDark={isDark} />
      <View style={[styles.separator, themeSeparator]} />

      <Project isDark={isDark} />
      <View style={[styles.separator, themeSeparator]} />

      <Contact isDark={isDark} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  separator: {
    height: 1,
    marginHorizontal: 32,
    marginVertical: 10,
  },
  toggleBtn: {
    marginTop: 60,
    marginHorizontal: 80,
    paddingVertical: 10,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5, // Adds a shadow on Android
    shadowColor: "#000", // Adds a shadow on iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
  },
  toggleText: {
    fontSize: 14,
    fontWeight: "bold",
  },
});
