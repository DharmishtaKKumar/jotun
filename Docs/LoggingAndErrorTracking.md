# Logging & Error Tracking Documentation - The Jotun Way

## Table of Contents

1. [Overview](#1-overview)
2. [Sentry Integration](#2-sentry-integration)
3. [Firebase Crashlytics](#3-firebase-crashlytics)
4. [Console Logging](#4-console-logging)
5. [API Error Handling](#5-api-error-handling)
6. [Network Error Monitoring](#6-network-error-monitoring)
7. [Error Boundaries](#7-error-boundaries)
8. [Debugging Guide](#8-debugging-guide)

---

## 1. Overview

The app uses a **dual error tracking** strategy:

| Tool                   | Purpose                           | Captures                              |
| ---------------------- | --------------------------------- | ------------------------------------- |
| **Sentry**             | JavaScript error tracking         | JS exceptions, performance, breadcrumbs |
| **Firebase Crashlytics** | Native crash reporting          | Native crashes, ANRs, non-fatals      |
| **Console logging**    | Development debugging             | Debug info (dev only)                 |

### Why Two Systems?

- **Sentry** excels at JavaScript-level error tracking with rich context (breadcrumbs, user info, source maps, performance tracing)
- **Firebase Crashlytics** excels at native-level crash reporting (Objective-C/Swift crashes on iOS, Java/Kotlin crashes on Android)
- Together, they provide **complete coverage** of both JavaScript and native layer errors

---

## 2. Sentry Integration

### Configuration

**Package**: `@sentry/react-native` v5.31.0

**Initialization** (in `App/Navigator/router.js`):

```javascript
import * as Sentry from '@sentry/react-native';

Sentry.init({
    dsn: '<SENTRY_DSN>',  // Configured in source code - do not commit to docs
    debug: __DEV__,                    // Debug logging only in dev
    tracesSampleRate: 1.0,             // 100% performance tracing
    beforeSend: (event) => {
        if (__DEV__) {
            return null;               // Don't send events in dev mode
        }
        return event;
    }
});
```

### Sentry Project Details

| Property    | Value                                    |
| ----------- | ---------------------------------------- |
| Organization | Configured in Sentry dashboard          |
| Project     | Configured in Sentry dashboard           |
| Region      | EU (de.sentry.io)                        |
| DSN         | Configured in source code (not exposed)  |
| Sample Rate | 100% (1.0) for traces                   |

### What Sentry Captures

1. **Unhandled JavaScript Exceptions**
   - Runtime errors (undefined is not a function, null reference, etc.)
   - Promise rejections
   - Component render errors

2. **Performance Monitoring**
   - App start time
   - Screen load time
   - API request durations
   - Custom transactions

3. **Breadcrumbs** (automatic)
   - User interactions (taps, navigation)
   - Console logs
   - Network requests
   - Redux actions (if configured)

4. **Context**
   - Device info (model, OS, screen size)
   - App version and build number
   - User ID and email (if set)
   - Custom tags and extra data

### Metro Integration

**File**: `metro.config.js`

```javascript
const { withSentryConfig } = require('@sentry/react-native/metro');

// Wraps Metro config for Sentry source map support
module.exports = withSentryConfig(config);
```

This enables:
- Automatic source map generation during builds
- Source map upload to Sentry for readable stack traces
- Symbolication of minified/obfuscated code

### Sentry in Android Build

**File**: `android/app/build.gradle`

```groovy
plugins {
    id "io.sentry.android.gradle"
}
```

The Sentry Gradle plugin automatically:
- Uploads Android source maps and ProGuard mappings
- Adds release and dist information to events
- Enables native crash symbolication

### Filtering Events

```javascript
beforeSend: (event) => {
    if (__DEV__) {
        return null;  // Drop all events in development
    }
    return event;
}
```

- **Development**: All Sentry events are suppressed (debug mode only logs)
- **Production**: All events are sent to Sentry

### Using Sentry in Code

```javascript
import * as Sentry from '@sentry/react-native';

// Capture an exception manually
try {
    riskyOperation();
} catch (error) {
    Sentry.captureException(error);
}

// Capture a message
Sentry.captureMessage('Something noteworthy happened');

// Set user context
Sentry.setUser({
    id: userId,
    email: userEmail,
    username: userName
});

// Add breadcrumb
Sentry.addBreadcrumb({
    category: 'navigation',
    message: 'User navigated to Profile',
    level: 'info'
});
```

---

## 3. Firebase Crashlytics

### Configuration

**Package**: `@react-native-firebase/crashlytics` v20.4.0

**Initialization**:

```javascript
import crashlytics from '@react-native-firebase/crashlytics';

_initializeFirebaseCrashlytics = async () => {
    let is_enabled = crashlytics().isCrashlyticsCollectionEnabled;
    if (is_enabled == false) {
        await crashlytics().setCrashlyticsCollectionEnabled(true);
    }
}
```

### Firebase Project

| Property      | Value              |
| ------------- | ------------------ |
| Project       | Configured in Firebase Console |
| Config (Android) | `google-services.json` in `android/app/` |
| Config (iOS)  | `GoogleService-Info.plist` in `ios/jotun/` |

### What Crashlytics Captures

1. **Native Crashes**
   - iOS: Objective-C/Swift unhandled exceptions, signal crashes (SIGSEGV, SIGABRT)
   - Android: Java/Kotlin unhandled exceptions, native (C/C++) crashes

2. **ANR (Application Not Responding)**
   - Android: Detects when main thread is blocked > 5 seconds
   - Captures thread stack traces

3. **Non-Fatal Errors**
   - Manually logged errors using `crashlytics().recordError()`

4. **Custom Logs**
   - Debug breadcrumbs using `crashlytics().log()`

### Native Plugin Setup

**Android** (`android/app/build.gradle`):
```groovy
plugins {
    id "com.google.firebase.crashlytics"
}
```

**iOS** (`ios/Podfile`):
```ruby
pod 'FirebaseCrashlytics', :modular_headers => true
```

### Using Crashlytics in Code

```javascript
import crashlytics from '@react-native-firebase/crashlytics';

// Log a message (breadcrumb)
crashlytics().log('User signed in');

// Record a non-fatal error
crashlytics().recordError(new Error('Something went wrong'));

// Set user identifier
crashlytics().setUserId(userId);

// Set custom key-value pairs
crashlytics().setAttribute('screen', 'Home');
crashlytics().setAttributes({
    country: 'UAE',
    language: 'en'
});

// Force a test crash (development only!)
crashlytics().crash();
```

### Crashlytics Dashboard

Access at: **Firebase Console > Your Project > Crashlytics**

Dashboard shows:
- Crash-free users percentage
- Top crash issues ranked by impact
- Crash trends over time
- Affected versions and devices
- Stack traces with symbolication
- Breadcrumb logs leading to crash

---

## 4. Console Logging

### Development Logging

The app uses `console.log` throughout the codebase for development debugging.

```javascript
// Common patterns in the codebase:
console.log('API Response:', response.data);
console.log('User Data:', userData);
console.log('Navigation params:', params);
```

### Production Considerations

- Console logs remain in production builds (no stripping configured)
- Sentry automatically captures console logs as breadcrumbs
- For sensitive data, avoid logging tokens, passwords, or PII

### Recommended Logging Levels

| Level            | Use Case                          | Example                          |
| ---------------- | --------------------------------- | -------------------------------- |
| `console.log`    | General info                      | API responses, state changes     |
| `console.warn`   | Potential issues                  | Deprecated usage, fallbacks      |
| `console.error`  | Errors (caught)                   | API failures, validation errors  |

---

## 5. API Error Handling

### Centralized Error Handling

**File**: `App/Service/service.js`

The service layer implements centralized error handling for all API calls:

```javascript
Service(isGet, api, params, auth_token, isV2) {
    try {
        const response = await axios({...});
        return response;
    } catch (error) {
        const status = error.response?.status;

        switch (status) {
            case 400:
                // Bad request - return error for UI handling
                return error.response;

            case 401:
                // Unauthorized - session expired
                // Trigger sign out via AuthContext
                // Navigate to Login
                return error.response;

            case 422:
                // Validation error - return field-level errors
                return error.response;

            case 500:
                // Server error
                return error.response;

            case 504:
                // Gateway timeout
                return error.response;

            default:
                // Unknown error
                throw error;
        }
    }
}
```

### Error Response Structure

```javascript
// Typical API error response
{
    status: 422,
    data: {
        message: "Validation failed",
        errors: {
            email: ["The email field is required"],
            password: ["Password must be at least 8 characters"]
        }
    }
}
```

### Per-Screen Error Handling

Each screen/container handles API errors individually:

```javascript
// Typical pattern in a container
const fetchData = async () => {
    try {
        setLoading(true);
        const response = await Service(true, 'endpoint', {}, token);

        if (response?.status === 200) {
            setData(response.data);
        } else {
            // Handle error response
            Toast.show({
                type: 'error',
                text1: response?.data?.message || 'Something went wrong'
            });
        }
    } catch (error) {
        // Network error or unexpected failure
        Toast.show({ type: 'error', text1: 'Network error' });
    } finally {
        setLoading(false);
    }
};
```

### 401 Unauthorized Flow

```
API returns 401
    |
    v
Service layer catches it
    |
    v
AuthContext.signOut() is called
    |
    v
Clear @ACCESS_TOKEN from Encrypted Storage
Clear Redux state (USER_DATA, USER_TOKEN)
    |
    v
Navigation resets to LoginStack
    |
    v
User sees Login screen
```

---

## 6. Network Error Monitoring

### Connectivity Detection

**Package**: `@react-native-community/netinfo` v11.3.1

```javascript
import NetInfo from '@react-native-community/netinfo';

// Check current connection
const state = await NetInfo.fetch();
// state.isConnected: boolean
// state.type: 'wifi' | 'cellular' | 'none' | ...

// Subscribe to changes
const unsubscribe = NetInfo.addEventListener(state => {
    if (!state.isConnected) {
        // Navigate to ConnectivityError screen
    }
});
```

### Connectivity Error Screen

When network is unavailable, the app navigates to `ConnectivityError` screen:
- Displays "No internet connection" message
- Shows a "Retry" button
- On retry: checks NetInfo → if connected, navigates back

### API Timeout Handling

```javascript
// Axios default timeout (from service.js)
axios.defaults.timeout = 30000; // 30 seconds

// AWS S3 upload timeout
aws_timeout = 60000; // 60 seconds
```

---

## 7. Error Boundaries

### React Error Boundaries

The app wraps the root component with Sentry's error boundary:

```javascript
// Sentry automatically wraps the app to catch React rendering errors
export default Sentry.wrap(App);
```

This catches:
- Render errors in any component tree
- Errors in lifecycle methods
- Errors in constructors

When a render error occurs:
1. Sentry captures the error with component stack
2. Sentry sends it to the dashboard
3. The app may show a fallback UI or crash gracefully

---

## 8. Debugging Guide

### Development Tools

| Tool                 | Purpose                          | How to Access                     |
| -------------------- | -------------------------------- | --------------------------------- |
| React Native Debugger | JS debugging                    | Shake device → "Debug"           |
| Flipper              | Network, layout, logs            | Desktop app                       |
| Metro Terminal       | Build logs, errors               | Terminal running Metro            |
| Xcode Console        | iOS native logs                  | Xcode → Debug area               |
| Android Studio Logcat | Android native logs             | Android Studio → Logcat           |
| React DevTools       | Component tree inspection        | `npx react-devtools`             |

### Debugging API Calls

```javascript
// Enable Axios request/response logging in dev
if (__DEV__) {
    axios.interceptors.request.use(request => {
        console.log('API Request:', request.url, request.data);
        return request;
    });

    axios.interceptors.response.use(
        response => {
            console.log('API Response:', response.status, response.data);
            return response;
        },
        error => {
            console.error('API Error:', error.response?.status, error.response?.data);
            return Promise.reject(error);
        }
    );
}
```

### Debugging Redux State

```javascript
// In development, log Redux actions
const loggerMiddleware = store => next => action => {
    console.log('Redux Action:', action.type, action.payload);
    const result = next(action);
    console.log('New State:', store.getState());
    return result;
};
```

### Debugging Sentry Events

Set `debug: true` in Sentry initialization (enabled by default in `__DEV__`):
```javascript
Sentry.init({
    dsn: '...',
    debug: __DEV__,  // Logs Sentry events to console in dev
});
```

### Debugging Crashlytics

Test crash reporting in development:
```javascript
// Force a test crash (only in dev!)
import crashlytics from '@react-native-firebase/crashlytics';
crashlytics().crash();  // Simulates a fatal crash
```

### Common Error Patterns

| Error                              | Cause                                     | Solution                                |
| ---------------------------------- | ----------------------------------------- | --------------------------------------- |
| `Network Error`                    | No internet or API unreachable            | Check NetInfo, verify API URL           |
| `401 Unauthorized`                 | Token expired or invalid                  | Re-authenticate, check token storage    |
| `422 Validation Error`             | Invalid request data                      | Check request payload against API docs  |
| `500 Internal Server Error`        | Backend issue                             | Check server logs, report to backend    |
| `504 Gateway Timeout`              | API Gateway timeout (>29s)                | Optimize API or increase timeout        |
| `SIGSEGV` (native crash)          | Memory corruption or null pointer         | Check Crashlytics for native stack trace|
| `RCTFatalException`               | React Native bridge error                 | Check Metro logs, verify native modules |
| `WebSocket connection failed`      | Chat server unreachable                   | Check WEB_SOCKET_URL, server status     |

### Monitoring Dashboards

| Dashboard              | URL / Access                                | What to Monitor                     |
| ---------------------- | ------------------------------------------- | ----------------------------------- |
| Sentry                 | sentry.io → Your org → Your project        | JS errors, performance, trends      |
| Firebase Crashlytics   | console.firebase.google.com → Your project  | Native crashes, crash-free rate      |
| OneSignal              | onesignal.com                                | Push delivery, open rates           |

### Log Retention

| System              | Retention Period        | Notes                                |
| ------------------- | ----------------------- | ------------------------------------ |
| Sentry              | 90 days (default plan)  | Configurable per plan                |
| Firebase Crashlytics | 90 days               | Crash data and logs                  |
| OneSignal            | 30 days                | Notification delivery logs           |
