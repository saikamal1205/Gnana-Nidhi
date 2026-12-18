import React, { useLayoutEffect } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { colors, spacing, typography } from "../theme";
import Card from "../components/Card";
import { upanishads } from "../data/upanishads";

export default function UpanishadDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const u = upanishads.find((x) => x.id === id);

  useLayoutEffect(() => {
    navigation.setOptions({ title: u.name });
  }, [navigation, u]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>{u.veda}</Text>
      <Text style={typography.h1}>{u.name}</Text>
      <Text style={styles.subtitle}>{u.subtitle}</Text>
      <Text style={[typography.body, styles.overview]}>{u.overview}</Text>

      {u.sections.map((s, i) => (
        <Card key={i}>
          <Text style={styles.sectionLabel}>{s.title}</Text>
          <Text style={typography.bodySoft}>{s.body}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  eyebrow: { color: colors.saffron, fontWeight: "700", fontSize: 12, letterSpacing: 1 },
  subtitle: { color: colors.gold, fontWeight: "600", fontSize: 15, marginTop: 4, marginBottom: spacing.sm },
  overview: { marginBottom: spacing.md },
  sectionLabel: { fontWeight: "700", color: colors.maroon, fontSize: 14, marginBottom: 4 },
});
