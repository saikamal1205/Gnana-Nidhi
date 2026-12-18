import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { colors, spacing, typography } from "../theme";
import Card from "../components/Card";
import { dailyLife } from "../data/wisdom";

export default function DailyLifeScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={typography.body}>
        Practical teachings the Vedas offer for everyday living — simple practices meant to keep
        the mind anchored to the sacred throughout an ordinary day.
      </Text>
      {dailyLife.map((d) => (
        <Card key={d.id}>
          <Text style={styles.title}>{d.title}</Text>
          <Text style={typography.bodySoft}>{d.body}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  title: { fontSize: 15, fontWeight: "700", color: colors.maroon, marginBottom: 4 },
});
