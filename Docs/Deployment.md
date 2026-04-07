# Deployment Documentation - The Jotun Way

## Table of Contents

1. [Environment Configuration](#1-environment-configuration)
2. [Android Build & Deployment](#2-android-build--deployment)
3. [iOS Build & Deployment](#3-ios-build--deployment)
4. [Version Management](#4-version-management)
5. [Code Obfuscation](#5-code-obfuscation)
6. [Pre-Deployment Checklist](#6-pre-deployment-checklist)

---

## 1. Environment Configuration

The app uses `react-native-config` to manage environment-specific configurations via `.env` files.

### Environment Files

| File               | Environment  | Purpose                              |
| ------------------ | ------------ | ------------------------------------ |
| `.env`             | Development  | Preprod/staging API endpoints        |
| `.env.production`  | Production   | Production API endpoints             |

### Environment Variables

```bash
# .env (Development / Preprod)
ENV=dev
API_URL_AUTH=<PREPROD_API_URL>
ONESIGNAL_APPID=<ONESIGNAL_APP_ID>
WEB_SOCKET_URL=<WEBSOCKET_URL>
TERMS_AND_CONDITIONS=https://www.jotun.com/ww-en/about-jotun/legal/terms-and-conditions
PRIVACY_POLICY=https://www.jotun.com/ww-en/about-jotun/legal/privacy-statement
APP_VERSION_ANDROID=1.0.13
ANDROID_RELEASE_VERSION=9
APP_VERSION_IOS=1.0.3
IOS_RELEASE_VERSION=4
```

```bash
# .env.production (Production)
ENV=production
API_URL_AUTH=<PRODUCTION_API_URL>
# ... same keys with production values
```

### How Environment Variables Are Used

- **In JavaScript**: `import Config from 'react-native-config'; Config.API_URL_AUTH`
- **In Android**: Loaded via `dotenv.gradle` in build.gradle
- **In iOS**: Loaded via Build Phase script in Xcode

### Switching Environments

For **Android**, the environment is determined by the build variant:
```bash
# Development
npx react-native run-android

# Production
cd android && ./gradlew assembleRelease
# Production .env is automatically used for release builds
```

For **iOS**, environment is configured via Xcode scheme or build configuration.

---

## 2. Android Build & Deployment

### Build Configuration

**File**: `android/app/build.gradle`

```groovy
android {
    namespace "com.thejotunway"
    compileSdkVersion rootProject.ext.compileSdkVersion  // 34

    defaultConfig {
        applicationId "com.thejotunway"
        minSdkVersion rootProject.ext.minSdkVersion      // 21
        targetSdkVersion rootProject.ext.targetSdkVersion // 34
        versionCode 15
        versionName "1.0.14"
    }
}
```

### Signing Configuration

**Debug builds** use the default debug keystore:
```
android/app/debug.keystore
```

**Release builds** require a production keystore configured in `gradle.properties`:
```properties
MYAPP_UPLOAD_STORE_FILE=your-release-key.keystore
MYAPP_UPLOAD_KEY_ALIAS=your-key-alias
MYAPP_UPLOAD_STORE_PASSWORD=*****
MYAPP_UPLOAD_KEY_PASSWORD=*****
```

### Gradle Plugins

```groovy
plugins {
    id "com.android.application"
    id "com.facebook.react"
    id "com.google.gms.google-services"     // Firebase
    id "com.google.firebase.crashlytics"     // Crashlytics
    id "org.jetbrains.kotlin.android"        // Kotlin support
    id "io.sentry.android.gradle"            // Sentry source maps
}
```

### Build Commands

```bash
# Development build (debug)
npx react-native run-android

# Release APK
cd android && ./gradlew assembleRelease

# Release AAB (for Play Store)
cd android && ./gradlew bundleRelease

# Clean build
cd android && ./gradlew clean

# Output locations:
# APK: android/app/build/outputs/apk/release/app-release.apk
# AAB: android/app/build/outputs/bundle/release/app-release.aab
```

### Android Native Dependencies

| Dependency                | Purpose                        |
| ------------------------- | ------------------------------ |
| google-services.json      | Firebase configuration         |
| sentry.properties         | Sentry source map upload       |
| OneSignal SDK              | Push notification service      |

### Play Store Deployment

1. Increment `versionCode` and `versionName` in `build.gradle`
2. Update `APP_VERSION_ANDROID` and `ANDROID_RELEASE_VERSION` in `.env.production`
3. Build release AAB: `./gradlew bundleRelease`
4. Upload AAB to Google Play Console
5. Submit for review

---

## 3. iOS Build & Deployment

### Build Configuration

**File**: `ios/Podfile`

```ruby
platform :ios  # Version defined by react-native-pods.rb

target 'jotun' do
  config = use_native_modules!
  use_react_native!(:path => config[:reactNativePath])

  # Firebase pods
  pod 'Firebase', :modular_headers => true
  pod 'FirebaseCore', :modular_headers => true
  pod 'FirebaseCrashlytics', :modular_headers => true
  pod 'GoogleUtilities', :modular_headers => true
  pod 'FirebaseInstallations', :modular_headers => true
  # ... additional Firebase pods
end

# OneSignal Notification Service Extension
target 'OneSignalNotificationServiceExtension' do
  pod 'OneSignalXCFramework', '>= 5.0.0', '< 6.0'
end
```

### iOS Targets

| Target                               | Purpose                              |
| ------------------------------------ | ------------------------------------ |
| `jotun`                             | Main application target              |
| `jotunTests`                        | Unit test target                     |
| `OneSignalNotificationServiceExtension` | Rich push notification handling   |

### Build Commands

```bash
# Install CocoaPods dependencies
cd ios && pod install

# Development build
npx react-native run-ios

# Or build via Xcode
open ios/jotun.xcworkspace
# Select scheme -> Product -> Archive
```

### Xcode Configuration

- **Workspace**: `ios/jotun.xcworkspace` (always use workspace, not .xcodeproj)
- **Signing**: Configured in Xcode under Signing & Capabilities
- **Bundle ID**: Configured in Xcode project settings
- **Deployment Target**: Defined by react-native-pods.rb

### App Store Deployment

1. Update version in Xcode (General > Identity > Version & Build)
2. Update `APP_VERSION_IOS` and `IOS_RELEASE_VERSION` in `.env.production`
3. Archive in Xcode: Product > Archive
4. Upload to App Store Connect via Xcode Organizer
5. Submit for App Review

---

## 4. Version Management

### Version Fields

| Platform | Field                      | Location                      | Current Value |
| -------- | -------------------------- | ----------------------------- | ------------- |
| Android  | `versionCode`              | `android/app/build.gradle`    | 15            |
| Android  | `versionName`              | `android/app/build.gradle`    | 1.0.14        |
| Android  | `APP_VERSION_ANDROID`      | `.env` / `.env.production`    | 1.0.13        |
| Android  | `ANDROID_RELEASE_VERSION`  | `.env` / `.env.production`    | 9             |
| iOS      | `APP_VERSION_IOS`          | `.env` / `.env.production`    | 1.0.3         |
| iOS      | `IOS_RELEASE_VERSION`      | `.env` / `.env.production`    | 4             |

### Version Check Flow

On every app launch, the app calls `GET /general/latest-version` to compare:

```javascript
// Server response
{
  android_version: "1.0.14",
  android_release_version: 15,
  ios_version: "1.0.3",
  ios_release_version: 4,
  force_update: false
}
```

- If local version < server version and `force_update: true` --> Block app with Update screen
- If local version < server version and `force_update: false` --> Show optional update prompt
- If versions match --> Continue normally

### Version Increment Process

When releasing a new version:

1. **Update `build.gradle`** (Android):
   - Increment `versionCode` (integer, always goes up)
   - Update `versionName` (semantic version string)

2. **Update Xcode** (iOS):
   - Increment Build number
   - Update Version string

3. **Update `.env.production`**:
   - Update `APP_VERSION_ANDROID` / `APP_VERSION_IOS`
   - Update `ANDROID_RELEASE_VERSION` / `IOS_RELEASE_VERSION`

4. **Update backend** (server-side):
   - Update the latest version API response to match new versions
   - Set `force_update` flag if needed

---

## 5. Code Obfuscation

Production builds use JavaScript obfuscation for code protection.

### Configuration

**File**: `metro.config.js`

```javascript
const jsobbfuscatorPlugin = require('obfuscator-io-metro-plugin')(
  {
    compact: true,
    sourceMap: false,                    // No source maps in obfuscated build
    controlFlowFlattening: true,         // Flatten control flow
    controlFlowFlatteningThreshold: 1,
    numbersToExpressions: true,          // Convert numbers to expressions
    simplify: true,
    stringArrayShuffle: true,            // Shuffle string arrays
    splitStrings: true,                  // Split string literals
    stringArrayThreshold: 1,
  },
  {
    runInDev: false,                     // Only in production builds
    logObfuscatedFiles: true,
    sourceMapLocation: './index.android.bundle.map',
  }
);
```

### What Gets Obfuscated

- All JavaScript/TypeScript source code
- String literals (split and shuffled)
- Control flow (flattened)
- Variable and function names
- Numeric values (converted to expressions)

### Impact on Debugging

- Source maps are **disabled** in obfuscated builds
- Sentry receives obfuscated stack traces unless Sentry source maps are uploaded separately
- Debug builds (`__DEV__`) are never obfuscated

---

## 6. Pre-Deployment Checklist

### Before Every Release

- [ ] All features tested on both iOS and Android physical devices
- [ ] Environment variables in `.env.production` are correct
- [ ] API endpoints point to production
- [ ] Version codes/names are incremented
- [ ] No `console.log` statements in production code (or they're stripped)
- [ ] Code obfuscation is enabled in metro.config.js
- [ ] Firebase `google-services.json` (Android) is production version
- [ ] Firebase `GoogleService-Info.plist` (iOS) is production version
- [ ] Sentry DSN is configured correctly
- [ ] OneSignal App ID is correct for production
- [ ] All native dependencies are properly linked
- [ ] CocoaPods are up to date (`pod install`)
- [ ] Android build compiles without warnings/errors
- [ ] iOS archive builds successfully

### Android-Specific

- [ ] Release keystore is configured and accessible
- [ ] ProGuard rules are correct (if enabled)
- [ ] `google-services.json` is in `android/app/`
- [ ] Min SDK (21) compatibility verified
- [ ] Target SDK (34) compliance verified
- [ ] AAB generated (not APK) for Play Store

### iOS-Specific

- [ ] Signing certificate and provisioning profile are valid
- [ ] `GoogleService-Info.plist` is in the Xcode project
- [ ] Push notification entitlements are configured
- [ ] OneSignal Notification Service Extension is included
- [ ] Archive validates without issues
- [ ] App Transport Security exceptions are minimal

### Post-Deployment

- [ ] Verify app launches correctly from fresh install
- [ ] Verify login flow works
- [ ] Verify push notifications are received
- [ ] Monitor Sentry for new errors
- [ ] Monitor Firebase Crashlytics for crashes
- [ ] Update backend version API if needed
- [ ] Tag the release in Git

---

## Infrastructure Overview

### Backend Services

| Service                | Provider | Region            | Purpose              |
| ---------------------- | -------- | ----------------- | -------------------- |
| API Gateway + Lambda   | AWS      | me-central-1 (UAE)| REST API             |
| S3                     | AWS      | -                 | File storage         |
| WebSocket              | Custom   | -                 | Real-time chat       |

### Third-Party Services

| Service          | Purpose                    | Dashboard                      |
| ---------------- | -------------------------- | ------------------------------ |
| Sentry           | Error tracking             | sentry.io                      |
| Firebase         | Crashlytics                | console.firebase.google.com    |
| OneSignal        | Push notifications         | onesignal.com                  |
| Google Play      | Android distribution       | play.google.com/console        |
| App Store        | iOS distribution           | appstoreconnect.apple.com      |

### API Endpoints

| Environment | Base URL                                                                              |
| ----------- | ------------------------------------------------------------------------------------- |
| Development | Configured in `.env` (preprod AWS API Gateway endpoint)                                |
| Production  | Configured in `.env.production` (production AWS API Gateway endpoint)                  |
| WebSocket   | Configured in `.env` / `.env.production` (WSS endpoint)                                |
