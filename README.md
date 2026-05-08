# Movie App

A cross-platform movie and TV show browser built with Expo and React Native, powered by [The Movie Database (TMDB)](https://www.themoviedb.org/) API. Runs on iOS, Android, and the web from a single codebase.
<img width="488" height="1033" alt="home" src="https://github.com/user-attachments/assets/18bead66-713c-4526-acc9-bd3ca0ca70ee" />


## Features

- Browse now playing, upcoming, and trending movies
- Browse airing today, top rated, and trending TV shows
- Search across movies and TV shows with debounced input
- Detail screen with backdrop, overview, ratings, and embedded YouTube trailers
- Pull-to-refresh on home feeds
- Light and dark themes that follow the system color scheme
- Skeleton loading states for a smoother first-paint experience
- Share sheet integration on the detail screen

## Tech Stack

- [Expo SDK 55](https://expo.dev) with the new architecture and React Compiler enabled
- [Expo Router](https://docs.expo.dev/router/introduction/) for file-based routing with typed routes
- [React 19](https://react.dev) and [React Native 0.83](https://reactnative.dev)
- [TanStack Query](https://tanstack.com/query) for data fetching, caching, and refetching
- [Axios](https://axios-http.com/) for the TMDB HTTP client
- [@shopify/flash-list](https://shopify.github.io/flash-list/) for performant lists
- [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/) and [react-native-reanimated-skeleton](https://github.com/elazizi/react-native-reanimated-skeleton) for animated UI
- [react-native-swiper](https://github.com/leecade/react-native-swiper) for the home banner carousel
- [react-native-youtube-iframe](https://github.com/LonelyCpp/react-native-youtube-iframe) for trailer playback
- TypeScript

## Project Structure

```
src/
  app/                  # Expo Router routes
    _layout.tsx         # Root layout (QueryClient + theme + stack)
    (tabs)/             # Tab group
      _layout.tsx       # Tab bar config
      index.tsx         # Movies tab
      tv.tsx            # TV tab
      search.tsx        # Search tab
    movie-detail.tsx    # Detail modal screen
  components/           # Reusable UI (themed primitives, skeletons, lists, etc.)
  constants/            # Theme tokens and API constants
  hooks/                # Color scheme and theme hooks
  lib/axios.ts          # Configured TMDB axios instance
  utils/                # API calls and image helpers
  types/                # Shared TypeScript types
assets/                 # Icons, splash, and other static images
```

## Prerequisites

- Node.js 20 or newer
- [pnpm](https://pnpm.io/) (this repo uses `pnpm-workspace.yaml` and a pinned `pnpm-lock.yaml`)
- A TMDB account and API Read Access Token (v4 auth) from [TMDB API settings](https://www.themoviedb.org/settings/api)
- For native builds: Xcode (iOS) and/or Android Studio (Android)

## Getting Started

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Configure environment variables. Copy the example file and fill in your TMDB token:

   ```bash
   cp .env.example .env
   ```

   ```
   EXPO_PUBLIC_TMDB_ACCESS_TOKEN=your_tmdb_v4_read_access_token
   ```

3. Start the dev server:

   ```bash
   pnpm start
   ```

   From the Expo CLI prompt you can open the app on:
   - iOS simulator (`i`)
   - Android emulator or connected device (`a`)
   - Web (`w`)

## Available Scripts

| Script | Description |
| --- | --- |
| `pnpm start` | Start the Expo dev server |
| `pnpm android` | Build and run the native Android app |
| `pnpm ios` | Build and run the native iOS app |
| `pnpm web` | Start the Expo dev server with the web target |
| `pnpm lint` | Run `expo lint` |
| `pnpm reset-project` | Move starter code to `app-example` and create a blank `app` directory |

## Environment Variables

Variables prefixed with `EXPO_PUBLIC_` are inlined into the JavaScript bundle at build time, so do not put secrets here that should remain private to a server.

| Name | Required | Description |
| --- | --- | --- |
| `EXPO_PUBLIC_TMDB_ACCESS_TOKEN` | Yes | TMDB v4 API Read Access Token used as a Bearer token by [src/lib/axios.ts](src/lib/axios.ts) |

## How Data Fetching Works

A single `QueryClient` is provided at the root in [src/app/_layout.tsx](src/app/_layout.tsx). API calls live in [src/utils/api.ts](src/utils/api.ts) and run through the Axios instance in [src/lib/axios.ts](src/lib/axios.ts), which attaches the TMDB Bearer token to every request. Screens combine multiple queries with `useQueries` so home feeds load in parallel and share a unified loading state.

## Routing

Routing is file-based via Expo Router. The root `Stack` in [src/app/_layout.tsx](src/app/_layout.tsx) hosts:

- The `(tabs)` group, which renders the floating tab bar configured in [src/app/(tabs)/_layout.tsx](src/app/(tabs)/_layout.tsx)
- A modal `movie-detail` screen presented from the bottom

Typed routes are enabled via the `typedRoutes` experiment in [app.json](app.json).

## Building for Production

This project uses `expo-dev-client`, so you will typically build with EAS:

```bash
npx eas build --platform ios
npx eas build --platform android
```

For the web target:

```bash
npx expo export --platform web
```

The web output is configured as `static` in [app.json](app.json).

## License

This project is for learning purposes and is not affiliated with TMDB. Movie and TV data is provided by [The Movie Database](https://www.themoviedb.org/) and is subject to their [terms of use](https://www.themoviedb.org/terms-of-use).
