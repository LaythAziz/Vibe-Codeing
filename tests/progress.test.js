const test = require('node:test');
const assert = require('node:assert/strict');
const { isAcademyComplete } = require('../progress.js');

test('academy is complete only when every lesson is completed', () => {
  assert.equal(isAcademyComplete([1, 2, 3], [1, 2, 3]), true);
  assert.equal(isAcademyComplete([1, 2], [1, 2, 3]), false);
});

test('an empty curriculum is not treated as a graduation', () => {
  assert.equal(isAcademyComplete([], []), false);
});

test('duplicate completion ids do not affect graduation', () => {
  assert.equal(isAcademyComplete([1, 1, 2], [1, 2]), true);
});
