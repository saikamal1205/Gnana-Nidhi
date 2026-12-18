import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, spacing, radius, typography } from "../theme";
import NavTile from "../components/NavTile";

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <LinearGradient
        colors={[colors.maroon, colors.maroonDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <Text style={styles.heroMark}>✦ ✦ ✦</Text>
        <Text style={styles.heroTitle}>GNANA NIDHI</Text>
        <Text style={styles.heroSanskrit}>ज्ञान निधि</Text>
        <Text style={styles.heroTagline}>Treasury of Knowledge</Text>
        <Text style={styles.heroSubtitle}>
          A complete journey through the Vedas & Upanishads
        </Text>
      </LinearGradient>

      <Text style={typography.h2}>Explore</Text>
      <View style={styles.grid}>
        <NavTile
          icon="flame-outline"
          title="4 Vedas"
          subtitle="Rig · Sama · Yajur · Atharva"
          onPress={() => navigation.navigate("Vedas")}
        />
        <NavTile
          icon="book-outline"
          title="108 Upanishads"
          subtitle="Philosophy of the Self"
          onPress={() => navigation.navigate("Upanishads")}
        />
        <NavTile
          icon="sparkles-outline"
          title="Mahavakyas"
          subtitle="The Great Sayings"
          onPress={() => navigation.navigate("Mahavakyas")}
        />
        <NavTile
          icon="body-outline"
          title="Yoga Paths"
          subtitle="Four paths to the Self"
          onPress={() => navigation.navigate("YogaPaths")}
        />
        <NavTile
          icon="sunny-outline"
          title="Life Wisdom"
          subtitle="Practical daily practice"
          onPress={() => navigation.navigate("DailyLife")}
        />
        <NavTile
          icon="globe-outline"
          title="Modern Relevance"
          subtitle="Science & philosophy today"
          onPress={() => navigation.navigate("ModernRelevance")}
        />
        <NavTile
          icon="layers-outline"
          title="Core Concepts"
          subtitle="Brahman, Atman, Karma…"
          onPress={() => navigation.navigate("Concepts")}
        />
        <NavTile
          icon="git-branch-outline"
          title="Schools of Vedanta"
          subtitle="Three interpretations"
          onPress={() => navigation.navigate("Schools")}
        />
      </View>

      <View style={styles.quoteCard}>
        <Text style={styles.quoteText}>
          "Know yourself and you will know the universe and the gods."
        </Text>
        <Text style={styles.quoteAttr}>— Upanishadic Teaching</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  hero: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  heroMark: { color: colors.saffronLight, fontSize: 14, marginBottom: spacing.sm },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 2,
  },
  heroSanskrit: {
    color: colors.saffronLight,
    fontSize: 20,
    marginTop: spacing.xs,
  },
  heroTagline: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    marginTop: spacing.md,
  },
  heroSubtitle: {
    color: "#E8D5C0",
    fontSize: 13,
    textAlign: "center",
    marginTop: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },
  quoteCard: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginTop: spacing.md,
    alignItems: "center",
  },
  quoteText: {
    fontSize: 15,
    fontStyle: "italic",
    color: colors.maroon,
    textAlign: "center",
    lineHeight: 22,
  },
  quoteAttr: {
    fontSize: 12,
    color: colors.inkSoft,
    marginTop: spacing.sm,
  },
});
