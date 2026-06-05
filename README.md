# Bookish Pancake — DSA Quick Quiz + Drive Recorder

A small Expo-based app that contains two playable features:

- DSA Quick Quiz — a tiny in-app multiple-choice quiz to practice Data Structures & Algorithms questions.
- Drive Recorder — (prototype) sensor-driven recorder that uses device sensors to detect driving events and compute a safety score.

This repository is a lightweight starter built with the Expo SDK and a small custom UI.

---

## Demo

Record a short demo showing both features:

1. Open the app on a physical device using Expo Go (recommended).
2. On the Home tab the DSA Quick Quiz appears — answer multiple-choice questions and view your score.
3. Switch to the Drive tab to Start a driving session. You should see events detected in real time and the score update.

Include this demo video in the submission to show sensors, event detection, score calculation, and the dashboard.

---

## Project structure (important files)

- `src/app/index.tsx` — Home screen (now hosts the DSA Quick Quiz)
- `src/app/drive.tsx` — Drive Recorder screen with sensor subscriptions and event detection
- `src/components/dsa-game.tsx` — Tiny DSA quiz game component
- `src/components/app-tabs.tsx` — Tab navigation (Home, Explore, Drive)
- `package.json` — scripts and dependencies

---

## Tech stack

- Expo SDK (~55)
- React Native
- Expo Sensors: `expo-sensors` (Accelerometer, Gyroscope, DeviceMotion, Magnetometer)
- React Navigation (via `expo-router`)

---

## How to run locally

1. Install dependencies

```bash
npm install
```

2. Start Expo dev server

```bash
npm start
```

3. Run on a physical device (recommended): open the project in Expo Go and scan the QR code.

Notes:

- Sensors usually require a physical device. Emulators/simulators often do not provide real accelerometer/gyro data.

---

## Drive Recorder — sensors & detection (summary)

Sensors used:

- Accelerometer
- Gyroscope
- DeviceMotion (rotation rate + acceleration)
- Magnetometer (subscribed but not used in current logic)

Detection thresholds (defaults used in `src/app/drive.tsx`):

- harshBrake: -6.0 m/s^2 — forward acceleration less than or equal to this triggers "harshBrake" (-5 points)
- harshAccel: 6.0 m/s^2 — forward acceleration greater than or equal to this triggers "harshAccel" (-5 points)
- sharpTurn (rotation): 2.5 rad/s — rotation rate above this triggers "sharpTurn" (-3 points)
- aggressiveSteer (rotation): 4.0 rad/s — rotation rate above this triggers "aggressiveSteer" (-2 points)
- excessiveMovement (acc magnitude): 3.0 m/s^2 — device moved sharply (-2 points)
- phoneHandling (acc magnitude): 1.5 m/s^2 — repeated small movements (rate-limited) (-10 points)

Score starts at 100; each detected event deducts the penalty. Score is clamped at 0.

Safety ratings map to score ranges:

- 90–100: Excellent
- 75–89: Good
- 50–74: Fair
- 0–49: Poor

---

## DSA Quick Quiz

- A small, immediate-play component on the home screen.
- Multiple-choice questions (4 sample questions included in `src/components/dsa-game.tsx`).
- Displays score and allows replay.

You can extend the quiz by loading more questions from a JSON file or external API.

---

## Assumptions & Notes

- Axis mapping: accelerometer axes depend on phone orientation. The current detection uses a best-effort mapping (e.g., `a.y * 9.81` as forward/backwards). For accurate in-vehicle detection you must calibrate axis mapping for the phone mount.
- Sensor units: Expo's sensor values may be in g-units; code uses straightforward magnitude calculations and an approximate g-to-m/s^2 conversion where helpful.
- Battery/performance: sampling rate is 100ms (10Hz) for accelerometer/gyro/motion. This balances responsiveness and battery life but can be tuned.
- Permissions: most Expo sensor APIs don't require explicit runtime permissions, but platform differences exist. Test on physical devices.

---

## Next steps (recommended)

- Add GPS tracking and route replay (requires location permission). Combine events with location data for maps and heatmaps.
- Persist session summaries to AsyncStorage and build a History screen for comparisons and analytics.
- Add visualizations (charts) for sensor data over time (accel/gyro) and an event timeline.
- Add configuration UI so users can change thresholds and calibrate mounting orientation.
- Add unit tests for the event detection logic.

---

If you'd like, I can now:

- Add a History screen and persist sessions,
- Add charts for the Drive session, or
- Create a short demo README section with suggested video capture steps.

Which should I do next?
