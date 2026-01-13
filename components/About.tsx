import { StyleSheet, Text, View } from "react-native";

// 1. We add ({ isDark }) here to receive the theme from index.tsx
export default function About({ isDark }: { isDark: boolean }) {
  return (
    <View style={styles.container}>
      {/* 2. Title changes color based on isDark */}
      <Text style={[styles.title, { color: isDark ? "#ffd33d" : "#b8860b" }]}>About Me</Text>

      {/* 3. Card background changes color */}
      <View style={[styles.content, { backgroundColor: isDark ? "#333" : "#fff" }]}>
        {/* 4. Description text changes color */}
        <Text style={[styles.description, { color: isDark ? "#ddd" : "#333" }]}>
          {`Hi, I'm Tonton! I'm an IT student with a passion for mobile development. 
  
            I specialize in building cross-platform apps using React Native and Expo. My goal is to create clean, efficient, and user-friendly applications that solve real-world problems. 

            When I'm not coding, I'm exploring new UI trends and improving my JavaScript skills.`}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 32 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 12 },
  content: {
    padding: 20,
    borderRadius: 12,
    // Add a small shadow for Light Mode
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
  },
  description: { fontSize: 16, lineHeight: 24 },
});
