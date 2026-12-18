import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { colors, spacing, typography } from "../theme";
import Card from "../components/Card";
import { yogaPaths } from "../data/wisdom";

export default function YogaPathsScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={typography.body}>
        The Vedas and Upanishads are the original source of all yogic and meditative traditions.
        Four paths are taught, each suited to a different human temperament.
      </Text>
      {yogaPaths.map((y) => (
        <Card key={y.id}>
          <Text style={styles.name}>{y.name}</Text>
          <Text style={styles.subtitle}>{y.subtitle} · {y.source}</Text>
          <Text style={typography.bodySoft}>{y.description}</Text>
          <Text style={styles.forWhom}>{y.forWhom}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  name: { fontSize: 17, fontWeight: "800", color: colors.maroon },
  subtitle: { fontSize: 12, color: colors.saffron, fontWeight: "600", marginBottom: 6, marginTop: 2 },
  forWhom: { fontSize: 12.5, color: colors.inkSoft, fontStyle: "italic", marginTop: 8 },
});
