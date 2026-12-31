const test = require('node:test');
const assert = require('node:assert/strict');

test('01 Return the Sum of Two Numbers', () => {
  const solve = require('./solutions/01-addition.js');
  assert.deepEqual(solve(3, 2), 5);
  assert.deepEqual(solve(-3, -6), -9);
});

test('02 Return the Next Number from the Integer Passed', () => {
  const solve = require('./solutions/02-addition.js');
  assert.deepEqual(solve(0), 1);
  assert.deepEqual(solve(-3), -2);
});

test('03 Return Something to Me!', () => {
  const solve = require('./solutions/03-giveMeSomething.js');
  assert.deepEqual(solve("nice"), "something nice");
  assert.deepEqual(solve("something"), "something something");
});

test('04 Is the Number Less than or Equal to Zero?', () => {
  const solve = require('./solutions/04-lessThanOrEqualToZero.js');
  assert.deepEqual(solve(0), true);
  assert.deepEqual(solve(-5), true);
  assert.deepEqual(solve(1), false);
});

test('05 Are the Sum of Digits in the Numbers Equal?', () => {
  const solve = require('./solutions/05-isEqual.js');
  assert.deepEqual(solve([105,42]), true);
  assert.deepEqual(solve([21,35]), false);
  assert.deepEqual(solve([0,0]), true);
});

test('06 Maximum Edge of a Triangle', () => {
  const solve = require('./solutions/06-nextEdge.js');
  assert.deepEqual(solve(8, 10), 17);
  assert.deepEqual(solve(1, 1), 1);
});

test('07 Football Points', () => {
  const solve = require('./solutions/07-footballPoints.js');
  assert.deepEqual(solve(3, 4, 2), 13);
  assert.deepEqual(solve(0, 0, 9), 0);
});

test('08 Return the First and Last Elements in an Array', () => {
  const solve = require('./solutions/08-firstLast.js');
  assert.deepEqual(solve([1,2,3]), [1,3]);
  assert.deepEqual(solve(["a"]), ["a","a"]);
});

test('09 How Many Vowels?', () => {
  const solve = require('./solutions/09-countVowels.js');
  assert.deepEqual(solve("Celebration"), 5);
  assert.deepEqual(solve("rhythm"), 0);
  assert.deepEqual(solve("AEIOU"), 5);
});

test('10 Power of Two', () => {
  const solve = require('./solutions/10-powerOfTwo.js');
  assert.deepEqual(solve(1), true);
  assert.deepEqual(solve(32), true);
  assert.deepEqual(solve(0), false);
  assert.deepEqual(solve(-7), false);
  assert.deepEqual(solve(18), false);
});

test('11 Find the Smallest and Biggest Numbers', () => {
  const solve = require('./solutions/11-minMax.js');
  assert.deepEqual(solve([-2,0,4]), [-2,4]);
  assert.deepEqual(solve([7]), [7,7]);
});

test('12 Seven Boom!', () => {
  const solve = require('./solutions/12-sevenBoom.js');
  assert.deepEqual(solve([2,55,97]), "Boom!");
  assert.deepEqual(solve([8,6,33]), "there is no 7 in the array");
});

test('13 Reverse an Array', () => {
  const solve = require('./solutions/13-reverse.js');
  assert.deepEqual(solve([1,2,3]), [3,2,1]);
  assert.deepEqual(solve([]), []);
});

test('14 Remove Duplicates from an Array', () => {
  const solve = require('./solutions/14-removeDups.js');
  assert.deepEqual(solve([1,0,1,0]), [1,0]);
  assert.deepEqual(solve(["a","b","a"]), ["a","b"]);
});

test('15 Find the Largest Even Number', () => {
  const solve = require('./solutions/15-largestEven.js');
  assert.deepEqual(solve([3,7,10]), 10);
  assert.deepEqual(solve([1,3]), -1);
  assert.deepEqual(solve([0,19]), 0);
  assert.deepEqual(solve([-8,-2]), -2);
});

test('08b Return the Last Element in an Array', () => {
  const solve = require('./solutions/08b-getLastItem.js');
  assert.deepEqual(solve([1,2,3]), 3);
  assert.deepEqual(solve(["a",false]), false);
});
