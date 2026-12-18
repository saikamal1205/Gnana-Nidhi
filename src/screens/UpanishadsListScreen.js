import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { colors, spacing, typography } from "../theme";
import ListRow from "../components/ListRow";
import { upanishads, upanishadsIntro } from "../data/upanishads";

export default function UpanishadsListScreen({ navigation }) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={typography.body}>{upanishadsIntro}</Text>

      <Text style={[typography.h2, styles.sectionTitle]}>Principal Upanishads</Text>
      {upanishads.map((u) => (
        <ListRow
          key={u.id}
          eyebrow={u.veda}
          title={u.name}
          subtitle={u.subtitle}
          onPress={() => navigation.navigate("UpanishadDetail", { id: u.id })}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  sectionTitle: { marginTop: spacing.lg, marginBottom: spacing.sm },
});
