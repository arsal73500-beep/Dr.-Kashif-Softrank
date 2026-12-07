# Android Package (APK) Build Guide for Hearing Health Guide

This directory contains the mobile configuration files and asset manifest for compiling **Hearing Health Guide** into an Android APK / App Bundle.

### Project Type
- Standalone HTML5 / JavaScript Hybrid PWA / Android WebView Application
- Zero external backend dependencies or network requirements (works 100% offline).

---

### Option 1: Quick Build with Capacitor CLI (Recommended)
1. In a terminal where Node.js is installed:
   ```bash
   npm install -g @capacitor/cli @capacitor/core @capacitor/android
   ```
2. Initialize and add Android platform:
   ```bash
   npx cap init "Hearing Health Guide" "com.hearinghealth.guide" --web-dir="../"
   npx cap add android
   ```
3. Open in Android Studio and build APK:
   ```bash
   npx cap open android
   # In Android Studio: Build > Build Bundle(s) / APK(s) > Build APK(s)
   ```

---

### Option 2: Apache Cordova / PhoneGap
1. Create a Cordova app:
   ```bash
   cordova create hearing-health com.hearinghealth.guide "Hearing Health Guide"
   ```
2. Copy the files (`popup.html`, `css/`, `js/`, `icons/`, `data/`) into `hearing-health/www/` (renaming `popup.html` to `index.html`).
3. Build the Android APK:
   ```bash
   cordova platform add android
   cordova build android --release
   ```

---

### Option 3: Android Studio Native WebView Template
1. Create a "Empty Views Activity" project in Android Studio.
2. In `app/src/main/assets/`, paste `popup.html` (renamed to `index.html`), `css/`, `js/`, `icons/`, and `data/`.
3. In `MainActivity.java` or `MainActivity.kt`:
   ```kotlin
   val webView = findViewById<WebView>(R.id.webView)
   webView.settings.javaScriptEnabled = true
   webView.settings.allowFileAccess = true
   webView.loadUrl("file:///android_asset/index.html")
   ```
4. Click **Build > Generate Signed Bundle / APK**.
