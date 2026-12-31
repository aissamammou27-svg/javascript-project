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

test('16 Tower of Hanoi', () => {
  const solve = require('./solutions/16-towerHanoi.js');
  assert.equal(solve(0), 0);
  assert.equal(solve(3), 7);
  assert.equal(solve(10), 1023);
});

test('17 How Much is True?', () => {
  const solve = require('./solutions/17-countTrue.js');
  assert.equal(solve([]), 0);
  assert.equal(solve([true, false, true]), 2);
});

test('18 Number of Boomerangs', () => {
  const solve = require('./solutions/18-countBoomerangs.js');
  assert.equal(solve([2, 1, 2, 1, 2]), 3);
  assert.equal(solve([1, 1, 1]), 0);
  assert.equal(solve([]), 0);
});

test('19 A Redundant Function', () => {
  const solve = require('./solutions/19-redundant.js');
  assert.equal(solve('pear')(), 'pear');
  assert.equal(solve('')(), '');
});

test('20 Oddish vs. Evenish', () => {
  const solve = require('./solutions/20-oddishOrEvenish.js');
  assert.equal(solve(121), 'Evenish');
  assert.equal(solve(12), 'Oddish');
});

test('21 Right Shift by Division', () => {
  const solve = require('./solutions/21-shiftToRight.js');
  assert.equal(solve(-5, 1), -3);
  assert.equal(solve(80, 3), 10);
  assert.equal(solve(7, 0), 7);
});

test('22 Length of a Nested Array', () => {
  const solve = require('./solutions/22-getLength.js');
  assert.equal(solve([1, [2, [3]], []]), 3);
  assert.equal(solve([[], []]), 0);
});

test('23 Find Number of Digits in Number', () => {
  const solve = require('./solutions/23-num_of_digits.js');
  assert.equal(solve(0), 1);
  assert.equal(solve(-1234), 4);
  assert.equal(solve(1000), 4);
});

test('24 Numbers in Strings', () => {
  const solve = require('./solutions/24-numInStr.js');
  assert.deepEqual(solve(['a 1', ' ', '0', 'abc']), ['a 1', '0']);
  assert.deepEqual(solve(['abc', '']), []);

});

test('25 Positive Dominant', () => {
  const solve = require('./solutions/25-isPositiveDominant.js');
  assert.equal(solve([1, 1, 1, -3, -4]), false);
  assert.equal(solve([5, 0]), true);
  assert.equal(solve([-1, 1, 0]), false);
  assert.equal(solve([2, 3, -1]), true);
});


test('26 Image Manipulation: Invert (Part 1)', () => {
  const solve = require('./solutions/26-invert.js');
  assert.deepEqual(solve([[[-1, 255, 300], [0, 100, 20]]]), [[[255, 0, 0], [255, 155, 235]]]);
  assert.deepEqual(solve([]), []);
});

test('27 How Many Days Between Two Dates', () => {
  const solve = require('./solutions/27-getDays.js');
  assert.equal(solve(new Date(2024, 1, 28), new Date(2024, 2, 1)), 2);
  assert.equal(solve(new Date(2025, 11, 31), new Date(2026, 0, 1)), 1);
});

test('28 Get Notes Distribution', () => {
  const solve = require('./solutions/28-getNotesDistribution.js');
  assert.deepEqual(solve([{ notes: [1, 2, 6] }, { notes: [2, 5, 0, 1.5] }]), {1: 1, 2: 2, 5: 1});
  assert.deepEqual(solve([]), {});
});

test('29 Mutations Only: Zeroes to the End', () => {
  const solve = require('./solutions/29-zeroesToEnd.js');
  const values = [0, 4, 0, -1, 4];
  assert.strictEqual(solve(values), values);
  assert.deepEqual(values, [4, -1, 4, 0, 0]);
});

test('30 Case and Index Inverter', () => {
  const solve = require('./solutions/30-invert.js');
  assert.equal(solve('aB CD'), 'dc bA');
  assert.equal(solve('step on NO PETS'), 'step on NO PETS');
});

test('31 Headline Hash Tags', () => {
  const solve = require('./solutions/31-getHashTags.js');
  assert.deepEqual(solve('Four, five cats sleep!'), ['#sleep', '#four', '#five']);
  assert.deepEqual(solve('One Day'), ['#one', '#day']);
});

test('32 All Pairs that Sum to Target', () => {
  const solve = require('./solutions/32-allPairs.js');
  assert.deepEqual(solve([4, 5, 1, 3, 6, 8], 9), [[1, 8], [3, 6], [4, 5]]);
  assert.deepEqual(solve([3], 6), []);
  assert.deepEqual(solve([3, 3], 6), [[3, 3]]);
});

test('33 Calculate the Total Price of Groceries', () => {
  const solve = require('./solutions/33-getTotalPrice.js');
  assert.equal(solve([{ quantity: 1, price: 0.1 }, { quantity: 1, price: 0.2 }]), 0.3);
  assert.equal(solve([{ quantity: 12, price: 0.1 }]), 1.2);
  assert.equal(solve([]), 0);
});

test('34 Track the Robot (Part 2)', () => {
  const solve = require('./solutions/34-trackRobot.js');
  assert.deepEqual(solve(20, 30, 10, 40), [-10, 10]);
  assert.deepEqual(solve(3, 2, 1, 4, 5), [-2, 7]);
});

test('35 Shuffled Properly?', () => {
  const solve = require('./solutions/35-isShuffledWell.js');
  assert.equal(solve([1, 3, 5, 7, 9, 2, 4, 6, 8, 10]), true);
  assert.equal(solve([5, 2, 3, 4]), false);
  assert.equal(solve([5, 4, 3]), false);
});

test('36 Even vs. Odds', () => {
  const solve = require('./solutions/36-availableSpots.js');
  assert.equal(solve([0, 4, 6], 1), 0);
  assert.equal(solve([2, -3, 2, 4], 1), 2);
});

test('37 Reverse the Odd Length Words', () => {
  const solve = require('./solutions/37-reverseOdd.js');
  assert.equal(solve('one four seven'), 'eno four neves');
  assert.equal(solve('go home'), 'go home');
});

test('38 Find the Lowest Neighbor of a 2D Array Element', () => {
  const solve = require('./solutions/38-lowestElement.js');
  const grid = [[2, 4, 6], [5, 1, 3], [9, 8, -2]];
  assert.equal(solve(grid, 0, 0), 1);
  assert.equal(solve(grid, 2, 2), -2);
});

test('39 Ungroup Data in an Object', () => {
  const solve = require('./solutions/39-ungroupStudents.js');
  assert.deepEqual(solve([{teacher: 'A', data: [{age: 3}, {age: 4}]}]),
    [{teacher: 'A', age: 3}, {teacher: 'A', age: 4}]);
  assert.deepEqual(solve([{teacher: 'B', data: []}]), []);
});

test('40 Validating a Set in the Set Game', () => {
  const solve = require('./solutions/40-isSet.js');
  const cards = [1, 2, 3].map(number => ({number, color: 'red', shade: 'full', shape: 'oval'}));
  assert.equal(solve(cards), true);
  cards[0].color = 'green';
  assert.equal(solve(cards), false);
});

test('41 Pandigital Numbers', () => {
  const solve = require('./solutions/41-isPandigital.js');
  assert.equal(solve(10234567890), true);
  assert.equal(solve(1234567899), false);
});

test('42 Rearrange the Sentence', () => {
  const solve = require('./solutions/42-rearrange.js');
  assert.equal(solve('is2 Thi1s T4est 3a'), 'This is a Test');
  assert.equal(solve(' '), '');
});

test('43 Does the Triangle Fit into the Triangular Hole?', () => {
  const solve = require('./solutions/43-doesTriangleFit.js');
  assert.equal(solve([3, 4, 5], [5, 3, 4]), true);
  assert.equal(solve([1, 2, 3], [3, 4, 5]), false);
  assert.equal(solve([4, 4, 4], [2, 2, 2]), false);
});

test('44 Amount of Unique Fractions', () => {
  const solve = require('./solutions/44-uniqueFract.js');
  assert.equal(solve(), 13.5);
});

test('45 Frequency Distribution', () => {
  const solve = require('./solutions/45-getFrequencies.js');
  assert.deepEqual(solve(['a', 'a', 'b']), {a: 2, b: 1});
  assert.deepEqual(solve([]), {});
});

test('46 Mastermind', () => {
  const solve = require('./solutions/46-guessScore.js');
  assert.deepEqual(solve('1123', '1211'), {black: 1, white: 2});
  assert.deepEqual(solve('1111', '1111'), {black: 4, white: 0});
});

test('47 Regular Expression Matching', () => {
  const solve = require('./solutions/47-isMatch.js');
  assert.equal(solve('', 'a*b*'), true);
  assert.equal(solve('aab', 'c*a*b'), true);
  assert.equal(solve('aa', 'a'), false);
  assert.equal(solve('abc', '.*c'), true);
  assert.equal(solve('abc', '.*d'), false);
});
