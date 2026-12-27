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
- **Move Along the Stall**: Use **A / D**, **Left / Right Arrow keys**, or the bottom-left **◀ / ▶** and station buttons (**🫖 Tea & Snacks**, **🍳 Tawa & Fry**, **🍽️ Plates**).
- **Tea & Snacks (Left)**: Click the **Tea Kettle** to pour frothy chai, or click **Uzhunnu Vada**, **Bonda**, or **Mulaku Bajji** to place a snack on the selected empty plate.
- **Dosa & Parotta (Center)**:
  - **Dosa**: Click **Batter Bowl** → drag/swirl on **Tawa** (or click **🌀 Swirl Dosa**) → optionally add **Ghee** or **Egg** → flip when Green/Gold → plate on an empty plate.
  - **Parotta**: Click the **Parotta Stack** to cook side 1 on the tawa → click **🔄 Flip Porotta** to cook side 2 → click **👏 Move to Counter** → slap it 3 times (**👏 Slap 1**, **Slap 2**, **Slap 3**) to fluff its layers → click **🍽️ Plate Porotta**.
- **Beef & Chicken Fry (Center-Right)**: Click **Raw Beef** or **Raw Chicken** to fry in the kadai pan. Once Green/Gold, plate it directly, add it to a **Parotta** plate, or add it to a cooking **Dosa**.
- **Egg Bullseye, Chutneys & Multiple Plates (Right)**: Click **Eggs** when the tawa is empty for a Bullseye. Add **Coconut**, **Tomato**, or **Chammanthi Podi** to any filled plate (optional when an order says *opt*). Switch between the **3 plates** (`🍽️1 / 🍽️2 / 🍽️3`) and use the open **Trash Bin** to discard burnt or unwanted food.
- **Customers, Chat & Milestones**: Click a **Customer** (or their **Order Card**) to serve matching tea or plated food. Toggle English subtitles with **💬 EN / ML**, track **🏆 Milestones**, and buy upgrades in **🛒 Shop**.
