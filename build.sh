#!/usr/bin/env bash
set -e
npm install
cp node_modules/three/build/three.min.js www/three.min.js
npx cap add android || true
npx cap sync android
cd android && ./gradlew assembleDebug
