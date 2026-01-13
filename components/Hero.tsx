import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// @ts-ignore
import ProfilePic from "../assets/images/profile.png";

export default function Hero({ isDark }: { isDark: boolean }) {
  return (
    <View style={styles.container}>
      <Image source={ProfilePic} style={[styles.profileImage, { borderColor: isDark ? "#ffd33d" : "#b8860b" }]} />

      <Text style={[styles.name, { color: isDark ? "#fff" : "#25292e" }]}>Tonton</Text>

      <Text style={[styles.role, { color: isDark ? "#aaa" : "#666" }]}>IT Student · Aspiring Developer</Text>

      <Text style={[styles.description, { color: isDark ? "#ddd" : "#444" }]}>
        I build simple and functional mobile applications using React Native and Expo.
      </Text>

      {/* 1. This View wrapper puts the buttons side-by-side */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: isDark ? "#ffd33d" : "#b8860b" }]}
          onPress={() => console.log("View Work Pressed")}
        >
          <Text style={[styles.buttonText, { color: isDark ? "#25292e" : "#fff" }]}>View My Work</Text>
        </TouchableOpacity>

        {/* 2. Resume Button is now OUTSIDE the first button */}
        <TouchableOpacity
          style={[styles.button, styles.outlineBtn, { borderColor: isDark ? "#ffd33d" : "#b8860b" }]}
          onPress={() => {
            // Linking.openURL('https://your-google-drive-link-here.com');
            alert("Resume link coming soon!");
          }}
        >
          <Text style={[styles.buttonText, { color: isDark ? "#ffd33d" : "#b8860b" }]}>Get CV</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 32,
    alignItems: "center",
    paddingTop: 60,
  },
  buttonRow: {
    flexDirection: "row", // Align horizontal
    gap: 12, // Space between buttons
    marginTop: 24,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
    borderWidth: 2,
  },
  name: {
    fontSize: 32,
    fontWeight: "bold",
  },
  role: {
    fontSize: 18,
    marginTop: 6,
  },
  description: {
    fontSize: 15,
    marginTop: 12,
    lineHeight: 22,
    textAlign: "center",
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    minWidth: 120, // Make buttons similar size
    alignItems: "center",
  },
  outlineBtn: {
    backgroundColor: "transparent",
    borderWidth: 2,
  },
  buttonText: {
    fontWeight: "bold",
    fontSize: 15,
  },
});
