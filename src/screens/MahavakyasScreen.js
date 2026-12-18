import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { colors, spacing, typography } from "../theme";
import Card from "../components/Card";
import { mahavakyas } from "../data/wisdom";

export default function MahavakyasScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={typography.body}>
        Each of the four Vedas contributes one Mahavakya — a "great saying" that encapsulates the
        entire Upanishadic teaching in a single sentence. These are the four pillars of Advaita
        Vedanta.
      </Text>
      {mahavakyas.map((m) => (
        <Card key={m.id}>
          <Text style={styles.eyebrow}>{m.source}</Text>
          <Text style={styles.sanskrit}>{m.sanskrit}</Text>
          <Text style={styles.translation}>{m.translation}</Text>
          <Text style={typography.bodySoft}>{m.meaning}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  eyebrow: { color: colors.saffron, fontWeight: "700", fontSize: 11, letterSpacing: 0.5, marginBottom: 4 },
  sanskrit: { fontSize: 20, fontWeight: "800", color: colors.maroon },
  translation: { fontSize: 14, fontStyle: "italic", color: colors.gold, marginBottom: 8, marginTop: 2 },
});
