import React, { useLayoutEffect } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../theme";
import Card from "../components/Card";
import { vedas } from "../data/vedas";

export default function VedaDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const veda = vedas.find((v) => v.id === id);

  useLayoutEffect(() => {
    navigation.setOptions({ title: veda.name });
  }, [navigation, veda]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.sanskrit}>{veda.sanskrit}</Text>
      <Text style={typography.h1}>{veda.name}</Text>
      <Text style={styles.tagline}>{veda.tagline}</Text>
      <Text style={[typography.body, styles.meaning]}>{veda.meaning}</Text>

      <Text style={[typography.h2, styles.sectionTitle]}>Key Facts</Text>
      {veda.keyFacts.map((f, i) => (
        <Card key={i}>
          <Text style={styles.factLabel}>{f.label}</Text>
          <Text style={typography.bodySoft}>{f.value}</Text>
        </Card>
      ))}

      <Text style={[typography.h2, styles.sectionTitle]}>Highlights</Text>
      {veda.highlights.map((h, i) => (
        <Card key={i}>
          <Text style={styles.factLabel}>{h.title}</Text>
          <Text style={typography.bodySoft}>{h.description}</Text>
        </Card>
      ))}

      {veda.deities ? (
        <>
          <Text style={[typography.h2, styles.sectionTitle]}>Major Deities</Text>
          {veda.deities.map((d, i) => (
            <Card key={i}>
              <Text style={styles.factLabel}>{d.name}</Text>
              <Text style={typography.bodySoft}>{d.role}</Text>
            </Card>
          ))}
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  sanskrit: { fontSize: 22, color: colors.gold, fontWeight: "700" },
  tagline: { color: colors.saffron, fontWeight: "600", fontSize: 14, marginTop: 4, marginBottom: spacing.sm },
  meaning: { marginBottom: spacing.sm },
  sectionTitle: { marginTop: spacing.lg, marginBottom: spacing.sm },
  factLabel: { fontWeight: "700", color: colors.maroon, fontSize: 14, marginBottom: 4 },
});
