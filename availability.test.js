const assert = require('assert');
// Run: node availability.test.js
eval(require('fs').readFileSync(__dirname + "/barbers.js", 'utf8') + ';globalThis.A=availability;globalThis.F=fmtTime;globalThis.H=SHOP_HOURS;globalThis.N=cedarCityNow');
assert.equal(F(9.5), '9:30am'); assert.equal(F(18.5), '6:30pm'); assert.equal(F(13), '1pm'); assert.equal(F(12), '12pm');
assert.equal(A(H, 1, 8).text, 'In today from 9:30am');
assert.equal(A(H, 1, 10).text, 'In the chair now until 6:30pm');
assert.equal(A(H, 1, 19).text, 'Done for today. Back tomorrow at 9:30am');
assert.equal(A(H, 6, 14).text, 'Done for today. Back Monday at 9:30am');
assert.equal(A(H, 0, 10).text, 'Off today. Back tomorrow at 9:30am');
assert.equal(A([null,null,null,null,null,null,null], 2, 10).text, 'Not taking clients right now');
const n = N(); assert(n.day >= 0 && n.day < 7 && n.hour >= 0 && n.hour < 24);
console.log('availability tests pass', n);
