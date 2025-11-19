const chai = require('chai');
let assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

let convertHandler = new ConvertHandler();

suite('Unit Tests', function () {
  test('Whole number input', function () {
    assert.equal(convertHandler.getNum('32L'), 32);
  });

  test('Decimal input', function () {
    assert.equal(convertHandler.getNum('3.5mi'), 3.5);
  });

  test('Fractional input', function () {
    assert.equal(convertHandler.getNum('1/2kg'), 0.5);
  });

  test('Fractional input with decimal', function () {
    assert.equal(convertHandler.getNum('4.5/3lbs'), 1.5);
  });

  test('Double fraction input (invalid number)', function () {
    assert.equal(convertHandler.getNum('3/2/3km'), 'invalid number');
  });

  test('Default numerical input of 1', function () {
    assert.equal(convertHandler.getNum('kg'), 1);
  });

  test('Valid input units', function () {
    const units = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    units.forEach((u) =>
      assert.equal(convertHandler.getUnit('10' + u), u === 'L' ? 'L' : u)
    );
  });

  test('Invalid input unit', function () {
    assert.equal(convertHandler.getUnit('32g'), 'invalid unit');
  });

  test('Return unit for each valid input', function () {
    assert.equal(convertHandler.getReturnUnit('gal'), 'L');
    assert.equal(convertHandler.getReturnUnit('L'), 'gal');
    assert.equal(convertHandler.getReturnUnit('mi'), 'km');
    assert.equal(convertHandler.getReturnUnit('km'), 'mi');
    assert.equal(convertHandler.getReturnUnit('lbs'), 'kg');
    assert.equal(convertHandler.getReturnUnit('kg'), 'lbs');
  });

  test('Spelled-out unit string', function () {
    assert.equal(convertHandler.spellOutUnit('gal'), 'gallons');
    assert.equal(convertHandler.spellOutUnit('L'), 'liters');
    assert.equal(convertHandler.spellOutUnit('mi'), 'miles');
    assert.equal(convertHandler.spellOutUnit('km'), 'kilometers');
    assert.equal(convertHandler.spellOutUnit('lbs'), 'pounds');
    assert.equal(convertHandler.spellOutUnit('kg'), 'kilograms');
  });

  test('Convert gal to L', function () {
    assert.approximately(convertHandler.convert(1, 'gal'), 3.78541, 0.1);
  });

  test('Convert L to gal', function () {
    assert.approximately(convertHandler.convert(1, 'L'), 0.26417, 0.1);
  });

  test('Convert mi to km', function () {
    assert.approximately(convertHandler.convert(1, 'mi'), 1.60934, 0.1);
  });

  test('Convert km to mi', function () {
    assert.approximately(convertHandler.convert(1, 'km'), 0.62137, 0.1);
  });

  test('Convert lbs to kg', function () {
    assert.approximately(convertHandler.convert(1, 'lbs'), 0.45359, 0.1);
  });

  test('Convert kg to lbs', function () {
    assert.approximately(convertHandler.convert(1, 'kg'), 2.20462, 0.1);
  });
});
