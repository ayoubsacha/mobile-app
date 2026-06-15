# Wishlist - Projet 6

Mobile app module for **PROJET 6: Systeme de Favoris & Liste d'Envies**.

## Objective

The objective is to let users save second-hand marketplace announcements in a local wishlist. The experience focuses on fast favorite toggling, clear visual feedback, and local persistence after closing the app.

## Features

- Product list with 8 fake second-hand products.
- Every product has an id, title, price, city, condition, and local image.
- Heart button on every product card.
- Empty heart toggles to a filled red heart.
- Heartbeat micro-animation when the favorite button is pressed.
- "Mes Favoris" tab listing all saved products.
- Removing a product from "Mes Favoris" updates the list immediately.
- Smooth item removal animation in the favorites list.
- Favorites are saved locally with AsyncStorage.
- Favorites state is shared between the product list and the favorites screen with Context API.

## Technologies Used

- Expo SDK 54
- Expo Router tabs
- React Native
- Context API
- AsyncStorage
- react-native-reanimated
- expo-image

## Installation

Install dependencies:

```bash
npm install
```

If AsyncStorage is missing, install it with Expo:

```bash
npx expo install @react-native-async-storage/async-storage
```

## Run With Expo Go

Start the project:

```bash
npx expo start
```

Then scan the QR code with Expo Go on your phone.

## How The Wishlist Works

The product data is stored locally in `data/products.ts`. The favorites logic is centralized in `context/favorites-context.tsx`.

When the user taps a heart, the Context updates the global list of favorite product ids. The UI reads the same state on both tabs, so the product list and "Mes Favoris" stay synchronized. After each change, the favorite ids are saved to AsyncStorage. When the app opens again, the provider loads those ids and restores the wishlist.
