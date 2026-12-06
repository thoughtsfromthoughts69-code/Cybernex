# CYBERNE'X 3D — Production Web Game Release Package

**CYBERNE'X 3D** is a cel-shaded sci-fi tactical First-Person Shooter featuring the Toon-shaded *Typeless Fate* 16.8mm Plasma Rifle, patrolling sector guard drones, full Android multi-touch + FIRE-joystick support, Aim Down Sights (ADS), and a built-in Gemini 3.5–3.8 World Theme Engine that wraps the entire 3D arena (ground, buildings, crates, monitors, and UI) from a reference image.

## Key Features
- **Typeless Fate CNC Plasma System**: Single, 3-Burst, and devastating Full Auto beam modes with 10 collectible inner plasma toroids, holographic scope projection, and ADS zoom.
- **Gemini 3.5–3.8 World Theme Wrapper**: Upload any reference image (or load the sample) and apply Lumina Architect style directives to dynamically theme the ground, buildings, crates, and HUD.
- **Cross-Platform Desktop & Android Controls**: Pointer Lock mouse/keyboard on desktop plus multi-touch thumbstick, look zone, ADS, and dual-purpose FIRE camera joystick on mobile.
- **Preconfigured Monetization (`js/monetization.js`)**: Safe mock-mode Rewarded Video Revive (+2X Score), Interstitial cooldown hook, Pro Pack ($2.99) Remove Ads IAP toggle, and configurable sponsor footer.

## Controls
- **Desktop**: `WASD` Move | `Shift` Sprint | `Space` Jump | `LMB` Fire | `RMB` / `V` ADS | `R` Charge | `B` / `Q` Mode | `1/2/3` Gear | `G` / `H` Medkit/Grenade | `P` / `Esc` Pause
- **Android / Touch**: Left Thumbstick (outer ring auto-sprint) | Right Look Zone | `FIRE` (drag to aim) | `ADS` | `MODE` | `CHARGE` | `JUMP`

## Monetization Setup
Edit `js/monetization.js` (`MonetizationConfig` and `MonetizationSDK`) to swap the safe mock callbacks in `showRewardedAd`, `showInterstitial`, and `toggleProPack` with your production Stripe Checkout, itch.io, Poki, CrazyGames, or AdMob SDK calls.

## Deployment
1. Host the contents of this folder on any static web server (Netlify, Vercel, GitHub Pages, itch.io HTML5 ZIP, or Capacitor/Cordova for Android).
2. Ensure `index.html` is at the root of the deployed bundle.
