import { FontAwesome } from "@expo/vector-icons";
import { Alert, Linking, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// 1. Add { isDark } prop
export default function Contact({ isDark }: { isDark: boolean }) {
  const openLink = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Error", "Link error: " + url);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: isDark ? "#ffd33d" : "#b8860b" }]}>Connect With Me</Text>

      {/* GitHub Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: isDark ? "#333" : "#e0e0e0", borderColor: isDark ? "#444" : "#ccc" }]}
        onPress={() => openLink("https://github.com/co3code")}
      >
        <View style={styles.row}>
          {/* Icon color changes to black in light mode */}
          <FontAwesome name="github" size={20} color={isDark ? "white" : "black"} />
          <Text style={[styles.buttonText, { color: isDark ? "#fff" : "#000" }]}> GitHub</Text>
        </View>
      </TouchableOpacity>

      {/* Facebook Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: isDark ? "#333" : "#e0e0e0", borderColor: isDark ? "#444" : "#ccc" }]}
        onPress={() => openLink("https://www.facebook.com/Alcian.Lysandre")}
      >
        <View style={styles.row}>
          <FontAwesome name="facebook" size={20} color="#1877F2" />
          <Text style={[styles.buttonText, { color: isDark ? "#fff" : "#000" }]}> Facebook</Text>
        </View>
      </TouchableOpacity>

      <Text style={[styles.footerText, { color: isDark ? "#666" : "#999" }]}>Made by Tonton • 2026</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 32, alignItems: "center", marginBottom: 60 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  button: {
    width: 240,
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 10,
  },
  footerText: { marginTop: 40, fontSize: 12 },
});
