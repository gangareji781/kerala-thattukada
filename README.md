# Kerala Thattukada

A 3D street-side Kerala Thattukada cooking game built with Three.js.

## Play on Desktop / Mobile Browser
```bash
npm install
cp node_modules/three/build/three.min.js www/three.min.js
npx --yes http-server@14.1.1 www
```
Run the automated logic tests with:
```bash
npm test
```

## Controls
Everything is right on the counter — **no walking or camera hunting**:
- **Dosa**: Click **Batter Bowl** → Drag/swirl on the **Tawa** → Wait for green/gold → Click **Tawa** to flip → Wait for green/gold → Click **Plate** (or Tawa) to plate!
- **Egg Dosa / Ghee**: While cooking side 1 (or spreading), click **Eggs** or **Ghee** to add them.
- **Egg Bullseye**: Click **Eggs** → Wait for green/gold → Click **Tawa** or **Plate** to plate!
- **Chutney**: Click any **Chutney Bowl** (Coconut, Tomato, or Chammandhipodi) to spoon it onto your plated dish.
- **Tea (Chai)**: Click the **Tea Kettle** to pour frothy chai into the glass, then click the **Customer** to serve!
- **Serve**: Click the **Customer** whose order matches your plate.
