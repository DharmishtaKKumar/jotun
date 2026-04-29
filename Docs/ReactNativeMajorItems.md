# React Native Major Items - The Jotun Way

## Table of Contents

1. [React Native Setup](#1-react-native-setup)
2. [Navigation (React Navigation v6)](#2-navigation-react-navigation-v6)
3. [State Management (Redux + Saga)](#3-state-management-redux--saga)
4. [Networking & API Communication](#4-networking--api-communication)
5. [Secure Storage](#5-secure-storage)
6. [Push Notifications (OneSignal)](#6-push-notifications-onesignal)
7. [Camera & Media Handling](#7-camera--media-handling)
8. [Video Playback](#8-video-playback)
9. [Real-Time Chat (WebSocket + Gifted Chat)](#9-real-time-chat-websocket--gifted-chat)
10. [Internationalization (i18n) & RTL Support](#10-internationalization-i18n--rtl-support)
11. [Permissions Handling](#11-permissions-handling)
12. [Deep Linking & Notifications Routing](#12-deep-linking--notifications-routing)
13. [Code Obfuscation & Security](#13-code-obfuscation--security)
14. [Performance Optimizations](#14-performance-optimizations)
15. [Splash Screen Management](#15-splash-screen-management)
16. [Orientation Handling](#16-orientation-handling)
17. [Custom Fonts & Icons](#17-custom-fonts--icons)
18. [Native Module Integration](#18-native-module-integration)
19. [Dependency Patching](#19-dependency-patching)
20. [Testing Setup](#20-testing-setup)
21. [Common Patterns & Best Practices](#21-common-patterns--best-practices)

---

## 1. React Native Setup

### Framework

This is a **bare React Native** project (not Expo). This means:
- Full access to native code (Java/Kotlin for Android, Objective-C/Swift for iOS)
- Manual linking of native dependencies
- Custom native module integration
- Complete build system control (Gradle for Android, Xcode for iOS)

### Key Versions

| Package               | Version  |
| --------------------- | -------- |
| react-native          | 0.73.2   |
| react                 | 18.2.0   |
| typescript            | 5.0.4    |
| metro (bundler)       | (built-in with RN 0.73) |

### Entry Point

```
index.js
  --> App/Navigator/router.js  (Root component with AuthContext)
```

### Metro Bundler Configuration

**File**: `metro.config.js`

```javascript
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withSentryConfig } = require('@sentry/react-native/metro');

const config = {
    // Custom serializer for code obfuscation (production only)
    serializer: {
        customSerializer: jsobbfuscatorPlugin  // Only in non-dev
    }
};

module.exports = withSentryConfig(mergeConfig(getDefaultConfig(__dirname), config));
```

### Babel Configuration

**File**: `babel.config.js`

```javascript
module.exports = {
    presets: ['module:@react-native/babel-preset'],
    plugins: ['react-native-reanimated/plugin'],  // Must be last
};
```

**Important**: The `react-native-reanimated/plugin` must always be the **last** plugin in the list.

---

## 2. Navigation (React Navigation v6)

### Packages Used

| Package                          | Version | Purpose                        |
| -------------------------------- | ------- | ------------------------------ |
| @react-navigation/native        | 6.1.7   | Core navigation                |
| @react-navigation/stack         | 6.3.17  | Stack navigator                |
| @react-navigation/bottom-tabs   | 6.5.8   | Bottom tab navigator           |
| @react-navigation/drawer        | 6.6.3   | Drawer navigator               |
| react-native-screens             | 3.29.0  | Native screen optimization     |
| react-native-safe-area-context   | 4.8.2   | Safe area insets               |
| react-native-gesture-handler     | 2.14.1  | Gesture support                |

### Navigator Hierarchy

```javascript
// Root: Stack Navigator (handles auth state)
<Stack.Navigator>
    {isLoading ? (
        <Stack.Screen name="Splash" />
    ) : isUpdation ? (
        <Stack.Screen name="Updation" />       // Force update
    ) : userToken == null ? (
        <Stack.Screen name="LoginStack" />      // Unauthenticated
    ) : !isVerify ? (
        <Stack.Screen name="Verification" />    // Pending approval
    ) : (
        <Stack.Screen name="SignIn" />           // Authenticated - Main App
    )}
</Stack.Navigator>

// SignIn: Stack with Drawer + Tabs
<Stack.Navigator>
    <Stack.Screen name="DrawerScreen" component={DrawerNavigator} />
    {/* 30+ modal screens */}
    <Stack.Screen name="Notification" />
    <Stack.Screen name="CourseDetails" />
    <Stack.Screen name="Chat" />
    {/* ... */}
</Stack.Navigator>

// Drawer: Contains Tab Navigator
<Drawer.Navigator drawerContent={DrawerContent}>
    <Drawer.Screen name="Tabs" component={TabNavigator} />
</Drawer.Navigator>

// Tabs: Bottom Tab Navigator
<Tab.Navigator tabBar={TabElement}>
    <Tab.Screen name="Home" />
    {_isOcrEnabled(country_id) && <Tab.Screen name="Scan" />}
    <Tab.Screen name="Learn" />
    <Tab.Screen name="Profile" />
</Tab.Navigator>
```

### Custom Tab Bar

The app uses a custom tab bar component (`TabElement`) instead of the default:
- Custom icons from IcoMoon font
- Conditional tab rendering (Scan tab hidden for certain countries)
- Badge support (unread notification count)
- Custom active/inactive styling

### Route Constants

**File**: `App/Navigator/route.js`

All route names are defined as constants to prevent typos:

```javascript
export const ROUTES = {
    HOME: 'Home',
    SCAN: 'Scan',
    LEARN: 'Learn',
    PROFILE: 'Profile',
    LOGIN: 'Login',
    COURSE_DETAILS: 'CourseDetails',
    // ... all routes
};
```

### Navigation Patterns

```javascript
// Navigate to a screen
navigation.navigate('CourseDetails', { courseId: 123 });

// Navigate and reset stack
navigation.reset({
    index: 0,
    routes: [{ name: 'Home' }],
});

// Go back
navigation.goBack();

// Open drawer
navigation.openDrawer();

// Access route params
const { courseId } = route.params;
```

---

## 3. State Management (Redux + Saga)

### Store Setup

**File**: `App/Store/index.js`

```javascript
import { createStore, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import rootReducer from './Reducer/reducer';
import rootSaga from './Sagas/sagas';

const sagaMiddleware = createSagaMiddleware();
const Store = createStore(rootReducer, applyMiddleware(sagaMiddleware));
sagaMiddleware.run(rootSaga);

export default Store;
```

### Reducer

**File**: `App/Store/Reducer/reducer.js`

```javascript
const initialState = {
    USER_DATA: {},
    USER_TOKEN: null,
    FLASH_QUIZ_STATUS: false,
    ALARM_STATUS: false,
    APP_LANGUAGE: null,
    LANG_SELECTED: null,
    UNREAD_MESSAGES_COUNT: 0
};

const rootReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'PROFILE':
            return { ...state, USER_DATA: action.payload };
        case 'SIGN_IN':
            return { ...state, USER_TOKEN: action.payload };
        case 'FLASH_STATUS':
            return { ...state, FLASH_QUIZ_STATUS: action.payload };
        case 'ALARM':
            return { ...state, ALARM_STATUS: action.payload };
        case 'LANGUAGE_SELECTION':
            return { ...state, APP_LANGUAGE: action.payload };
        case 'SELECTED_LANG_ID':
            return { ...state, LANG_SELECTED: action.payload };
        case 'CHAT_COUNT':
            return { ...state, UNREAD_MESSAGES_COUNT: action.payload };
        default:
            return state;
    }
};
```

### Saga Watchers

**File**: `App/Store/Sagas/sagas.js`

```javascript
import { takeLatest } from 'redux-saga/effects';

function* watchProfile() { yield takeLatest('USER_DATA', handleProfile); }
function* watchSignIn() { yield takeLatest('USER_TOKEN', handleSignIn); }
function* watchFlashQuiz() { yield takeLatest('FLASH_QUIZ_STATUS', handleFlash); }
// ... more watchers

export default function* rootSaga() {
    yield all([
        watchProfile(),
        watchSignIn(),
        watchFlashQuiz(),
        watchAlarm(),
        watchLanguage(),
        watchSelectedLang(),
    ]);
}
```

### Using Redux in Components

```javascript
import { useSelector, useDispatch } from 'react-redux';

const MyComponent = () => {
    // Read state
    const userData = useSelector(state => state.USER_DATA);
    const token = useSelector(state => state.USER_TOKEN);
    const language = useSelector(state => state.APP_LANGUAGE);

    // Dispatch actions
    const dispatch = useDispatch();
    dispatch({ type: 'PROFILE', payload: newUserData });
    dispatch({ type: 'CHAT_COUNT', payload: 5 });
};
```

---

## 4. Networking & API Communication

### Axios Service Layer

**File**: `App/Service/service.js`

```javascript
import axios from 'axios';
import Config from 'react-native-config';

const Service = async (isGet, api, params, auth_token = null, isV2 = false) => {
    const baseURL = isV2
        ? Config.API_URL_AUTH.replace('/customer/', '/v2/customer/')
        : Config.API_URL_AUTH;

    const headers = {
        'Authorization': `Bearer ${auth_token}`,
        'language-id': languageId,  // 1 for Arabic, 2 for English
    };

    if (isGet) {
        return await axios.get(`${baseURL}${api}`, { headers, params });
    } else {
        return await axios.post(`${baseURL}${api}`, params, { headers });
    }
};
```

### AWS S3 File Upload

**File**: `App/Service/aws.js`

```javascript
const awsService = async (params, file, url) => {
    const formData = new FormData();

    // Append presigned URL params
    Object.keys(params).forEach(key => {
        formData.append(key, params[key]);
    });

    // Append file
    formData.append('file', {
        uri: file.uri,
        type: file.type,
        name: file.name,
    });

    return await axios.post(url, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 60000,  // 60 second timeout for uploads
    });
};
```

### API Endpoint Constants

**File**: `App/Helper/api.js`

```javascript
export const API = {
    // Auth
    LOGIN: 'auth/login',
    REGISTER: 'auth/register',
    VERIFY_OTP: 'auth/verify-otp',
    FORGOT_PASSWORD: 'auth/forgot-password',

    // Profile
    GET_PROFILE: 'profile/get',
    UPDATE_PROFILE: 'profile/update',

    // Training
    COURSES: 'courses',
    QUIZ_SUBMIT: 'quiz/submit',

    // General
    LATEST_VERSION: 'general/latest-version',
    NOTIFICATIONS: 'notifications',
    FAQ: 'faq',

    // Favorites
    TOGGLE_FAVOURITE: 'favourite/resource',

    // Chat
    CHAT_COUNT: 'chat/chat-count',
};
```

---

## 5. Secure Storage

### Encrypted Storage

**Package**: `react-native-encrypted-storage` v4.0.3

Unlike `AsyncStorage`, encrypted storage uses:
- **iOS**: Keychain Services
- **Android**: SharedPreferences with Android Keystore encryption

```javascript
import EncryptedStorage from 'react-native-encrypted-storage';

// Store a value
await EncryptedStorage.setItem('@ACCESS_TOKEN', token);

// Read a value
const token = await EncryptedStorage.getItem('@ACCESS_TOKEN');

// Remove a value
await EncryptedStorage.removeItem('@ACCESS_TOKEN');

// Clear all stored data
await EncryptedStorage.clear();
```

### Stored Keys

| Key                     | Data                          | When Set                    |
| ----------------------- | ----------------------------- | --------------------------- |
| `@ACCESS_TOKEN`         | JWT authentication token      | On login/sign-in            |
| `@SELECTED_LANGUAGE`    | Language code ('en' or 'ar')  | On language change          |

---

## 6. Push Notifications (OneSignal)

### Setup

**Package**: `react-native-onesignal` v5.0.6

```javascript
import { OneSignal } from 'react-native-onesignal';

// Initialize (called once at app start)
const _initializeOneSignal = async () => {
    await OneSignal.initialize(Config.ONESIGNAL_APPID);

    // Request permission
    const permission = await OneSignal.Notifications.hasPermission();
    if (!permission) {
        await OneSignal.Notifications.requestPermission(true);
    }
};
```

### iOS Notification Service Extension

The project includes a separate iOS target for rich notifications:

**Path**: `ios/OneSignalNotificationServiceExtension/`

This enables:
- Rich media in notifications (images, buttons)
- Notification content modification before display
- Badge count management

### Android Configuration

OneSignal is configured in the Android native layer via:
- `android/app/src/main/java/com/thejotunway/MainActivity.java`
- `google-services.json` (Firebase for FCM)

### Handling Notification Events

```javascript
// Listen for notification opened
OneSignal.Notifications.addEventListener('click', (event) => {
    const data = event.notification.additionalData;
    // Navigate based on notification type
    if (data.type === 'chat') {
        navigation.navigate('Chat');
    } else if (data.type === 'course') {
        navigation.navigate('CourseDetails', { id: data.courseId });
    }
});

// Listen for notification received (foreground)
OneSignal.Notifications.addEventListener('foregroundWillDisplay', (event) => {
    // Show in-app notification or suppress
    event.getNotification().display();
});
```

---

## 7. Camera & Media Handling

### Vision Camera

**Package**: `react-native-vision-camera` v4.5.2

Used for invoice scanning:

```javascript
import { Camera, useCameraDevice } from 'react-native-vision-camera';

const ScanInvoice = () => {
    const device = useCameraDevice('back');
    const camera = useRef(null);

    const takePhoto = async () => {
        const photo = await camera.current.takePhoto({
            qualityPrioritization: 'quality',
        });
        // photo.path contains the file path
    };

    return (
        <Camera
            ref={camera}
            device={device}
            isActive={true}
            photo={true}
        />
    );
};
```

### Image Picker

**Package**: `react-native-image-picker` v7.1.2

Used for gallery selection and camera photos:

```javascript
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

// From camera
const result = await launchCamera({
    mediaType: 'photo',
    quality: 0.8,
    maxWidth: 1024,
    maxHeight: 1024,
});

// From gallery
const result = await launchImageLibrary({
    mediaType: 'photo',
    quality: 0.8,
    selectionLimit: 1,
});

if (!result.didCancel && result.assets?.length > 0) {
    const image = result.assets[0];
    // image.uri, image.type, image.fileName
}
```

### Document Picker

**Package**: `react-native-document-picker` v9.3.1

Used for file selection (invoices, chat attachments):

```javascript
import DocumentPicker from 'react-native-document-picker';

const pickDocument = async () => {
    try {
        const result = await DocumentPicker.pick({
            type: [
                DocumentPicker.types.pdf,
                DocumentPicker.types.images,
            ],
        });
        // result[0].uri, result[0].type, result[0].name
    } catch (err) {
        if (DocumentPicker.isCancel(err)) {
            // User cancelled
        }
    }
};
```

### PDF Thumbnail

**Package**: `react-native-pdf-thumbnail` v1.3.1

Generates preview thumbnails for uploaded PDF files:

```javascript
import PdfThumbnail from 'react-native-pdf-thumbnail';

const { uri } = await PdfThumbnail.generate(pdfFilePath, 0); // page 0
// uri contains the thumbnail image path
```

---

## 8. Video Playback

### Packages

| Package                    | Version | Purpose                      |
| -------------------------- | ------- | ---------------------------- |
| react-native-video         | 5.2.1   | Core video player            |
| react-native-video-player  | 0.13.0  | Player UI controls           |
| react-native-video-cache   | 2.7.4   | Video caching for offline    |

### Usage

```javascript
import Video from 'react-native-video';

<Video
    source={{ uri: videoUrl }}
    style={styles.video}
    controls={true}
    resizeMode="contain"
    onLoad={(data) => {
        // Video loaded, get duration
        setDuration(data.duration);
    }}
    onProgress={(data) => {
        // Track watch progress
        setCurrentTime(data.currentTime);
    }}
    onEnd={() => {
        // Video completed
        markModuleComplete();
    }}
/>
```

### Video Caching

```javascript
import { CachingModule } from 'react-native-video-cache';

// Converts a URL to a cached URL
const cachedUrl = await CachingModule.convert(videoUrl);
// Use cachedUrl as video source - plays from cache if available
```

### Custom Video Player Plugin

**Path**: `App/Src/Plugins/VideoPlayer/`

A modified video player with custom controls matching the app's design:
- Play/pause button
- Progress bar
- Duration display
- Fullscreen toggle

---

## 9. Real-Time Chat (WebSocket + Gifted Chat)

### WebSocket Connection

```javascript
// Establish connection
const SOCKET = new WebSocket(Config.WEB_SOCKET_URL);
// URL: Config.WEB_SOCKET_URL (from .env)

// Authenticate
SOCKET.onopen = () => {
    SOCKET.send(JSON.stringify({
        type: 'token',
        data: USER_TOKEN,
        recipient_id: country_admin_id
    }));
};

// Receive messages
SOCKET.onmessage = (event) => {
    const message = JSON.parse(event.data);
    // Add to GiftedChat messages
};

// Send message
SOCKET.send(JSON.stringify({
    type: 'message',
    data: messageText,
    recipient_id: adminId
}));

// Handle errors
SOCKET.onerror = (error) => {
    console.error('WebSocket error:', error);
};

// Clean up on screen blur
SOCKET.close();
```

### Gifted Chat (Custom Plugin)

**Path**: `App/Src/Plugins/GiftedChat/`

The app uses a **forked and customized** version of `react-native-gifted-chat`:

| Custom Component     | Purpose                                    |
| -------------------- | ------------------------------------------ |
| `Bubble.js`          | Custom message bubble with Jotun styling   |
| `MessageText.js`     | Custom text rendering                      |
| `MessageImage.js`    | Image messages with preview modal          |
| `MessageVideo.js`    | Video messages with player                 |
| `InputToolbar.js`    | Custom input bar with attachment button    |
| `Send.js`            | Custom send button                         |
| `Composer.js`        | Custom text input field                    |

### Chat Features

- Text messages
- Image messages (with fullscreen preview via `MessageImagePreview` modal)
- Video messages (with video player via `MessageVideoPlayer` modal)
- Document/file attachments
- Message options menu (`MessageOptions` modal)
- Unread message count (displayed as badge on chat icon)
- Clipboard support (copy message text)

---

## 10. Internationalization (i18n) & RTL Support

### Setup

**Package**: `i18n-js` v4.4.3

**Configuration** (`App/Locales/i18n.js`):

```javascript
import { I18n } from 'i18n-js';
import en from './en.json';
import ar from './ar.json';

const i18n = new I18n({ en, ar });
i18n.defaultLocale = 'en';
i18n.enableFallback = true;

export default i18n;
```

### Translation Files

**English** (`App/Locales/en.json`):
```json
{
    "home": "Home",
    "profile": "Profile",
    "training": "Training",
    "chat": "Chat",
    "scan_invoice": "Scan Invoice",
    "my_points": "My Points",
    "no_internet": "No internet connection",
    "login": "Login",
    "logout": "Logout",
    ...
}
```

**Arabic** (`App/Locales/ar.json`):
```json
{
    "home": "الرئيسية",
    "profile": "الملف الشخصي",
    "training": "التدريب",
    "chat": "الدردشة",
    ...
}
```

### Usage in Components

```javascript
import i18n from '../../Locales/i18n';

// In JSX
<Text>{i18n.t('home')}</Text>
<Text>{i18n.t('my_points')}</Text>

// With interpolation
<Text>{i18n.t('welcome', { name: userName })}</Text>
```

### RTL Support

```javascript
import { I18nManager } from 'react-native';

// Enable RTL for Arabic
I18nManager.forceRTL(true);
I18nManager.allowRTL(true);

// Disable RTL for English
I18nManager.forceRTL(false);
I18nManager.allowRTL(false);

// App restart required for RTL changes to take effect
import RNRestart from 'react-native-restart';
RNRestart.restart();
```

### Language-Aware API Requests

Every API request includes a `language-id` header:
```javascript
headers: {
    'language-id': isArabic ? '1' : '2'
}
```

The backend returns localized content based on this header.

---

## 11. Permissions Handling

### Package

`react-native-permissions` v4.1.1

### Permission Types Used

| Permission           | Platform   | Feature                         |
| -------------------- | ---------- | ------------------------------- |
| Camera               | Both       | Invoice scanning, profile photo |
| Photo Library        | Both       | Image selection                 |
| Storage (Write)      | Android    | File downloads (API < 29)       |
| Notifications        | Both       | Push notifications (via OneSignal) |
| Location             | Both       | Dealer finder (if used)         |

### Permission Flow

```javascript
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';

const requestCameraPermission = async () => {
    const permission = Platform.OS === 'ios'
        ? PERMISSIONS.IOS.CAMERA
        : PERMISSIONS.ANDROID.CAMERA;

    const result = await check(permission);

    switch (result) {
        case RESULTS.GRANTED:
            // Permission already granted
            openCamera();
            break;

        case RESULTS.DENIED:
            // Permission can be requested
            const requestResult = await request(permission);
            if (requestResult === RESULTS.GRANTED) {
                openCamera();
            }
            break;

        case RESULTS.BLOCKED:
            // Permission permanently denied
            // Show alert to open Settings
            Alert.alert(
                'Permission Required',
                'Please enable camera access in Settings',
                [{ text: 'Open Settings', onPress: openSettings }]
            );
            break;
    }
};
```

### Storage Permission (Android Legacy)

For Android API < 29, storage write permission is required for downloads:

```javascript
import { PermissionsAndroid, Platform } from 'react-native';

const requestStoragePermission = async () => {
    if (Platform.OS === 'android' && Platform.Version < 29) {
        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true; // Not needed on iOS or Android 29+
};
```

---

## 12. Deep Linking & Notifications Routing

### Notification-Based Navigation

When a user taps a notification, the app navigates to the relevant screen:

```javascript
// In router.js or App component
OneSignal.Notifications.addEventListener('click', (event) => {
    const data = event.notification.additionalData;

    switch (data?.type) {
        case 'chat':
            navigationRef.navigate('Chat');
            break;
        case 'course':
            navigationRef.navigate('CourseDetails', { id: data.courseId });
            break;
        case 'quiz':
            navigationRef.navigate('Quiz', { id: data.quizId });
            break;
        case 'news':
            navigationRef.navigate('NewsDetail', { id: data.newsId });
            break;
        default:
            navigationRef.navigate('Notification');
            break;
    }
});
```

### Navigation Ref (for navigation outside components)

```javascript
import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

// Navigate from anywhere (e.g., notification handler)
navigationRef.navigate('ScreenName', { params });
```

---

## 13. Code Obfuscation & Security

### JavaScript Obfuscation

**Package**: `obfuscator-io-metro-plugin` v2.1.3

**Configuration** (`metro.config.js`):

```javascript
const jsobbfuscatorPlugin = require('obfuscator-io-metro-plugin')(
    {
        compact: true,
        sourceMap: false,
        controlFlowFlattening: true,
        controlFlowFlatteningThreshold: 1,
        numbersToExpressions: true,
        simplify: true,
        stringArrayShuffle: true,
        splitStrings: true,
        stringArrayThreshold: 1,
    },
    {
        runInDev: false,               // Only obfuscate in production
        logObfuscatedFiles: true,
    }
);
```

### What's Protected

| Feature                        | Description                                    |
| ------------------------------ | ---------------------------------------------- |
| Control Flow Flattening        | Makes code logic hard to follow                |
| String Array Shuffling         | Strings are randomized in an array             |
| String Splitting               | Strings broken into pieces                     |
| Numbers to Expressions         | `42` becomes a computed expression             |
| Compact Output                 | Removes whitespace and formatting              |

### Additional Security Measures

1. **Encrypted Storage**: Tokens stored in OS-level encrypted storage (Keychain/Keystore)
2. **Bearer Token Auth**: All API calls use JWT Bearer tokens
3. **HTTPS Only**: All API endpoints use HTTPS
4. **Secure WebSocket**: Chat uses `wss://` (encrypted WebSocket)
5. **No Hardcoded Secrets**: Sensitive values in `.env` files (not committed to git)

---

## 14. Performance Optimizations

### RecyclerListView

**Package**: `recyclerlistview` v4.2.0

Used instead of `FlatList` for large lists (better performance):

```javascript
import { RecyclerListView, DataProvider, LayoutProvider } from 'recyclerlistview';

const layoutProvider = new LayoutProvider(
    (index) => 0, // Single view type
    (type, dim) => {
        dim.width = screenWidth;
        dim.height = 100; // Estimated row height
    }
);

<RecyclerListView
    layoutProvider={layoutProvider}
    dataProvider={dataProvider}
    rowRenderer={renderItem}
/>
```

### React Native Reanimated

**Package**: `react-native-reanimated` v3.6.1

Used for smooth, native-driven animations:
- Tab transitions
- Modal animations
- Drawer open/close
- List item animations

### Font Scaling Disabled

```javascript
// In App root
Text.defaultProps = {
    ...Text.defaultProps,
    allowFontScaling: false,
};

TextInput.defaultProps = {
    ...TextInput.defaultProps,
    allowFontScaling: false,
};
```

This ensures consistent UI across different device font size settings.

### useMemoOne

**Package**: `use-memo-one` v1.1.3

Provides stable memoization for expensive computations:
```javascript
import { useMemoOne } from 'use-memo-one';

const expensiveValue = useMemoOne(() => computeExpensive(data), [data]);
```

---

## 15. Splash Screen Management

### Package

`react-native-splash-screen` v3.3.0

### Usage

```javascript
import SplashScreen from 'react-native-splash-screen';

// In App initialization (after auth check is complete)
useEffect(() => {
    // ... perform initialization
    // ... check token, fetch profile

    SplashScreen.hide(); // Hide splash when ready
}, []);
```

### Platform Configuration

- **Android**: Splash screen configured in `android/app/src/main/res/` (layout + drawable)
- **iOS**: Splash screen configured via `LaunchScreen.storyboard` in Xcode

---

## 16. Orientation Handling

### Package

`react-native-orientation-locker` v1.6.0

```javascript
import Orientation from 'react-native-orientation-locker';

// Lock to portrait (most screens)
Orientation.lockToPortrait();

// Allow landscape (video player)
Orientation.unlockAllOrientations();

// Listen for orientation changes
Orientation.addOrientationListener((orientation) => {
    // 'PORTRAIT', 'LANDSCAPE-LEFT', 'LANDSCAPE-RIGHT'
});
```

### Usage Pattern

- **Default**: App locked to portrait mode
- **Video playback**: Unlocked to allow landscape for fullscreen video
- **On video exit**: Relocked to portrait

---

## 17. Custom Fonts & Icons

### IcoMoon Icon Font

**Path**: `App/Assets/icomoon/`

The app uses a custom icon font generated via IcoMoon:

```javascript
import { createIconSetFromIcoMoon } from 'react-native-vector-icons';
import icoMoonConfig from '../Assets/icomoon/selection.json';

const Icon = createIconSetFromIcoMoon(icoMoonConfig);

// Usage
<Icon name="home" size={24} color="#333" />
<Icon name="scan" size={24} color="#333" />
<Icon name="profile" size={24} color="#333" />
```

### Vector Icons

**Package**: `react-native-vector-icons` v10.0.3

Also used for standard icon sets (MaterialIcons, FontAwesome, etc.):

```javascript
import Icon from 'react-native-vector-icons/MaterialIcons';

<Icon name="arrow-back" size={24} color="#000" />
```

---

## 18. Native Module Integration

### Firebase

| Module                              | Purpose                    |
| ----------------------------------- | -------------------------- |
| `@react-native-firebase/app`        | Firebase core              |
| `@react-native-firebase/crashlytics`| Crash reporting            |

### Google Sign-In

| Module                                    | Purpose              |
| ----------------------------------------- | -------------------- |
| `@react-native-google-signin/google-signin` | OAuth authentication |

### Platform-Specific Setup

**Android** (`android/app/build.gradle`):
```groovy
dependencies {
    implementation platform('com.google.firebase:firebase-bom:32.0.0')
    implementation 'com.google.firebase:firebase-crashlytics'
}
```

**iOS** (`ios/Podfile`):
```ruby
pod 'Firebase', :modular_headers => true
pod 'FirebaseCore', :modular_headers => true
pod 'FirebaseCrashlytics', :modular_headers => true
```

---

## 19. Dependency Patching

### Package

`patch-package` v8.0.0

When a third-party package has a bug that hasn't been fixed upstream, `patch-package` allows applying local patches.

### How It Works

```bash
# After modifying a file in node_modules/
npx patch-package <package-name>

# This creates a patch file in /patches/
# Example: patches/react-native-video+5.2.1.patch
```

### Auto-Apply

In `package.json`:
```json
{
    "scripts": {
        "postinstall": "patch-package"
    }
}
```

Patches are automatically applied after every `npm install`.

---

## 20. Testing Setup

### Configuration

**File**: `jest.config.js`

```javascript
module.exports = {
    preset: 'react-native',
    // ... configuration
};
```

### Testing Packages

| Package                   | Version | Purpose                   |
| ------------------------- | ------- | ------------------------- |
| jest                      | 29.6.3  | Test runner               |
| react-test-renderer       | 18.2.0  | Component rendering       |
| @types/react-test-renderer| 18.0.0  | TypeScript types          |
| babel-jest                | 29.6.3  | Babel transformation      |

### Running Tests

```bash
# Run all tests
npx jest

# Run specific test file
npx jest __tests__/App.test.js

# Run with coverage
npx jest --coverage

# Watch mode
npx jest --watch
```

---

## 21. Common Patterns & Best Practices

### Screen/Container Pattern

Every screen follows a similar pattern:

```javascript
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import Service from '../../Service/service';
import i18n from '../../Locales/i18n';
import styles from '../../Theme/theme';

const MyScreen = ({ navigation, route }) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(null);
    const token = useSelector(state => state.USER_TOKEN);
    const userData = useSelector(state => state.USER_DATA);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await Service(true, 'endpoint', {}, token);
            if (response?.status === 200) {
                setData(response.data);
            }
        } catch (error) {
            console.log('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            {loading ? <ActivityIndicator /> : (
                <ScrollView>
                    {/* Screen content */}
                </ScrollView>
            )}
        </View>
    );
};

export default MyScreen;
```

### Toast Notifications

```javascript
import Toast from 'react-native-toast-message';

// Success
Toast.show({ type: 'success', text1: 'Success!', text2: 'Operation completed' });

// Error
Toast.show({ type: 'error', text1: 'Error', text2: 'Something went wrong' });

// Info
Toast.show({ type: 'info', text1: 'Info', text2: 'Please wait...' });
```

### HTML Content Rendering

```javascript
import RenderHtml from 'react-native-render-html';

<RenderHtml
    contentWidth={screenWidth}
    source={{ html: '<p>Content from API</p>' }}
/>
```

### File Downloads

```javascript
import RNFetchBlob from 'rn-fetch-blob';

const downloadFile = async (url, fileName) => {
    const { dirs } = RNFetchBlob.fs;
    const path = `${dirs.DownloadDir}/${fileName}`;

    const response = await RNFetchBlob.config({
        fileCache: true,
        path: path,
    }).fetch('GET', url, {
        Authorization: `Bearer ${token}`,
    });

    // File saved at response.path()
};
```

### Clipboard

```javascript
import Clipboard from '@react-native-clipboard/clipboard';

// Copy to clipboard
Clipboard.setString('text to copy');

// Read from clipboard
const text = await Clipboard.getString();
```

### Network Connectivity Check

```javascript
import NetInfo from '@react-native-community/netinfo';

const checkConnection = async () => {
    const state = await NetInfo.fetch();
    if (!state.isConnected) {
        navigation.navigate('ConnectivityError');
    }
};
```

### Collapsible Sections

```javascript
import Collapsible from 'react-native-collapsible';

const [collapsed, setCollapsed] = useState(true);

<TouchableOpacity onPress={() => setCollapsed(!collapsed)}>
    <Text>Section Title</Text>
</TouchableOpacity>
<Collapsible collapsed={collapsed}>
    <Text>Hidden content...</Text>
</Collapsible>
```

### Circular Progress

```javascript
import { AnimatedCircularProgress } from 'react-native-circular-progress';

<AnimatedCircularProgress
    size={120}
    width={10}
    fill={75}
    tintColor="#00e0ff"
    backgroundColor="#3d5875"
>
    {(fill) => <Text>{`${Math.round(fill)}%`}</Text>}
</AnimatedCircularProgress>
```

### Linear Gradient

```javascript
import LinearGradient from 'react-native-linear-gradient';

<LinearGradient
    colors={['#4c669f', '#3b5998', '#192f6a']}
    style={styles.gradient}
>
    <Text>Gradient Background</Text>
</LinearGradient>
```
