// Automated logic tests for Kerala Thattukada (wider stall + new menu)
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

// 1. Dosa + Chicken Fry + Coconut Chutney
custs[0] = { name: 'Arjun', dish: 'dosa', meat: 'chicken', chut: 0, chutOpt: false, ghee: false, wantTea: false, teaServed: false, foodServed: false, wait: 0, maxWait: 70, bounce: 0, mood: 'smile', chat: CHAT_LINES.wait[0], chatT: 0 };
const cStock0 = save.chicken;
startFry('chicken');
ok(fryStep === 'cooking' && fryType === 'chicken' && save.chicken === cStock0 - 0, 'chicken fry started without premature stock deduction');
fryT = 2;
useCookedFry(0);
ok(plates[0] === null && fryStep === 'cooking', 'cannot plate uncooked chicken fry');
fryT = 5.5;

pourBatter(); swirlStep();
t = 6; flipDosa(); flipAnim = 0; t = 6;
addFryToDosa();
ok(tawaMeat === 'chicken' && fryStep === 'idle' && save.chicken === cStock0 - 1, 'cooked chicken fry added to dosa and stock deducted');
plateFood(0);
setChutney(0);
ok(plates[0] && plates[0].dish === 'dosa' && plates[0].meat === 'chicken' && plates[0].chut === 0, 'chicken dosa with coconut chutney plated');
const m0 = save.money;
serveCustomer(0);
ok(save.money > m0 && save.milestones.first === 1 && save.milestones.meatFry === 1 && save.milestones.chutney === 1, 'chicken dosa served & milestones unlocked');
later();

// 2. Parotta (both sides + 3 counter slaps) + Beef Fry combo on Plate 2
custs[1] = { name: 'Meera', dish: 'parotta', meat: 'beef', chut: 0, chutOpt: true, ghee: false, wantTea: false, teaServed: false, foodServed: false, wait: 0, maxWait: 70, bounce: 0, mood: 'smile', chat: CHAT_LINES.wait[1], chatT: 0 };
const pStock0 = save.parotta, bStock0 = save.beef;
startParotta();
ok(tawaStep === 'parotta1' && save.parotta === pStock0, 'parotta side 1 cooking without premature stock deduction');
slapPorotta();
ok(slapCount === 0 && beatStep === 'idle', 'cannot slap porotta while still on tawa');
t = 3.5;
plateFood(1);
ok(plates[1] === null && tawaStep === 'parotta1', 'cannot plate porotta after only one side');
flipParotta();
ok(tawaStep === 'parotta2' && flipAnim > 0, 'porotta flipped with spatula to side 2');
flipAnim = 0; t = 3.5;
moveParottaToCounter();
ok(tawaStep === 'idle' && beatStep === 'ready' && slapCount === 0, 'cooked porotta moved to counter for beating');
plateBeatenPorotta(1);
ok(plates[1] === null && beatStep === 'ready', 'cannot plate porotta before 3 slaps');
slapPorotta(); ok(slapCount === 1 && beatStep === 'ready', 'slap 1 loosens layers');
slapPorotta(); ok(slapCount === 2 && beatStep === 'ready', 'slap 2 loosens layers');
slapPorotta(); ok(slapCount === 3 && beatStep === 'done', 'slap 3 finishes flaky porotta');
plateBeatenPorotta(1);
ok(plates[1] && plates[1].dish === 'parotta' && save.parotta === pStock0 - 1, 'flaky beaten parotta plated on Plate 2');

startFry('beef');
fryT = 10.5;
useCookedFry(1);
ok(plates[1].meat === null && fryStep === 'cooking', 'burnt beef cannot be served');
trashAll();
ok(fryStep === 'idle' && save.beef === bStock0, 'burnt meat trashed without deducting beef stock');

startFry('beef');
fryT = 5.5;
useCookedFry(1);
ok(plates[1].dish === 'parotta' && plates[1].meat === 'beef' && save.beef === bStock0 - 1, 'beef fry paired onto parotta plate');
const m1 = save.money;
serveCustomer(1);
ok(save.money > m1 && save.milestones.parotta === 1, 'parotta + beef fry served & parotta milestone unlocked');
later();

// 3. 3-Variety Snack Plate (Vada + Bonda + Mulaku Bajji) + Red Mulaku Chammanthi + Chai
custs[0] = { name: 'Vishnu', dish: 'snack', snacks: ['vada', 'bonda', 'bajji'], meat: null, chut: 0, chutOpt: true, wantMulakuChut: true, mulakuAsked: false, ghee: false, wantTea: true, teaServed: false, foodServed: false, wait: 0, maxWait: 70, bounce: 0, mood: 'smile', chat: CHAT_LINES.wait[3], chatT: 0 };
selectPlate(2);
const bj0 = save.bajji, vd0 = save.vada, bn0 = save.bonda;
pickSnack('vada');
pickSnack('bonda');
pickSnack('bajji');
ok(plates[2] && plates[2].dish === 'snack' && plates[2].snacks.length === 3 && save.vada === vd0 - 1 && save.bonda === bn0 - 1 && save.bajji === bj0 - 1, '3 variety snacks added to Plate 3');
pickSnack('vada');
ok(plates[2].snacks.length === 3 && save.vada === vd0 - 1, '4th snack rejected without deducting stock');
askMulakuChammanthi();
ok(custs[0].mulakuAsked === true, 'customer asked about mulaku chammanthi');
pourMulakuChammanthi();
ok(plates[2].mulakuChut === true, 'red mulaku chammanthi poured on top of mulaku bajji');
pourTea();
serveCustomer(0);
ok(custs[0].teaServed && !teaReady, 'tea served to customer');
serveCustomer(0);
ok(plates[2] === null && save.milestones.bajjiChai === 1, '3-snack plate with red chammanthi served & bajjiChai milestone unlocked');
later();

// 4. Camera left/right movement
targetCamX = -1.65;
frame(40);
ok(camX < 0, 'camera moves left toward tea & snack area');

// 5. Egg Dosa: runny-egg flip guard, double-flip guard, plate & serve
custs[1] = { name: 'Karthik', dish: 'egg', meat: null, chut: 1, chutOpt: false, ghee: false, wantTea: false, teaServed: false, foodServed: false, wait: 0, maxWait: 70, bounce: 0, mood: 'smile', chat: CHAT_LINES.wait[2], chatT: 0 };
pourBatter();
swirlStep();
addEgg();
ok(hasEgg === true && eggLandAnim > 0 && eggT === 0, 'egg lands on dosa in runny state');
t = 2.0; eggT = 0.5;
flipDosa();
ok(tawaStep === 'cook1', 'cannot flip before egg has set');
eggT = 2.0; t = 5.5;
flipDosa();
ok(tawaStep === 'cook2' && flipAnim > 0, 'egg dosa flips with spatula once egg is set');
flipDosa();
ok(tawaStep === 'cook2', 'double flip is ignored');
flipAnim = 0; t = 5.5;
selectPlate(0);
plateFood(0);
ok(plates[0] && plates[0].dish === 'egg', 'egg dosa plated together');
setChutney(1);
const mEgg = save.money;
serveCustomer(1);
ok(save.money > mEgg && plates[0] === null, 'egg dosa served');
later();
`);
