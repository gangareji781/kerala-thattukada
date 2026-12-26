# Kerala Thattukada

A 3D street-side Kerala Thattukada cooking game built with Three.js and Capacitor.

## Run on Desktop / Mobile Browser
```bash
npm install
cp node_modules/three/build/three.min.js www/three.min.js
npx --yes http-server@14.1.1 www
```
Open the printed local URL in your browser.

## Run Automated Tests
```bash
npm test
```

## Build Android APK
Push to GitHub and open **Actions > Build APK** to download `kerala-thattukada-apk`.
Or build locally with Node 20, Java 17, and the Android SDK:
```bash
bash build.sh
```

## Controls & Gameplay
Everything sits right on the counter — **click or tap** items directly:
- **Dosa**: Click **Batter Bowl** → drag/swirl on the **Tawa** (or click **🌀 Swirl Dosa**) → cook until Green/Gold → click **Tawa** (or **🔄 Flip Dosa**) → cook side 2 → click an empty **Plate** (or **🍽️ To Plate**).
- **Ghee & Egg Dosa**: While spreading or cooking side 1 of a dosa, click the **Ghee** pot (or **🧈 Add Ghee**) for a golden ghee sheen, or click **Eggs** to make an Egg Dosa.
- **Egg Bullseye**: Click **Eggs** when the tawa is empty → cook until Green/Gold → click an empty **Plate**.
- **Chutneys**: Select a filled plate and click **Coconut Chutney**, **Tomato Chutney**, or **Chammanthi Podi** to add it.
- **Tea & Snacks**: Click the **Tea Kettle** to pour chai, or click **Vada** / **Bonda** beside the tea station to place a snack on the selected empty plate.
- **Multiple Plates**: Use the **3 banana-leaf plates** on the right (or the **🍽️1 / 🍽️2 / 🍽️3** buttons) to prep multiple orders without overwriting food.
- **Trash Bin**: Click the open **Trash Bin** on the far right to discard burnt tawa food or clear the selected plate.
- **Customers, Chat & Milestones**: Click a **Customer** (or their **Order Card**) to serve matching tea or plated food. Toggle English subtitles with **💬 EN / ML**, view progress in **🏆 Milestones**, and buy upgrades in **🛒 Shop**.
