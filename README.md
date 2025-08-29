# React Native To-Do (TypeScript) — Firebase Auth + AsyncStorage

**Android app using React Native CLI**, TypeScript, Firebase Email/Password Auth, and Zustand + AsyncStorage for per-user task storage.

## Features
- Register & Login (Firebase Authentication)
- Add tasks (title, description, due, deadline, priority, category)
- Mark complete / delete / edit
- Smart sort combining time-urgency + priority + completion
- Search, basic filters (status, priority)
- Clean, dark UI crafted with stock RN components (no heavy UI libs)
- State persisted in AsyncStorage, namespaced by user id

## Quick Start (RN CLI)
1. **Prereqs**: Install Android Studio + SDKs, Java 17, Node 18, Watchman (mac), JDK; configure ANDROID_HOME, ANDROID_SDK_ROOT.
2. **Create RN shell (to get native ios/android folders)**:
   ```bash
   npx react-native init RNTodoFirebaseTS --version 0.74.3 --template react-native-template-typescript
   cd RNTodoFirebaseTS
   ```
3. **Copy this repo's files into your project** (overwrite):
   - `package.json`, `tsconfig.json`, `babel.config.js`, `metro.config.js`, `app.json`, `index.js`, `src/**`
4. **Install deps**:
   ```bash
   npm install
   npx pod-install || true  # safe on non-mac
   ```
5. **Firebase setup**:
   - Create a project in Firebase Console.
   - Enable **Email/Password** auth.
   - In `src/utils/firebase.ts`, paste your web app config (apiKey, authDomain, etc.).
6. **Run Android** (device or emulator running):
   ```bash
   npm run android
   ```

## Folder Structure
```
src/
  components/TaskItem.tsx
  screens/{LoginScreen,RegisterScreen,TodoListScreen,AddEditTaskScreen}.tsx
  navigation/AppNavigator.tsx
  store/tasks.ts
  types/task.ts
  utils/{firebase.ts,sort.ts}
```

## Notes
- Tasks are stored locally (AsyncStorage) per user id. Swap in Firestore easily if required.
- ISO inputs for due/deadline keep the UI dependency-free. You can swap for a date-time picker.
- State management uses **Zustand** with persistence for simplicity.

## Bonus Ideas
- Categories list + color tags
- Kanban view per category
- Cloud sync via Firestore (mirror local for offline-first)
