import { Linking, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Project({ isDark }: { isDark: boolean }) {
  // 1. Updated your project list with your Netlify link
  const myProjects = [
    {
      title: "ModernCalculator",
      desc: "this is modern,responsive calculator design with a clean interface and smooth button interactions. ",
      github: "https://github.com/co3code/https://github.com/Co3code/ModernCalculator", // Replace with real GitHub link
      demo: "https://lucky-treacle-fb1d48.netlify.app/",
    },
    {
      title: " Student Tracker",
      desc: "A small app to track my school grades and academic progress.",
      github: "https://github.com/co3code/Student-Tracker", // Replace with real GitHub link
      demo: "", // Leave empty if no demo exists yet
    },
  ];

  const openLink = (url: string) => {
    if (url) {
      Linking.openURL(url);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: isDark ? "#ffd33d" : "#b8860b" }]}>Projects</Text>

      {myProjects.map((item, index) => (
        <View key={index} style={[styles.card, { backgroundColor: isDark ? "#333" : "#fff", marginTop: 15 }]}>
          <Text style={[styles.projectTitle, { color: isDark ? "#fff" : "#25292e" }]}>{item.title}</Text>
          <Text style={[styles.projectDesc, { color: isDark ? "#ccc" : "#666" }]}>{item.desc}</Text>

          {/* 2. Link Buttons Row */}
          <View style={styles.linkRow}>
            <TouchableOpacity onPress={() => openLink(item.github)}>
              <Text style={[styles.linkText, { color: isDark ? "#ffd33d" : "#b8860b" }]}>GitHub →</Text>
            </TouchableOpacity>
            {/*this means if a project doesn't have a netlify link yet, the live demo button just wont show up*/}
            {item.demo !== "" && (
              <TouchableOpacity onPress={() => openLink(item.demo)}>
                <Text style={[styles.linkText, { color: isDark ? "#ffd33d" : "#b8860b" }]}>Live Demo ✨</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 32 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 12 },
  card: {
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: "#ffd33d",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  projectTitle: { fontSize: 18, fontWeight: "bold" },
  projectDesc: { marginTop: 4, fontSize: 14, lineHeight: 20 },
  linkRow: {
    flexDirection: "row",
    marginTop: 15,
    gap: 20, // Space between GitHub and Demo links
  },
  linkText: {
    fontWeight: "bold",
    fontSize: 14,
  },
});
