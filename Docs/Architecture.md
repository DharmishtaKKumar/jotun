# Architecture Documentation - The Jotun Way

## Table of Contents

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Application Layers](#application-layers)
5. [State Management](#state-management)
6. [Navigation Architecture](#navigation-architecture)
7. [Networking Layer](#networking-layer)
8. [Authentication Architecture](#authentication-architecture)
9. [Localization](#localization)
10. [Theme & Styling](#theme--styling)
11. [Third-Party Integrations](#third-party-integrations)
12. [Custom Plugins](#custom-plugins)

---

## Overview

**The Jotun Way** is a **bare React Native** (non-Expo) mobile application built for Jotun paint company customers. It serves as a comprehensive engagement platform providing training, sales tracking, rewards, real-time chat, and product catalog features.

| Property         | Value                    |
| ---------------- | ------------------------ |
| App Name         | The Jotun Way            |
| Package Name     | `com.thejotunway`        |
| Framework        | React Native 0.73.2      |
| React Version    | 18.2.0                   |
| Language          | TypeScript 5.0.4 + JavaScript |
| Author           | EvoQins (https://evoqins.com) |

---

## Tech Stack

### Core

| Technology              | Version  | Purpose                         |
| ----------------------- | -------- | ------------------------------- |
| React Native            | 0.73.2   | Cross-platform mobile framework |
| React                   | 18.2.0   | UI library                      |
| TypeScript              | 5.0.4    | Type safety                     |
| Redux                   | 5.0.1    | State management                |
| Redux-Saga              | 1.3.0    | Side-effect management          |
| Axios                   | 1.6.7    | HTTP client                     |
| i18n-js                 | 4.4.3    | Internationalization            |

### Build & Tooling

| Tool                          | Purpose                             |
| ----------------------------- | ----------------------------------- |
| Metro Bundler                 | JavaScript bundling                 |
| Babel                         | JavaScript transpilation            |
| obfuscator-io-metro-plugin    | Production code obfuscation         |
| CocoaPods (iOS)               | iOS dependency management           |
| Gradle (Android)              | Android build system                |
| react-native-config           | Environment variable management     |
| patch-package                 | Patching third-party dependencies   |

---

## Project Structure

```
jotun-customer/
|
+-- App/                          # Main application source code
|   +-- Assets/                   # Static assets
|   |   +-- Images/               # Image files (PNG, JPG)
|   |   +-- icomoon/              # Custom icon font (IcoMoon)
|   |
|   +-- Helper/                   # Utility & helper functions
|   |   +-- api.js                # API endpoint constants
|   |   +-- converter.js          # Data format converters
|   |
|   +-- Locales/                  # Internationalization
|   |   +-- en.json               # English translations
|   |   +-- ar.json               # Arabic translations
|   |   +-- i18n.js               # i18n configuration
|   |
|   +-- Navigator/                # Navigation configuration
|   |   +-- router.js             # Root navigator & auth context
|   |   +-- route.js              # Route name constants
|   |
|   +-- Service/                  # API service layer
|   |   +-- service.js            # Main HTTP service (Axios)
|   |   +-- aws.js                # AWS S3 file upload service
|   |
|   +-- Src/                      # Source code
|   |   +-- Components/           # Reusable UI components
|   |   |   +-- Banners/          # Banner components
|   |   |   +-- Button/           # Button components
|   |   |   +-- Cards/            # Card components
|   |   |   +-- DropDown/         # Dropdown/picker components
|   |   |   +-- FormElements/     # Input components
|   |   |   +-- Modal/            # Modal/dialog components (25+)
|   |   |   +-- Other/            # Misc components
|   |   |   +-- StatusBar/        # Status bar components
|   |   |   +-- Video/            # Video player components
|   |   |
|   |   +-- Container/            # Screen containers (pages)
|   |   |   +-- Home/             # Home, Scan, Invoice screens
|   |   |   +-- Learn/            # Training, courses, quizzes
|   |   |   +-- Profile/          # Profile, settings, rewards
|   |   |   +-- Chat/             # Real-time chat
|   |   |   +-- Other/            # Notifications, FAQ, News, etc.
|   |   |
|   |   +-- Plugins/              # Custom/modified third-party plugins
|   |       +-- GiftedChat/       # Modified react-native-gifted-chat
|   |       +-- SwiperFlatlist/   # Custom swiper list component
|   |       +-- VideoPlayer/      # Custom video player
|   |       +-- CalendarPicker/   # Custom date picker
|   |
|   +-- Store/                    # Redux store
|   |   +-- index.js              # Store configuration
|   |   +-- Reducer/              # Redux reducers
|   |   |   +-- reducer.js        # Root reducer
|   |   +-- Sagas/                # Redux-Saga side effects
|   |       +-- sagas.js          # Root saga
|   |
|   +-- Theme/                    # Styling & theming
|       +-- base.js               # Base styles
|       +-- theme.js              # Extended theme styles
|       +-- colors.js             # Color palette
|       +-- constants.js          # Layout constants
|
+-- android/                      # Android native project
|   +-- app/
|   |   +-- build.gradle          # App-level build config
|   |   +-- src/main/
|   |       +-- java/com/thejotunway/
|   |       +-- AndroidManifest.xml
|   +-- build.gradle              # Project-level build config
|
+-- ios/                          # iOS native project
|   +-- jotun/                    # Main iOS app target
|   +-- Podfile                   # CocoaPods dependencies
|   +-- jotun.xcworkspace         # Xcode workspace
|
+-- __tests__/                    # Test files
+-- .env                          # Development environment variables
+-- .env.production               # Production environment variables
+-- app.json                      # App metadata
+-- metro.config.js               # Metro bundler configuration
+-- babel.config.js               # Babel transpiler configuration
+-- jest.config.js                # Jest test configuration
+-- package.json                  # NPM dependencies
+-- tsconfig.json                 # TypeScript configuration
```

---

## Application Layers

The application follows a **layered architecture** pattern:

```
+-----------------------------------------------------------+
|                    Presentation Layer                       |
|   (Components, Containers/Screens, Navigation, Theme)      |
+-----------------------------------------------------------+
            |                                |
            v                                v
+------------------------+    +----------------------------+
|    State Layer          |    |   Service Layer             |
|  (Redux + Sagas)        |    |  (Axios, AWS S3, WebSocket) |
+------------------------+    +----------------------------+
            |                                |
            v                                v
+-----------------------------------------------------------+
|                    Data/Storage Layer                       |
|  (Encrypted Storage, React Native Config, AsyncStorage)    |
+-----------------------------------------------------------+
            |
            v
+-----------------------------------------------------------+
|                   Native/Platform Layer                     |
|       (iOS - Objective-C/Swift, Android - Java/Kotlin)     |
+-----------------------------------------------------------+
```

### Layer Descriptions

1. **Presentation Layer**: All UI code including reusable components (`/App/Src/Components/`), screen containers (`/App/Src/Container/`), navigation (`/App/Navigator/`), and theming (`/App/Theme/`).

2. **State Layer**: Redux store with sagas manages application state. The store holds user data, auth tokens, language preferences, and UI state. Sagas handle async side effects.

3. **Service Layer**: Centralized API communication via Axios (`/App/Service/service.js`), file uploads via AWS S3 (`/App/Service/aws.js`), and real-time WebSocket for chat.

4. **Data/Storage Layer**: Persistent storage via `react-native-encrypted-storage` for sensitive data (tokens, preferences). Environment variables managed by `react-native-config`.

5. **Native/Platform Layer**: Platform-specific code in `/android/` and `/ios/` directories. Includes native modules for camera, push notifications, and Firebase.

---

## State Management

### Redux Store

The app uses **Redux** with **Redux-Saga** middleware for state management.

**Store Configuration** (`/App/Store/index.js`):
```javascript
import { createStore, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';

const sagaMiddleware = createSagaMiddleware();
const Store = createStore(rootReducer, applyMiddleware(sagaMiddleware));
sagaMiddleware.run(rootSaga);
```

### State Shape

```javascript
{
  USER_DATA: {},             // User profile object (name, email, country, points, etc.)
  USER_TOKEN: null,          // JWT Bearer token for API authentication
  FLASH_QUIZ_STATUS: false,  // Whether a flash quiz is active
  ALARM_STATUS: false,       // Alarm/reminder status
  APP_LANGUAGE: null,        // Current language code ('en' or 'ar')
  LANG_SELECTED: null,       // Numeric language ID (1 = Arabic, 2 = English)
  UNREAD_MESSAGES_COUNT: 0   // Count of unread chat messages
}
```

### Redux Actions

| Action              | Payload       | Description                              |
| ------------------- | ------------- | ---------------------------------------- |
| `PROFILE`           | USER_DATA     | Update user profile data                 |
| `SIGN_IN`           | USER_TOKEN    | Store authentication token               |
| `FLASH_STATUS`      | boolean       | Toggle flash quiz availability           |
| `ALARM`             | boolean       | Update alarm/reminder state              |
| `LANGUAGE_SELECTION` | string       | Set app language ('en'/'ar')             |
| `SELECTED_LANG_ID`  | number        | Set language ID (1 or 2)                 |
| `CHAT_COUNT`        | number        | Update unread message count              |

### Redux-Saga Watchers

Each action has a corresponding saga watcher:

| Watcher              | Listens To          | Purpose                        |
| -------------------- | ------------------- | ------------------------------ |
| `watchProfile()`     | USER_DATA           | Side effects on profile update |
| `watchSignIn()`      | USER_TOKEN          | Side effects on sign-in        |
| `watchFlashQuiz()`   | FLASH_QUIZ_STATUS   | Flash quiz state changes       |
| `watchAlarm()`       | ALARM_STATUS        | Alarm state changes            |
| `watchLanguage()`    | APP_LANGUAGE        | Language change side effects    |
| `watchSelectedLang()`| LANG_SELECTED       | Language ID change effects     |

---

## Navigation Architecture

The app uses **React Navigation v6** with a multi-level navigation hierarchy combining **Stack**, **Bottom Tab**, and **Drawer** navigators.

### Navigation Hierarchy

```
App Root (AuthContext Provider)
|
+-- [isLoading = true]  -->  Splash Screen
|
+-- [isUpdation = true] -->  Updation Stack
|   +-- Update Screen
|   +-- ConnectivityError
|
+-- [userToken = null]  -->  LoginStack
|   +-- Login
|   +-- VerifyOtp
|   +-- SignUp
|   +-- CompleteProfile
|   +-- ForgotPassword
|   +-- SetPassword
|   +-- ConnectivityError
|
+-- [isVerify = false]  -->  Verification Stack
|   +-- AccountVerification
|   +-- ConnectivityError
|
+-- [isVerify = true]   -->  SignIn (Main App)
    +-- DrawerScreen (Drawer Navigator)
    |   +-- TabNavigator (Bottom Tabs)
    |       +-- Home Tab
    |       +-- Scan Tab (conditional - hidden for country_id in [2, 3])
    |       +-- Learn Tab
    |       +-- Profile Tab
    |
    +-- Modal Stack Screens (overlaid on tabs)
        +-- Notification / NotificationDetail
        +-- FAQ / FAQDetail
        +-- NewsListing / NewsDetail
        +-- MyPoints
        +-- Settings / AppLanguage
        +-- Favourites
        +-- SalesPerformance
        +-- CourseDetails / FlashVideo / Quiz / QuizSummary
        +-- Search
        +-- ProductCatalogueListing / ProductCatalogueDetails
        +-- FindDealer / FindColor
        +-- CompetitionList
        +-- Coupons / Redemptions
        +-- ResetPassword / EditDOB
        +-- Chat
        +-- WebView
        +-- OcrScanFailed
        +-- GiftDetail
        +-- RewardRedeemList / RedeemRewardDetail
        +-- Various status screens
```

### Conditional Navigation

- **Scan Tab**: Only shown when `country_id` is NOT in `[2, 3]` (see `_isOcrEnabled` / `OCR_DISABLED_COUNTRY_IDS` in `App/Helper/converter.js`). This is a country-specific feature for invoice scanning.
- **Auth Flow**: The navigator automatically switches between Login, Verification, Update, and Main App stacks based on `AuthContext` state.

---

## Networking Layer

### API Service (`/App/Service/service.js`)

All API calls go through a centralized service function:

```javascript
Service(isGet, api, params, auth_token = null, isV2)
```

| Parameter    | Type    | Description                                      |
| ------------ | ------- | ------------------------------------------------ |
| `isGet`      | boolean | `true` for GET requests, `false` for POST        |
| `api`        | string  | API endpoint path                                |
| `params`     | object  | Request parameters (query for GET, body for POST)|
| `auth_token` | string  | JWT Bearer token (auto-injected)                 |
| `isV2`       | boolean | Use v2 API base URL                              |

**Headers sent with every request:**
- `Authorization: Bearer <token>`
- `language-id: <1 or 2>` (Arabic or English)

**Error Handling:**

| Status Code | Handling                                    |
| ----------- | ------------------------------------------- |
| 400         | Bad request - return error response         |
| 401         | Unauthorized - trigger sign out             |
| 422         | Validation error - return error details     |
| 500         | Server error - return error                 |
| 504         | Gateway timeout - return timeout error      |

### AWS S3 Upload (`/App/Service/aws.js`)

```javascript
awsService(params, file, url)
```

- Handles **multipart form-data** uploads
- **60-second timeout**
- Used for invoice photo uploads, chat attachments, and profile images
- Supports dynamic file type detection

### WebSocket (Chat)

```javascript
const SOCKET = new WebSocket(Config.WEB_SOCKET_URL);
// URL: Config.WEB_SOCKET_URL (from .env)
```

- Real-time bidirectional messaging
- Token-based authentication on connection
- Connection managed on screen focus/blur lifecycle
- Message format includes type, data, and recipient_id

### API Endpoints (`/App/Helper/api.js`)

Key endpoint categories:
- **Auth**: login, register, verify-otp, forgot-password
- **Profile**: profile/get, profile/update
- **Training**: courses, quiz, flash-video
- **Sales**: invoices, sales-performance
- **Rewards**: points, coupons, redemptions
- **General**: latest-version, notifications, faq
- **Chat**: chat-count, chat-history

---

## Authentication Architecture

### Auth Context

The app uses React Context (`AuthContext`) to manage authentication state globally.

```javascript
AuthContext = {
  login(),          // Redirect to login screen
  signIn(),         // Complete sign-in, store token
  verifyAccount(),  // Handle account verification
  signOut(),        // Clear token, redirect to login
  appUpdate()       // Force app update screen
}
```

### Auth Flow

```
App Launch
    |
    v
Check Encrypted Storage for @ACCESS_TOKEN
    |
    +-- Token found --> Validate token via API
    |       |
    |       +-- Valid + APPROVED --> Main App
    |       +-- Valid + NOT APPROVED --> Account Verification
    |       +-- Invalid/Expired --> Login Screen
    |
    +-- No token --> Login Screen
            |
            v
        Login (Email/Phone + Password)
            |
            v
        OTP Verification
            |
            v
        Check approval_status
            |
            +-- "APPROVED" --> Main App
            +-- Other --> Account Verification (pending admin approval)
```

### Secure Storage

Uses `react-native-encrypted-storage` (not AsyncStorage) for sensitive data:

| Key                    | Data                              |
| ---------------------- | --------------------------------- |
| `@ACCESS_TOKEN`        | JWT authentication token          |
| `@SELECTED_LANGUAGE`   | User language preference          |

---

## Localization

### Setup

The app supports **English** and **Arabic** (with RTL layout).

| File                        | Purpose                      |
| --------------------------- | ---------------------------- |
| `/App/Locales/en.json`      | English translations         |
| `/App/Locales/ar.json`      | Arabic translations          |
| `/App/Locales/i18n.js`      | i18n configuration           |

### How It Works

1. Language preference stored in encrypted storage and Redux state
2. Language ID sent as header in every API request (`language-id: 1` for Arabic, `2` for English)
3. RTL layout managed via `I18nManager` for Arabic
4. **App restart required** when switching languages (to apply RTL/LTR changes)
5. Over 100 translation keys covering all UI text

### Language IDs

| ID | Language | Direction |
| -- | -------- | --------- |
| 1  | Arabic   | RTL       |
| 2  | English  | LTR       |

---

## Theme & Styling

### Structure

| File                        | Purpose                               |
| --------------------------- | ------------------------------------- |
| `/App/Theme/base.js`        | Base styles (49KB) - core layouts     |
| `/App/Theme/theme.js`       | Extended theme (42KB) - screen styles |
| `/App/Theme/colors.js`      | Color palette constants               |
| `/App/Theme/constants.js`   | Dimensions, spacing, layout constants |

### Approach

- **StyleSheet-based**: All styles use `StyleSheet.create()` for performance
- **Centralized**: Styles defined in theme files, imported by components
- **No CSS-in-JS library**: Pure React Native styling
- **Font scaling disabled** globally for consistent typography
- **Safe area handling** via `react-native-safe-area-context`

---

## Third-Party Integrations

### Firebase

| Service            | Package                            | Purpose                    |
| ------------------ | ---------------------------------- | -------------------------- |
| Firebase Core      | @react-native-firebase/app 20.4.0  | Firebase SDK initialization|
| Crashlytics        | @react-native-firebase/crashlytics | Crash reporting            |

### Sentry

- **Package**: @sentry/react-native 5.31.0
- **DSN**: Configured in app initialization
- **Org**: Configured in Sentry dashboard
- **Project**: the-jotun-way
- **Region**: EU (de.sentry.io)
- **Trace sample rate**: 100% (1.0)

### OneSignal

- **Package**: react-native-onesignal 5.0.6
- **Purpose**: Push notifications
- **App ID**: Configured via environment variable

### Google Sign-In

- **Package**: @react-native-google-signin/google-signin 11.0.1
- **Purpose**: Social login

---

## Custom Plugins

The app includes modified/forked versions of popular libraries in `/App/Src/Plugins/`:

| Plugin            | Base Library              | Customizations                          |
| ----------------- | ------------------------- | --------------------------------------- |
| GiftedChat        | react-native-gifted-chat  | Custom bubble, input toolbar, message rendering, video/image support |
| SwiperFlatlist    | Custom                    | Custom swiper with pagination and gesture support |
| VideoPlayer       | react-native-video-player | Custom video playback controls          |
| CalendarPicker    | Custom                    | Custom date picker UI                   |

---

## Key Architectural Decisions

1. **Bare React Native over Expo**: Chosen for full native module access (camera, Firebase, etc.)
2. **Redux + Saga over Context/MobX**: Centralized state with powerful async handling
3. **Axios over Fetch**: Better error handling, interceptors, request/response transformation
4. **Encrypted Storage over AsyncStorage**: Security requirement for token storage
5. **Forked Plugins**: Custom UI requirements necessitated forking standard libraries
6. **Code Obfuscation**: Production builds obfuscated for IP protection
7. **Dual Error Tracking**: Both Sentry (detailed errors) and Firebase Crashlytics (native crashes) for comprehensive coverage
