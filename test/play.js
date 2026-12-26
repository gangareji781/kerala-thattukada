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

// 1. Dosa + Ghee + Coconut Chutney
custs[0] = { name: 'Arjun', dish: 'dosa', chut: 0, ghee: true, wantTea: false, needFood: true, teaServed: false, foodServed: false, wait: 0, maxWait: 60, bounce: 0 };
pourBatter();
ok(tawaStep === 'spread', 'batter poured onto tawa');
swirlStep();
ok(tawaStep === 'cook1', 'swirl starts cooking side 1');
addGhee();
ok(hasGhee === true, 'ghee added');
t = 6;
flipDosa();
ok(tawaStep === 'cook2', 'dosa flipped to side 2');
flipAnim = 0; t = 6;
plateFood();
ok(tawaStep === 'idle' && plate && plate.dish === 'dosa' && plate.perf, 'perfect dosa plated');
setChutney(0);
ok(plate.chut === 0, 'coconut chutney added to plate');
const m0 = save.money;
serveCustomer(0);
ok(save.money > m0 && plate === null, 'dosa served for rupees');
later();

// 2. Egg Bullseye + Tea + Chammandhipodi
custs[1] = { name: 'Meera', dish: 'bull', chut: 2, ghee: false, wantTea: true, needFood: true, teaServed: false, foodServed: false, wait: 0, maxWait: 60, bounce: 0 };
pourTea();
ok(teaReady === true, 'tea poured into glass');
const m1 = save.money;
serveCustomer(1);
ok(save.money === m1 + 15 && custs[1].teaServed && !teaReady, 'tea served for ₹15');

addEgg();
ok(tawaStep === 'bull' && hasEgg === true, 'egg bullseye started on tawa');
t = 6;
plateFood();
ok(plate && plate.dish === 'bull' && plate.perf, 'perfect bullseye plated');
setChutney(2);
const m2 = save.money;
serveCustomer(1);
ok(save.money > m2 && streak === 2, 'bullseye served & streak increased to 2');
later();

// 3. Egg Dosa + Trash
pourBatter();
swirlStep();
addEgg();
ok(hasEgg === true, 'egg added to dosa');
trashAll();
ok(tawaStep === 'idle' && !hasEgg, 'trash clears tawa cleanly');

// 4. Upgrades (Chai Master + Garnish)
save.up.tea = 1;
save.up.garnish = 1;
custs[0] = { name: 'Karthik', dish: 'dosa', chut: 1, ghee: false, wantTea: true, needFood: true, teaServed: false, foodServed: false, wait: 0, maxWait: 60, bounce: 0 };
pourTea();
const m3 = save.money;
serveCustomer(0);
ok(save.money === m3 + 25, 'upgraded chai pays ₹25');
`);
