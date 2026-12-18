export const colors = {
  background: "#FBF6EC",
  surface: "#FFFFFF",
  surfaceAlt: "#FDF0DC",
  maroon: "#5A1F1F",
  maroonDark: "#3E1414",
  saffron: "#D97706",
  saffronLight: "#F2A63C",
  gold: "#B8860B",
  ink: "#2A1A12",
  inkSoft: "#6B5A4E",
  border: "#E8DCC8",
  cardShadow: "#3E1414",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  pill: 999,
};

export const typography = {
  display: { fontSize: 30, fontWeight: "700", color: colors.maroon },
  h1: { fontSize: 24, fontWeight: "700", color: colors.maroon },
  h2: { fontSize: 19, fontWeight: "700", color: colors.maroon },
  h3: { fontSize: 16, fontWeight: "700", color: colors.ink },
  body: { fontSize: 15, fontWeight: "400", color: colors.ink, lineHeight: 22 },
  bodySoft: { fontSize: 14, fontWeight: "400", color: colors.inkSoft, lineHeight: 20 },
  label: { fontSize: 12, fontWeight: "700", color: colors.saffron, letterSpacing: 1 },
  sanskrit: { fontSize: 20, fontWeight: "700", color: colors.gold },
};

export const shadow = {
  card: {
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
};
