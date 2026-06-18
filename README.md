# Side Quest

A React Native mobile app built with Expo that turns Rabat, Morocco into an adventure game. Discover nearby quests, complete challenges, earn XP, and compete on the leaderboard.

## Features

- **Map Tab** — 27 quests across Rabat with category-filtered custom markers, XP tags, quest preview cards, and a floating active quest card
- **Feed Tab** — Trending completions, top adventurer podium, upvote system with vote bars, and leaderboard rank badges
- **Profile Tab** — Achievement badges, category completion stats, level progress bar, and quest history
- **Authentication** — Guest mode, sign up, and login with username-based profiles
- **Gamification** — XP system, levels (500 XP per level), achievements, and completion counts
- **Quest Categories** — Discovery, Photography, Social, Sports, Food

## Design

| Token | Value |
|-------|-------|
| Primary | `#7C4DFF` |
| Background | `#0F0F0F` |
| Cards | `#1A1A1A` |
| Text | `#FFFFFF` |

Dark-mode gaming aesthetic inspired by Pokemon Go with subtle neon purple accents.

## Getting Started

### Prerequisites

- Node.js 18+
- Expo Go app on your iOS/Android device, or Xcode/Android Studio for simulators

### Install & Run

```bash
cd side-quest
npm install
npx expo start
```

Press `i` for iOS simulator, `a` for Android emulator, or scan the QR code with Expo Go.

## Demo Credentials

| Username | Password |
|----------|----------|
| questmaster | quest123 |
| pixelwanderer | photo123 |

Any username with a password of 6+ characters also works for login.

## Project Structure

```
side-quest/
├── App.tsx                    # Root entry with providers
├── src/
│   ├── components/            # Reusable UI (Button, Card, FeedCard, etc.)
│   ├── context/               # AuthContext, QuestContext
│   ├── data/                  # Mock quests, users, feed data
│   ├── navigation/            # Auth, Tab, and Root navigators
│   ├── screens/               # Map, Feed, Profile, QuestDetails, Auth
│   ├── theme/                 # Colors, typography, spacing
│   ├── types/                 # TypeScript interfaces
│   └── utils/                 # Gamification helpers
```

## Quest Flow

1. Open the **Map** tab and tap a quest pin
2. Review quest details (title, description, XP, category)
3. Tap **Activate Quest** to set it as your active quest
4. Active quest appears as a banner on the map and on your profile

GPS tracking for quest completion can be added in a future iteration.

## Tech Stack

- React Native + Expo SDK 52
- TypeScript
- React Navigation (Native Stack + Bottom Tabs)
- react-native-maps
- expo-linear-gradient
- expo-location (configured, ready for future GPS features)
