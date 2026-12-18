# Gnana Nidhi — Treasury of Knowledge

A React Native (Expo) mobile app presenting a complete guided journey through
the Vedas and Upanishads: the 4 Vedas, the principal Upanishads, the four
Mahavakyas, core philosophical concepts, the three schools of Vedanta, the
four paths of yoga, daily-life wisdom, and the modern relevance of these
teachings.

## Run it

```bash
npm install
npx expo start
```

Then scan the QR code with the **Expo Go** app on your phone (iOS or
Android), or press `i` / `a` in the terminal to launch an iOS/Android
simulator if you have Xcode / Android Studio installed.

## Project structure

```
App.js                     Entry point
src/
  theme/                   Colors, spacing, typography
  data/                    All content (Vedas, Upanishads, Mahavakyas, etc.)
  components/              Reusable UI: Card, ListRow, NavTile, SectionHeader
  screens/                 One screen per section
  navigation/              Bottom tabs (Home / Vedas / Upanishads) + a root
                            stack for detail and wisdom screens
```

## Content

All text content lives in `src/data/*.js` as plain JS objects/arrays — edit
those files to add, correct, or expand any teaching without touching screen
or navigation code.

## Next steps you might want

- Add a search screen across all content
- Add a "favorites/bookmarks" feature (AsyncStorage)
- Add audio for mantras (Gayatri, Om chanting) using `expo-av`
- Add a dark/night reading mode
- Publish with EAS Build for the App Store / Play Store
