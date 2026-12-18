import React from "react";
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { colors, spacing, typography } from "../theme";
import ListRow from "../components/ListRow";
import { vedas, vedaStructure } from "../data/vedas";

export default function VedasListScreen({ navigation }) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={typography.body}>
        The word Veda (वेद) comes from the Sanskrit root 'vid' — meaning to know. Composed between
        1500–500 BCE, revealed to ancient sages (rishis) in deep states of meditation, the Vedas
        form the foundation of Indian philosophy, science, music, governance, and spiritual life.
      </Text>

      <Text style={[typography.h2, styles.sectionTitle]}>The Four Vedas</Text>
      {vedas.map((v) => (
        <ListRow
          key={v.id}
          eyebrow={v.sanskrit}
          title={v.name}
          subtitle={v.tagline}
          onPress={() => navigation.navigate("VedaDetail", { id: v.id })}
        />
      ))}

      <Text style={[typography.h2, styles.sectionTitle]}>Four Layers of Every Veda</Text>
      {vedaStructure.map((layer) => (
        <View key={layer.id} style={styles.layerCard}>
          <Text style={styles.layerTitle}>{layer.title}</Text>
          <Text style={styles.layerBody}>{layer.description}</Text>
          <Text style={styles.layerExample}>{layer.example}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  sectionTitle: { marginTop: spacing.lg, marginBottom: spacing.sm },
  layerCard: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  layerTitle: { fontWeight: "700", color: colors.maroon, fontSize: 15, marginBottom: 4 },
  layerBody: { color: colors.ink, fontSize: 13.5, lineHeight: 19 },
  layerExample: { color: colors.inkSoft, fontSize: 12, marginTop: 6, fontStyle: "italic" },
});
