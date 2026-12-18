import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { colors, spacing, typography } from "../theme";
import Card from "../components/Card";
import { modernRelevance } from "../data/wisdom";

export default function ModernRelevanceScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={[typography.h2, styles.sectionTitle]}>Western Thinkers, Transformed</Text>
      {modernRelevance.thinkers.map((t, i) => (
        <Card key={i}>
          <Text style={styles.name}>{t.name}</Text>
          <Text style={styles.role}>{t.role}</Text>
          <Text style={styles.quote}>"{t.quote}"</Text>
        </Card>
      ))}

      <Text style={[typography.h2, styles.sectionTitle]}>
        Where Modern Science Meets Vedic Philosophy
      </Text>
      {modernRelevance.scienceLinks.map((s, i) => (
        <Card key={i}>
          <Text style={styles.name}>{s.title}</Text>
          <Text style={typography.bodySoft}>{s.body}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  sectionTitle: { marginTop: spacing.md, marginBottom: spacing.sm },
  name: { fontSize: 15, fontWeight: "700", color: colors.maroon },
  role: { fontSize: 12, color: colors.saffron, fontWeight: "600", marginBottom: 6, marginTop: 2 },
  quote: { fontSize: 13.5, fontStyle: "italic", color: colors.ink, lineHeight: 19 },
});
