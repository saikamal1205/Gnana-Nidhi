import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { typography, spacing } from "../theme";

export default function SectionHeader({ label, title }) {
  return (
    <View style={styles.wrap}>
      {label ? <Text style={typography.label}>{label.toUpperCase()}</Text> : null}
      <Text style={typography.h1}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
});
