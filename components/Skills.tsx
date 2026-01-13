import { StyleSheet, Text, View } from "react-native";

// 1. Add { isDark } here to receive the signal from index.tsx
export default function Skills({ isDark }: { isDark: boolean }) {
  const skillsList = [
    { name: "React Native", level: 0.85 },
    { name: "Expo", level: 0.9 },
    { name: "JavaScript", level: 0.75 },
    { name: "UI Design", level: 0.7 },
    { name: "Git", level: 0.8 },
  ];

  return (
    <View style={styles.container}>
      {/* 2. Title color changes based on theme */}
      <Text style={[styles.title, { color: isDark ? "#ffd33d" : "#b8860b" }]}>Technical Skills</Text>

      {skillsList.map((skill, index) => (
        <View key={index} style={styles.skillItem}>
          <View style={styles.labelRow}>
            {/* 3. Skill name color changes */}
            <Text style={[styles.skillName, { color: isDark ? "#fff" : "#25292e" }]}>{skill.name}</Text>
            <Text style={styles.percentage}>{skill.level * 100}%</Text>
          </View>

          {/* 4. Bar track color changes */}
          <View style={[styles.barBackground, { backgroundColor: isDark ? "#3a3f44" : "#e0e0e0" }]}>
            <View
              style={[
                styles.barFill,
                {
                  width: `${skill.level * 100}%`,
                  backgroundColor: isDark ? "#ffd33d" : "#ffd33d", // Keep bar yellow or change if you like!
                },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 32 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  skillItem: { marginBottom: 20 },
  labelRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  skillName: { fontSize: 16, fontWeight: "600" },
  percentage: { color: "#aaa", fontSize: 14 },
  barBackground: { height: 10, borderRadius: 5, overflow: "hidden" },
  barFill: { height: "100%", borderRadius: 5 },
});
