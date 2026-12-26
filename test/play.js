// Automated logic tests for Kerala Thattukada
const fs = require('fs');
const vm = require('vm');

const mk = () => {
  const d = { children: [], style: {}, userData: {}, classList: { add() {}, remove() {}, toggle() {} } };
  d.add = (...a) => d.children.push(...a);
  d.traverse = f => f(d);
  return new Proxy(function () {}, {
    get: (_, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? function* () {} : k in d ? d[k] : (d[k] = mk()),
    set: (_, k, v) => (d[k] = v, true),
    apply: () => mk(),
    construct: () => mk()
  });
};

Object.assign(global, {
  THREE: mk(),
  document: mk(),
  window: mk(),
  localStorage: mk(),
  innerWidth: 1280,
  innerHeight: 720,
  devicePixelRatio: 2,
  addEventListener() {},
  requestAnimationFrame: f => (global.frame = f),
  setTimeout: f => (global.later = f)
});

const html = fs.readFileSync(__dirname + '/../www/index.html', 'utf8');
vm.runInThisContext(html.split('<script>')[1].split('</script>')[0]);
global.frame(16);

vm.runInThisContext(`
const ok = (c, m) => { if (!c) throw Error('FAIL: ' + m); console.log('pass', m); };

// 1. Dosa + Ghee + Coconut Chutney on Plate 1 + First Service Milestone
custs[0] = { name: 'Arjun', dish: 'dosa', chut: 0, ghee: true, wantTea: false, teaServed: false, foodServed: false, wait: 0, maxWait: 60, bounce: 0, mood: 'smile', chat: CHAT_LINES.wait[0], chatT: 0 };
addGhee();
ok(!hasGhee, 'ghee cannot be added before batter is poured');
pourBatter();
ok(tawaStep === 'spread', 'batter poured onto tawa');
swirlStep();
ok(tawaStep === 'cook1', 'swirl starts cooking side 1');
addGhee();
ok(hasGhee === true, 'ghee added during dosa cooking');
t = 6;
flipDosa();
ok(tawaStep === 'cook2', 'dosa flipped to side 2');
flipAnim = 0; t = 6;
plateFood(0);
ok(tawaStep === 'idle' && plates[0] && plates[0].dish === 'dosa' && plates[0].ghee && plates[0].perf, 'perfect ghee dosa on plate 1');
setChutney(0);
ok(plates[0].chut === 0, 'coconut chutney added to plate 1');

// 2. Multi-plate: select Plate 2 and put Vada on it without overwriting Plate 1
selectPlate(1);
const v0 = save.vada;
pickSnack('vada');
ok(save.vada === v0 - 1 && plates[1] && plates[1].dish === 'vada' && plates[0].dish === 'dosa', 'vada on plate 2 without overwriting plate 1');
pickSnack('bonda');
ok(save.bonda === 6, 'bonda does not deduct stock when selected plate is full');

// Serve Plate 1 to Customer 0
selectPlate(0);
const m0 = save.money;
serveCustomer(0);
ok(save.money > m0 && plates[0] === null && save.milestones.first === 1, 'dosa served and first milestone unlocked');
ok(custs[0].mood === 'satisfied', 'customer mood updates to satisfied after good service');
later();

// 3. Egg Bullseye + Tea + Bonda + Chai & Kadai Milestone
custs[1] = { name: 'Meera', dish: 'bull', chut: 2, ghee: false, wantTea: true, teaServed: false, foodServed: false, wait: 0, maxWait: 60, bounce: 0, mood: 'smile', chat: CHAT_LINES.wait[1], chatT: 0 };
pourTea();
ok(teaReady === true, 'tea poured into glass');
const m1 = save.money;
serveCustomer(1);
ok(save.money === m1 + 15 && custs[1].teaServed && !teaReady, 'tea served for ₹15');

addEgg();
ok(tawaStep === 'bull' && hasEgg === true, 'egg bullseye started on tawa');
t = 6;
plateFood(2);
ok(plates[2] && plates[2].dish === 'bull' && plates[2].perf, 'perfect bullseye on plate 3');
setChutney(2);
const m2 = save.money;
serveCustomer(1);
ok(save.money > m2 && streak === 2, 'bullseye served & streak increased to 2');
later();

// Serve Vada on Plate 2 to unlock Chai & Kadai milestone
custs[0] = { name: 'Lakshmi', dish: 'vada', chut: 0, ghee: false, wantTea: false, teaServed: false, foodServed: false, wait: 0, maxWait: 60, bounce: 0, mood: 'smile', chat: CHAT_LINES.wait[2], chatT: 0 };
selectPlate(1);
serveCustomer(0);
ok(save.milestones.teaSnack === 1 && streak === 3 && save.milestones.streak3 === 1, 'teaSnack and streak3 milestones unlocked');

// 4. Egg Dosa + Trash
pourBatter();
swirlStep();
addEgg();
ok(hasEgg === true, 'egg added to dosa');
trashAll();
ok(tawaStep === 'idle' && !hasEgg, 'trash clears tawa cleanly');

// 5. Malayalam chat avoids immediate repeat
const c1 = pickChat(CHAT_LINES.wait), c2 = pickChat(CHAT_LINES.wait);
ok(c1[0] !== c2[0], 'Malayalam chat avoids repeating same line consecutively');
`);
