# BozjaCamp

A simple weight-loss app for iOS and Android, built with Expo and TypeScript.

If a week does not end lighter than it started, something needs to change. The app tells
you when that happens and what to change.

## Run it

Needs Node 22 or later.

```sh
npm ci
npm start
```

## Check it

```sh
npm run verify
```

Read [CLAUDE.md](CLAUDE.md) before changing anything.

## Get an Android test build

Every pull request builds an installable APK. Open its **Android test build** run on GitHub
and download **BozjaCamp-apk**. It is signed with a debug key, so it is for testing only.

## Use it on an iPhone

Open <https://jakeproj.github.io/BozjaCamp/> in Safari, tap Share and choose **Add to Home
Screen**. Everything you enter stays on that phone. Save a backup from the bottom of the
Today screen now and then.

It is published from `main`. To build and test it yourself:

```sh
npm run web:build
npx playwright install webkit chromium
npm run web:test
```

## Try the native app on an iPhone

Install **Expo Go** from the App Store and sign in to a free Expo account. On a computer on
the same Wi-Fi, sign in to the same account and start the app:

```sh
npx expo login
npm start
```

Scan the code with the iPhone's camera. The app runs while the computer does. A standalone
app on an iPhone needs a paid Apple Developer account.

Every pull request also builds the app for iPhone and uses it on a simulator.
