import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { colors, spacing, typography } from "../theme";
import Card from "../components/Card";
import { schools } from "../data/wisdom";

export default function SchoolsScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={typography.body}>
        The Upanishads gave rise to three major philosophical schools. Each accepts the same
        scriptures but offers a fundamentally different interpretation of the relationship
        between Brahman, Atman, and the world.
      </Text>
      {schools.map((s) => (
        <Card key={s.id}>
          <Text style={styles.label}>{s.label.toUpperCase()}</Text>
          <Text style={styles.name}>{s.name}</Text>
          <Text style={typography.bodySoft}>{s.description}</Text>
          <Text style={styles.saying}>{s.saying}</Text>
          <Text style={styles.philosopher}>{s.philosopher}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  label: { color: colors.saffron, fontWeight: "700", fontSize: 11, letterSpacing: 1 },
  name: { fontSize: 18, fontWeight: "800", color: colors.maroon, marginVertical: 4 },
  saying: { fontSize: 13, fontStyle: "italic", color: colors.gold, marginTop: 8, lineHeight: 19 },
  philosopher: { fontSize: 12, color: colors.inkSoft, marginTop: 8, fontWeight: "600" },
});
