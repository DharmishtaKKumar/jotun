# Application Flows - The Jotun Way

## Table of Contents

1. [App Initialization Flow](#1-app-initialization-flow)
2. [Authentication Flow](#2-authentication-flow)
3. [Registration Flow](#3-registration-flow)
4. [Password Recovery Flow](#4-password-recovery-flow)
5. [Home Screen Flow](#5-home-screen-flow)
6. [Invoice Scanning Flow](#6-invoice-scanning-flow)
7. [Training & Learning Flow](#7-training--learning-flow)
8. [Quiz Flow](#8-quiz-flow)
9. [Chat Flow](#9-chat-flow)
10. [Points & Rewards Flow](#10-points--rewards-flow)
11. [Product Catalog Flow](#11-product-catalog-flow)
12. [Push Notification Flow](#12-push-notification-flow)
13. [Language Switching Flow](#13-language-switching-flow)
14. [App Update Flow](#14-app-update-flow)
15. [File Upload Flow](#15-file-upload-flow)
16. [Dealer/Color Finder Flow](#16-dealercolor-finder-flow)
17. [Profile Management Flow](#17-profile-management-flow)

---

## 1. App Initialization Flow

This is what happens when the user launches the app.

```
App Launch
    |
    v
[1] Show Splash Screen (react-native-splash-screen)
    |
    v
[2] Initialize Services (in parallel)
    +-- Sentry.init() - Error tracking
    +-- Firebase Crashlytics - Enable crash collection
    +-- OneSignal.initialize() - Push notifications
    |
    v
[3] Load Persisted State
    +-- Read @ACCESS_TOKEN from Encrypted Storage
    +-- Read @SELECTED_LANGUAGE from Encrypted Storage
    +-- Set i18n locale and RTL direction
    |
    v
[4] Determine Navigation State
    |
    +-- Token exists?
    |   +-- YES --> Fetch profile via API
    |   |           |
    |   |           +-- API Success
    |   |           |   +-- approval_status == "APPROVED"?
    |   |           |   |   +-- YES --> Check app version
    |   |           |   |   |           |
    |   |           |   |   |           +-- Up to date --> Navigate to Main App
    |   |           |   |   |           +-- Outdated --> Navigate to Update Screen
    |   |           |   |   |
    |   |           |   |   +-- NO --> Navigate to Account Verification
    |   |           |   |
    |   |           +-- API Failure (401)
    |   |               +-- Clear token --> Navigate to Login
    |   |
    |   +-- NO --> Navigate to Login
    |
    v
[5] Hide Splash Screen
    |
    v
[6] App Ready - User interacts
```

### Key Points:
- All service initializations happen in parallel for faster boot
- Token validation happens via API call, not local JWT decode
- Version check compares local `APP_VERSION` against server's `general/latest-version`
- Splash screen is only hidden after navigation state is determined

---

## 2. Authentication Flow

### Login Flow

```
Login Screen
    |
    v
User enters Email/Phone + Password
    |
    v
[Validate inputs locally]
    |
    +-- Invalid --> Show validation errors
    |
    +-- Valid --> POST /auth/login
        |
        +-- Success (200)
        |   |
        |   v
        |   Receive { token, user_data }
        |   |
        |   v
        |   Store token in Encrypted Storage (@ACCESS_TOKEN)
        |   |
        |   v
        |   Dispatch SIGN_IN action (Redux)
        |   Dispatch PROFILE action (Redux)
        |   |
        |   v
        |   Check approval_status
        |   |
        |   +-- "APPROVED" --> Navigate to Main App (Home)
        |   +-- Other --> Navigate to Account Verification
        |
        +-- Error (401) --> Show "Invalid credentials"
        +-- Error (422) --> Show validation messages
        +-- Error (500) --> Show server error
        +-- Network Error --> Navigate to Connectivity Error
```

### Social Login (Google)

```
Login Screen
    |
    v
User taps "Sign in with Google"
    |
    v
GoogleSignin.signIn() --> Google OAuth popup
    |
    +-- Success --> Receive Google user info
    |   |
    |   v
    |   POST /auth/social-login { google_token, email, name }
    |   |
    |   +-- Existing account --> Return token --> Main App
    |   +-- New account --> Navigate to CompleteProfile
    |
    +-- Cancelled/Error --> Show error toast
```

---

## 3. Registration Flow

```
Login Screen --> Tap "Sign Up"
    |
    v
SignUp Screen
    |
    v
User enters: Name, Email, Phone, Country, Password
    |
    v
[Validate inputs]
    |
    +-- Invalid --> Show field-level errors
    |
    +-- Valid --> POST /auth/register
        |
        +-- Success --> Navigate to VerifyOtp
        |   |
        |   v
        |   User enters OTP received via SMS/Email
        |   |
        |   v
        |   POST /auth/verify-otp { otp, phone/email }
        |   |
        |   +-- Success --> Navigate to CompleteProfile
        |   |   |
        |   |   v
        |   |   User fills additional profile fields
        |   |   (DOB, city, specialization, etc.)
        |   |   |
        |   |   v
        |   |   POST /auth/complete-profile
        |   |   |
        |   |   +-- Success --> Account created (pending approval)
        |   |   |               Navigate to Account Verification
        |   |   |
        |   |   +-- Error --> Show error
        |   |
        |   +-- Wrong OTP --> Show error, allow retry
        |   +-- OTP Expired --> Resend OTP option
        |
        +-- Error (422) --> "Email/phone already exists"
```

---

## 4. Password Recovery Flow

```
Login Screen --> Tap "Forgot Password?"
    |
    v
ForgotPassword Screen
    |
    v
User enters registered email/phone
    |
    v
POST /auth/forgot-password { email_or_phone }
    |
    +-- Success --> Navigate to VerifyOtp
    |   |
    |   v
    |   User enters OTP
    |   |
    |   v
    |   POST /auth/verify-reset-otp
    |   |
    |   +-- Success --> Navigate to SetPassword
    |   |   |
    |   |   v
    |   |   User enters new password + confirm password
    |   |   |
    |   |   v
    |   |   POST /auth/reset-password
    |   |   |
    |   |   +-- Success --> Navigate to Login (with success message)
    |   |   +-- Error --> Show error
    |   |
    |   +-- Wrong OTP --> Show error
    |
    +-- Error --> "Account not found"
```

---

## 5. Home Screen Flow

```
Home Screen (Tab 1)
    |
    v
[On Mount]
    +-- Fetch dashboard data (API)
    +-- Fetch unread chat count
    +-- Fetch flash quiz status
    +-- Check for pending notifications
    |
    v
Display Dashboard
    +-- Welcome banner with user name
    +-- Points summary card
    +-- Quick action buttons:
    |   +-- Scan Invoice (if country allows)
    |   +-- View Courses
    |   +-- Product Catalog
    |   +-- News
    |
    +-- Recent activity / notifications
    |
    v
User Interactions:
    +-- Tap "Scan" --> Navigate to ScanInvoice
    +-- Tap "Courses" --> Navigate to Learn Tab
    +-- Tap "Points" --> Navigate to MyPoints
    +-- Tap "News" --> Navigate to NewsListing
    +-- Tap "Notifications" bell --> Navigate to Notification
    +-- Pull to refresh --> Reload dashboard data
```

---

## 6. Invoice Scanning Flow

This is a country-specific feature (hidden when `country_id` is in `[2, 3]` — see `_isOcrEnabled` in `App/Helper/converter.js`).

```
Scan Tab / Home "Scan" Button
    |
    v
ScanInvoice Screen
    |
    v
[Request Camera Permission]
    |
    +-- Denied --> Show permission required message
    |
    +-- Granted --> Open Camera (react-native-vision-camera)
        |
        v
    User captures invoice photo
        |
        v
    [Option 1: Camera Capture]      [Option 2: Gallery Upload]
    +-- Take photo                   +-- Pick from gallery
    |                                |   (react-native-image-picker)
    v                                v
    Preview captured image
        |
        v
    User confirms or retakes
        |
        v
    [Upload to AWS S3]
        +-- awsService(params, file, presigned_url)
        |
        v
    [Submit for OCR Processing]
        +-- POST /invoice/scan { image_url }
        |
        +-- OCR Success
        |   |
        |   v
        |   Display extracted data:
        |   +-- Invoice number
        |   +-- Date
        |   +-- Amount
        |   +-- Product details
        |   |
        |   v
        |   User reviews & confirms/edits data
        |   |
        |   v
        |   Navigate to InvoiceSalesQuantity
        |   |
        |   v
        |   User enters sales quantities
        |   |
        |   v
        |   POST /invoice/submit
        |   |
        |   +-- Success --> Points awarded, show success
        |   +-- Error --> Show error
        |
        +-- OCR Failed
            |
            v
            Navigate to OcrScanFailed
            +-- Show failure message
            +-- Option to retry or upload manually
```

### ScanUploadInvoice Flow

```
ScanUploadInvoice Screen
    |
    v
User selects file via Document Picker
    (PDF, JPG, PNG supported)
    |
    v
Upload to AWS S3
    |
    v
Submit for processing --> Same flow as OCR above
```

---

## 7. Training & Learning Flow

```
Learn Tab
    |
    v
[On Mount] Fetch course catalog
    |
    v
Display Course Categories
    +-- All Courses
    +-- In Progress
    +-- Completed
    +-- Favorites
    |
    v
User taps a course --> Navigate to CourseDetails
    |
    v
CourseDetails Screen
    +-- Course title, description, duration
    +-- Module list with progress indicators
    +-- Start/Resume button
    |
    v
User starts module
    |
    +-- Video Module --> Navigate to FlashVideo
    |   |
    |   v
    |   Video Player (react-native-video)
    |   +-- Track watch progress
    |   +-- Mark as completed when finished
    |   +-- Auto-advance to next module
    |
    +-- Quiz Module --> Navigate to Quiz
    |   (See Quiz Flow below)
    |
    v
All modules completed?
    +-- YES --> Course marked as completed
    |           Points awarded
    |           Certificate generated (if applicable)
    |
    +-- NO --> Progress saved, resume later
```

---

## 8. Quiz Flow

```
Quiz Screen (from CourseDetails)
    |
    v
[Fetch quiz questions from API]
    |
    v
Display Question (one at a time)
    +-- Question text
    +-- Answer options (multiple choice)
    +-- Timer (if timed quiz)
    |
    v
User selects answer
    |
    v
Next Question --> Repeat until all answered
    |
    v
Submit Quiz
    +-- POST /quiz/submit { answers[] }
    |
    v
Navigate to QuizSummary
    +-- Total score / percentage
    +-- Correct vs incorrect breakdown
    +-- Points earned
    +-- Pass/Fail status
    +-- Option to review answers
    +-- Option to retake (if failed)
    |
    v
Navigate back to CourseDetails
```

### Flash Quiz Flow

```
[Flash Quiz Notification / Home Banner]
    |
    v
User taps "Take Quiz"
    |
    v
Quiz Screen (limited time)
    +-- Countdown timer
    +-- Questions appear one by one
    |
    v
Time up OR all answered
    |
    v
Auto-submit --> QuizSummary
    +-- Bonus points for flash quizzes
```

---

## 9. Chat Flow

```
User navigates to Chat (from drawer or notification)
    |
    v
Chat Screen (react-native-gifted-chat - modified)
    |
    v
[On Mount]
    +-- Fetch chat history: GET /chat/history
    +-- Establish WebSocket connection
    |   const SOCKET = new WebSocket(Config.WEB_SOCKET_URL)
    |
    +-- Authenticate WebSocket:
    |   SOCKET.send({ type: 'token', data: USER_TOKEN, recipient_id: admin_id })
    |
    v
Display message history (chronological)
    |
    v
Real-time messaging:
    |
    +-- [Send Message]
    |   User types text --> SOCKET.send({ type: 'message', data: text })
    |   Message appears in chat immediately (optimistic update)
    |
    +-- [Send Attachment]
    |   User taps attachment icon
    |   +-- Pick image (Image Picker)
    |   +-- Pick document (Document Picker)
    |   |
    |   v
    |   Upload file to AWS S3
    |   |
    |   v
    |   SOCKET.send({ type: 'attachment', data: { url, type, name } })
    |
    +-- [Receive Message]
    |   SOCKET.onmessage --> Parse message --> Add to chat UI
    |   Update unread count in Redux
    |
    v
[On Screen Blur/Background]
    +-- Close WebSocket connection
    +-- Update unread count via API

Message Types Supported:
    +-- Text messages
    +-- Images (with preview modal - MessageImagePreview)
    +-- Videos (with video player modal - MessageVideoPlayer)
    +-- Documents/Files
```

---

## 10. Points & Rewards Flow

### Earning Points

```
User earns points through:
    +-- Completing courses --> Auto-awarded
    +-- Passing quizzes --> Auto-awarded
    +-- Scanning invoices --> Auto-awarded after verification
    +-- Flash quizzes --> Bonus points
    |
    v
Points balance updated in profile
    |
    v
MyPoints Screen
    +-- Current balance
    +-- Points history (earned/redeemed)
    +-- Filter by date range
```

### Redeeming Rewards

```
Profile Tab --> "Rewards" / "Coupons"
    |
    v
RewardRedeemList Screen
    +-- Available rewards catalog
    +-- Points required per reward
    +-- Categories filter
    |
    v
User taps a reward --> RedeemRewardDetail
    +-- Reward description
    +-- Points cost
    +-- Availability
    |
    v
User taps "Redeem"
    |
    v
RedeemPointModal appears
    +-- Confirm redemption
    +-- Show points deduction
    |
    v
POST /reward/redeem { reward_id }
    |
    +-- Success --> RedeemStatusModal (Success)
    |               Points deducted from balance
    |               Coupon/reward code generated
    |
    +-- Insufficient points --> Show "Not enough points"
    +-- Error --> RedeemStatusModal (Error)
```

### Coupons Flow

```
Profile Tab --> "Coupons"
    |
    v
CouponsRedemptionsListing / CouponsNormalRedemptionsListing
    +-- Active coupons
    +-- Used coupons
    +-- Expired coupons
    |
    v
Tap coupon --> View details
    +-- Coupon code
    +-- Validity period
    +-- Terms & conditions
    +-- Copy code to clipboard
```

---

## 11. Product Catalog Flow

```
Home / Drawer --> "Product Catalog"
    |
    v
ProductCatalogueListing Screen
    +-- Fetch products from API
    +-- Display grid/list of products
    +-- Search bar
    +-- Category filters (CatalogFilterModal)
    |
    v
User searches or browses
    |
    v
User taps product --> ProductCatalogueDetails
    +-- Product images (swiper gallery)
    +-- Product name, code
    +-- Description (HTML rendered)
    +-- Technical specifications
    +-- Color options
    +-- Add to favorites (heart icon)
    |
    v
User interactions:
    +-- Tap favorite --> POST /favourite/resource { resource_id, type }
    +-- Tap "Find Dealer" --> Navigate to FindDealer
    +-- Tap "Find Color" --> Navigate to FindColor
```

---

## 12. Push Notification Flow

```
[App Initialize]
    |
    v
OneSignal.initialize(ONESIGNAL_APPID)
    |
    v
Request notification permission
    |
    +-- Granted --> Register device with OneSignal
    |
    +-- Denied --> App works without push notifications
    |
    v
[Notification Received]
    |
    +-- App in foreground:
    |   +-- Show in-app notification banner (Toast)
    |   +-- Update notification badge count
    |
    +-- App in background:
    |   +-- System notification tray
    |   +-- Badge count updated
    |
    v
[User taps notification]
    |
    v
Parse notification payload
    |
    +-- type: "chat" --> Navigate to Chat
    +-- type: "course" --> Navigate to CourseDetails
    +-- type: "quiz" --> Navigate to Quiz
    +-- type: "news" --> Navigate to NewsDetail
    +-- type: "general" --> Navigate to NotificationDetail
    +-- default --> Navigate to Notification list
```

### Notification List

```
Notification Screen (from bell icon)
    |
    v
Fetch notifications: GET /notifications
    |
    v
Display chronological list
    +-- Read/unread indicators
    +-- Notification type icons
    +-- Timestamp
    |
    v
Tap notification --> NotificationDetail
    +-- Full notification content
    +-- Deep-link action button (if applicable)
    +-- Mark as read (automatic)
```

---

## 13. Language Switching Flow

```
Profile Tab --> Settings --> App Language
    |
    v
AppLanguage Screen
    +-- English (selected indicator)
    +-- Arabic (selected indicator)
    |
    v
User selects different language
    |
    v
ChooseLanguageModal appears
    +-- "Changing language requires app restart"
    +-- Confirm / Cancel
    |
    +-- Cancel --> No change
    |
    +-- Confirm:
        |
        v
        [1] Save language to Encrypted Storage (@SELECTED_LANGUAGE)
        [2] Dispatch LANGUAGE_SELECTION action (Redux)
        [3] Dispatch SELECTED_LANG_ID action (Redux)
        [4] Update I18nManager RTL setting
        |
        v
        [5] RNRestart.restart() - Full app restart
        |
        v
        App restarts with new language
        +-- All UI text in selected language
        +-- Layout direction (LTR/RTL) applied
        +-- API requests include updated language-id header
```

**Why restart is required:**
- React Native's `I18nManager` RTL changes only take effect after a full restart
- All component layouts need to re-render with correct direction

---

## 14. App Update Flow

```
[App Launch / Resume]
    |
    v
GET /general/latest-version
    |
    v
Compare response with local version:
    +-- Android: Config.APP_VERSION_ANDROID vs server version
    +-- iOS: Config.APP_VERSION_IOS vs server version
    |
    +-- Up to date --> Continue to app
    |
    +-- Update available
        |
        v
        Check if force_update flag is set
        |
        +-- force_update: true
        |   |
        |   v
        |   Navigate to Update Screen (blocking)
        |   +-- "A new version is available"
        |   +-- "Update Now" button
        |   +-- Links to App Store / Play Store
        |   +-- Cannot dismiss or skip
        |
        +-- force_update: false
            |
            v
            Show update prompt (dismissible)
            +-- "Update available"
            +-- "Update Now" / "Later"
```

---

## 15. File Upload Flow

```
[Trigger: Invoice scan, Chat attachment, Profile photo]
    |
    v
Select file source:
    +-- Camera (react-native-vision-camera / image-picker)
    +-- Gallery (react-native-image-picker)
    +-- Documents (react-native-document-picker)
    |
    v
[Check permissions]
    +-- Camera permission (if camera)
    +-- Storage permission (if gallery/documents, Android < 29)
    |
    v
File selected
    |
    v
[Get presigned URL from API]
    POST /upload/presigned-url { file_type, file_name }
    |
    v
[Upload to AWS S3]
    awsService(params, file, presigned_url)
    +-- Multipart form-data
    +-- 60-second timeout
    +-- Progress tracking (if applicable)
    |
    +-- Success --> Return S3 URL
    |   |
    |   v
    |   Use URL in subsequent API call:
    |   +-- Invoice: POST /invoice/submit { image_url }
    |   +-- Chat: WebSocket send { attachment_url }
    |   +-- Profile: POST /profile/update { avatar_url }
    |
    +-- Failure --> Show upload error
        +-- Timeout --> "Upload timed out, please try again"
        +-- Network --> "No internet connection"
```

---

## 16. Dealer/Color Finder Flow

### Find Dealer

```
ProductCatalogueDetails --> "Find Dealer"
    |
    v
FindDealer Screen
    +-- Map view (if location permissions granted)
    +-- List view of nearby dealers
    +-- Search by city/area
    |
    v
Display dealer results:
    +-- Dealer name
    +-- Address
    +-- Distance
    +-- Contact info
    |
    v
User taps dealer:
    +-- View on map
    +-- Get directions
    +-- Call dealer
```

### Find Color

```
ProductCatalogueDetails --> "Find Color"
    |
    v
FindColor Screen
    +-- Color palette browser
    +-- Search by color name/code
    +-- Color families filter
    |
    v
User selects color:
    +-- Color preview (large swatch)
    +-- Color name and code
    +-- Available products in this color
    +-- Find dealer for this color
```

---

## 17. Profile Management Flow

```
Profile Tab
    |
    v
Profile Screen
    +-- User avatar (tap to change photo)
    +-- Name, email, phone
    +-- Country, city
    +-- Points balance
    +-- Quick links:
        +-- Sales Performance
        +-- Favorites
        +-- Coupons & Redemptions
        +-- Settings
        +-- Reset Password
    |
    v
[Edit Profile]
    +-- Tap field to edit
    +-- POST /profile/update
    +-- Refresh profile data in Redux

[Edit DOB]
    +-- Navigate to EditDOB
    +-- CalendarPicker for date selection
    +-- POST /profile/update { dob }

[Reset Password]
    +-- Navigate to ResetPassword
    +-- Enter current password
    +-- Enter new password + confirm
    +-- POST /auth/change-password

[Sales Performance]
    +-- Navigate to SalesPerformance
    +-- Charts and graphs (circular progress)
    +-- Monthly/quarterly breakdown
    +-- Target vs actual metrics

[Favorites]
    +-- Navigate to Favourites
    +-- List of favorited courses/products
    +-- Toggle favorite on/off
```

---

## Error Handling Flows

### Network Error Flow

```
Any API call fails with network error
    |
    v
Check NetInfo connection status
    |
    +-- No internet --> Navigate to ConnectivityError screen
    |   +-- "No internet connection"
    |   +-- "Retry" button
    |   +-- On retry: check connection --> if restored, go back
    |
    +-- Internet available but API fails
        +-- Show toast with error message
        +-- Log to Sentry
```

### Session Expiry Flow

```
Any API call returns 401
    |
    v
Service layer catches 401
    |
    v
AuthContext.signOut() triggered
    |
    v
Clear @ACCESS_TOKEN from Encrypted Storage
Clear Redux state
    |
    v
Navigate to Login Screen
    +-- Show "Session expired, please login again"
```

### Crash Recovery Flow

```
App crashes
    |
    v
[Firebase Crashlytics captures crash data]
[Sentry captures error with stack trace]
    |
    v
User reopens app
    |
    v
Normal initialization flow
    +-- If token still valid, restore session
    +-- If token cleared, redirect to login
```
