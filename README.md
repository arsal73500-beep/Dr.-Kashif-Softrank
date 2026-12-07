# Hearing Health Guide — Browser Extension & Mobile Web App

An educational browser extension and standalone web application that helps users explore ear anatomy, understand common auditory symptoms, adopt evidence-based hearing protection habits, and quickly recognise critical red-flag symptoms.

Compatible with **Google Chrome**, **Microsoft Edge**, Chromium browsers, and Android mobile web wrappers.

---

## 🎨 Design & Palette Specifications

Built specifically with the prescribed medical education colour scheme:
- **Primary Navy:** `#24476B`
- **Teal:** `#20A39E`
- **Light Blue:** `#EAF4FA`
- **Pure White:** `#FFFFFF`
- **Main Text:** `#25313C`
- **Warning Red:** `#C62828`

---

## 🌟 Core Features

1. **Ear Anatomy Interactive Guide:**
   - Vector SVG diagram illustrating the **Outer Ear**, **Middle Ear**, and **Inner Ear** (Pinna, Ear Canal, Tympanic Membrane, Ossicles, Eustachian Tube, Semicircular Canals, Cochlea, and Auditory Nerve).
   - Interactive hover and click highlighting that links diagram regions directly to anatomical explanation cards.
   - Step-by-step breakdown of how sound travels through the acoustic, mechanical, hydraulic, and neural stages.

2. **Searchable Educational Concerns:**
   - Instant real-time search across 7 major hearing topics:
     - Earwax Buildup (Cerumen Impaction)
     - Earache (Otalgia & TMJ/Referred Pain)
     - Ear Infections (Otitis Media & Otitis Externa)
     - Tinnitus (Subjective ringing and buzzing sounds)
     - Hearing Difficulties & Age-Related Gradual Loss
     - Noise-Related Hearing Damage (NIHL)
     - Ear Pressure & Eustachian Tube Dysfunction
   - Detailed plain-English breakdowns: associated symptoms, causes, safe self-care, and when to seek advice.

3. **Hearing Protection Practices:**
   - The **60/60 Rule** for headphones.
   - Dangers of cotton buds, hairpins, and sharp objects.
   - Filtered earplugs and industrial earmuffs in loud environments.
   - Cochlear hair cell rest and recovery times.
   - Preventing moisture retention and swimmer's ear.
   - Safe listening benefits of Active Noise-Cancelling (ANC).

4. **Emergency Warning Signs (Red Flags):**
   - Persistent top alert banner emphasizing **Sudden Hearing Loss** (SSNHL) as an urgent emergency requiring same-day care.
   - Detailed checklist of red flags: sudden deafness, bleeding/pus discharge, extreme pain with mastoid swelling, facial droop, severe acute vertigo, or recent ear trauma.

5. **Quick Reference Q&A (FAQ):**
   - Accessible accordion answering everyday hearing questions cleanly and concisely.

6. **Verified Public-Health References:**
   - Comprehensive source list citing the **NHS (UK)**, **NIDCD (NIH)**, **CDC**, **MedlinePlus**, and **WHO**.
   - Includes local structured JSON dataset ([`data/references.json`](file:///data/references.json)).

---

## 🚀 Installation & Loading Instructions

### 1. Google Chrome
1. Open Google Chrome and enter `chrome://extensions` in the address bar.
2. Toggle on **Developer mode** in the top right corner.
3. Click **Load unpacked** in the top left.
4. Select the `hearing-health-guide` directory (or unpack `hearing-health-guide-extension.zip` and select its folder).
5. The **Hearing Health Guide** icon will appear in your browser toolbar. Click the extension icon to open the guide.

### 2. Microsoft Edge
1. Open Microsoft Edge and navigate to `edge://extensions`.
2. Toggle on **Developer mode** in the left sidebar.
3. Click **Load unpacked**.
4. Select the `hearing-health-guide` directory.
5. The extension will be installed and ready in the Edge toolbar.

---

## 📱 Android Wrapper & Mobile Web App

In addition to the browser extension, an Android-ready hybrid project structure is included under `android-wrapper/`:
- **PWA Manifest:** `android-wrapper/manifest.webmanifest`
- **Responsive Viewport:** Scaled for both desktop popup sizes (440px) and full-screen mobile smartphone displays.
- **Cordova / Capacitor / WebView Ready:** Can be bundled directly into an Android `.apk` using Android Studio or Capacitor/Cordova CLI.

---

## 🧪 Verification & Test Results

| Test Item | Verification Status | Notes |
|---|---|---|
| 1. Extension Manifest Validity | **PASSED** | Manifest V3 verified; syntax validated, required icon declarations present. |
| 2. Popup Layout & Sizing | **PASSED** | Compact 440px width popup layout, responsive vertical scrolling, crisp typography. |
| 3. Search & Topic Filtering | **PASSED** | Instant text filtering across card headers, summaries, and symptom lists with clear button. |
| 4. Vector Anatomy Diagram | **PASSED** | Custom SVG diagram renders outer, middle, and inner ear structures cleanly. |
| 5. Reference Links Attribution | **PASSED** | Direct citations to verified NHS, NIDCD, CDC, MedlinePlus, and WHO sources. |
| 6. Offline Operation | **PASSED** | 100% of educational content, CSS, JS, and icons are stored locally without remote CDNs. |
| 7. Keyboard Accessibility | **PASSED** | Full keyboard tab navigation, visible focus indicators, ARIA roles on tabs and accordions. |
| 8. Browser Console & Script Check | **PASSED** | Clean JavaScript execution without errors, no eval or external remote code loading. |
| 9. Urgent Hearing Guidance Display | **PASSED** | Prominent warning banner and dedicated "When to Seek Help" tab immediately accessible. |
| 10. Privacy & Permissions | **PASSED** | Empty permissions array (`[]`), zero data tracking, zero telemetry, local memory only. |

---

## 🔒 Privacy & Medical Disclaimer

Hearing Health Guide does not collect, transmit, or store any personal or health data. It is an educational reference application and does not provide medical diagnosis or treatment.
