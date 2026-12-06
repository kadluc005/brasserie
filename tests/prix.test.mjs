import assert from 'node:assert/strict';
import test from 'node:test';
import { calculerTotal } from '../src/prix.mjs';

for (const [quantite, attendu] of [[4, 4000], [5, 5000], [6, 6000]]) {
  test(`${quantite} billets coûtent ${attendu} FCFA`, () => {
    assert.equal(calculerTotal(quantite), attendu);
  });
}
