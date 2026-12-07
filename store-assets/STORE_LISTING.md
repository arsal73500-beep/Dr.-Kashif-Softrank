# Store Listing Details — Hearing Health Guide

Use the copy and image assets below for **Microsoft Edge Add-ons** and **Chrome Web Store** submission.

---

## 1. Extension Name *
Taken directly from `manifest.json`:
```text
Hearing Health Guide
```

---

## 2. Description *
```text
Hearing Health Guide is an educational browser reference tool designed to help users understand human ear anatomy, explore common ear and hearing concerns, practice safe listening habits, and recognize urgent warning signs.

KEY FEATURES

1. Interactive Ear Anatomy Guide
• Visual vector diagram illustrating the outer ear (pinna and ear canal), middle ear (tympanic membrane, ossicles, and Eustachian tube), and inner ear (cochlea, semicircular balance canals, and auditory nerve).
• Interactive hover and click highlighting that connects diagram structures to plain-English anatomical cards.
• Step-by-step explanation of how sound waves travel from acoustic energy to neural signals interpreted by the brain.

2. Searchable Ear & Hearing Concerns
• Instant offline search across seven educational cards:
  - Earwax Buildup (Cerumen Impaction)
  - Earache (Ear Pain / Otalgia)
  - Ear Infections (Otitis Media & Otitis Externa)
  - Tinnitus (Ringing or Buzzing Sounds)
  - Hearing Difficulties & Gradual Loss
  - Noise-Related Hearing Damage (NIHL)
  - Ear Pressure & Blocked-Ear Sensations
• Each topic includes a plain-English summary, commonly associated symptoms, general possible causes, safe guidance on when to seek professional care, and links to reputable public-health resources.

3. Practical Hearing Protection Guidance
• The 60/60 headphone rule (maximum 60% volume for 60 minutes at a time).
• Why cotton buds and foreign objects should never be inserted into the ear canal.
• Guidance on filtered musician earplugs, industrial earmuffs, noise-cancelling headphones, sound recovery breaks, and keeping ears dry after swimming.

4. Urgent Warning Signs (When to Seek Medical Help)
• A persistent alert banner and dedicated action guide emphasizing that sudden hearing loss (developing over hours or a few days) requires urgent same-day medical assessment.
• Clear checklist of critical red flags including severe ear pain, blood or pus discharge, facial weakness or droop, sudden severe vertigo, and head or ear injury.

5. Quick Reference Q&A & Medical References
• Concise, evidence-based answers to common questions about tinnitus, loud music, blocked ears, earwax assessment, and daily protection.
• Direct reference links to recognized public-health organizations including the NHS (UK), MedlinePlus, NIDCD, CDC, and WHO.

PRIVACY & MEDICAL DISCLAIMER
• 100% Offline & Private: All educational content, diagrams, and assets are packaged locally. Requires zero permissions, collects no personal or symptom data, and includes no analytics, tracking, or advertisements.
• Educational Use Only: Hearing Health Guide is an informational reference tool, not a diagnostic application or a substitute for evaluation by a qualified doctor, ENT specialist, or audiologist.
```

---

## 3. Store Images (`store-assets/`)

| Field | Required Size | Generated File |
|---|---|---|
| **Extension logo** | 300 × 300 px (1:1) | `extension-logo-300x300.png` |
| **Small promotional tile** | 440 × 280 px | `small-promo-tile-440x280.png` |
| **Large promotional tile** | 1400 × 560 px | `large-promo-tile-1400x560.png` |
| **Screenshot 1 (Anatomy)** | 1280 × 800 px | `screenshot1-anatomy-1280x800.png` |
| **Screenshot 2 (Concerns & Search)** | 1280 × 800 px | `screenshot2-concerns-1280x800.png` |
| **Screenshot 3 (Protection)** | 1280 × 800 px | `screenshot3-protection-1280x800.png` |
| **Screenshot 4 (Urgent Help)** | 1280 × 800 px | `screenshot4-urgent-help-1280x800.png` |
| **Screenshot 5 (Quick Q&A)** | 1280 × 800 px | `screenshot5-qa-1280x800.png` |
| **Screenshot 6 (References)** | 1280 × 800 px | `screenshot6-references-1280x800.png` |

---

## 4. YouTube Video URL
*(Optional — leave blank unless you upload a walkthrough video.)*

---

## 5. Search Terms
*(7 terms, each ≤ 30 characters, 15 total words ≤ 21 word limit)*

1. `hearing health` *(14 chars, 2 words)*
2. `ear anatomy` *(11 chars, 2 words)*
3. `tinnitus guide` *(14 chars, 2 words)*
4. `earwax care` *(11 chars, 2 words)*
5. `hearing protection` *(18 chars, 2 words)*
6. `earache symptoms` *(16 chars, 2 words)*
7. `sudden hearing loss` *(19 chars, 3 words)*


---

## 6. Notes for Certification (1,453 characters — under 2,000 limit)

```text
Hearing Health Guide (v1.0.0) is a 100% offline, client-side educational popup extension. No login, account, server, or test credentials are required.

1. Architecture & Permissions:
- Manifest V3 with an empty permissions array ("permissions": []).
- No host permissions, content scripts, or background service workers.
- All HTML, CSS, vanilla JavaScript (js/app.js), inline SVG ear anatomy graphics, PNG icons, and JSON reference data (data/) are packaged locally.
- Zero remote code, no eval(), no analytics/tracking, and no user data collection or storage.
- Outbound links to public-health resources (NHS, NIDCD, MedlinePlus, CDC, WHO) only open when explicitly clicked by the user.

2. Educational Scope:
- Provides general educational information about ear anatomy, common hearing concerns, hearing protection, and urgent warning signs (including sudden hearing loss). It does not diagnose conditions or collect symptoms.

3. How to Test:
1) Click the toolbar icon to open popup.html.
2) On the Anatomy tab, hover or click the Outer, Middle, or Inner ear in the SVG diagram to highlight the corresponding card.
3) Open Concerns & Symptoms, type a keyword (e.g., "wax" or "tinnitus") to filter cards, and click "Show Details & Symptoms".
4) Click "Action Guide" in the top red warning banner to jump directly to "When to Seek Help".
5) Test Protection, Quick Q&A (accordion), References links, and the footer "Privacy & Medical Disclaimer" modal.
```
