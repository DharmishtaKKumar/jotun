# The Jotun Way - Project Documentation

## Documentation Index

| Document | Description |
| -------- | ----------- |
| [Architecture](Architecture.md) | Tech stack, project structure, application layers, state management, navigation, networking, authentication, localization, theme, and third-party integrations |
| [Flows](Flows.md) | Detailed flow diagrams for all major user journeys: app initialization, auth, registration, invoice scanning, training, chat, rewards, notifications, language switching, and more |
| [Deployment](Deployment.md) | Environment configuration, Android/iOS build & deployment, version management, code obfuscation, and pre-deployment checklist |
| [Logging & Error Tracking](LoggingAndErrorTracking.md) | Sentry integration, Firebase Crashlytics, console logging, API error handling, network monitoring, and debugging guide |
| [React Native Major Items](ReactNativeMajorItems.md) | Deep-dive into all React Native-specific topics: navigation, Redux, networking, secure storage, push notifications, camera, video, chat, i18n, permissions, obfuscation, performance, and common patterns |

## Quick Reference

- **App Name**: The Jotun Way
- **Package**: `com.thejotunway`
- **Framework**: Bare React Native 0.73.2
- **Language**: TypeScript 5.0.4 + JavaScript
- **State Management**: Redux + Redux-Saga
- **Navigation**: React Navigation v6 (Stack + Tabs + Drawer)
- **API**: Axios → AWS API Gateway (me-central-1)
- **Error Tracking**: Sentry + Firebase Crashlytics
- **Push Notifications**: OneSignal
- **Languages**: English & Arabic (RTL)
- **Author**: EvoQins
