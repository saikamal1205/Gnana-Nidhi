import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../theme";
import { concepts } from "../data/wisdom";

export default function ConceptsScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={typography.body}>
        Eight ideas form the philosophical backbone of the Upanishads — building blocks for every
        school of Vedanta that followed.
      </Text>
      {concepts.map((c) => (
        <View key={c.id} style={styles.card}>
          <Text style={styles.name}>{c.name}</Text>
          <Text style={typography.bodySoft}>{c.description}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  card: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 14,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  name: { fontSize: 17, fontWeight: "800", color: colors.maroon, marginBottom: 4 },
});
