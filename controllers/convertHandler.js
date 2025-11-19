function ConvertHandler() {
  // Parse the number from input
  this.getNum = function (input) {
    let result;
    let num = input.match(/^[\d/.]+/); // match digits, dots, slash at start

    if (!num) return 1; // default if no number provided

    try {
      if (num[0].includes('/')) {
        const nums = num[0].split('/');
        if (nums.length > 2) return 'invalid number';
        result = parseFloat(nums[0]) / parseFloat(nums[1]);
      } else {
        result = parseFloat(num[0]);
      }
    } catch {
      return 'invalid number';
    }

    return isNaN(result) ? 'invalid number' : result;
  };

  // Parse the unit from input
  this.getUnit = function (input) {
    let unit = input.match(/[a-zA-Z]+$/); // get letters at end
    if (!unit) return 'invalid unit';

    let lowerUnit = unit[0].toLowerCase();
    const validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];

    if (lowerUnit === 'l') lowerUnit = 'L'; // special case for liters

    if (!validUnits.includes(lowerUnit.toLowerCase())) return 'invalid unit';
    return lowerUnit;
  };

  // Return the corresponding converted unit
  this.getReturnUnit = function (initUnit) {
    const map = {
      gal: 'L',
      L: 'gal',
      mi: 'km',
      km: 'mi',
      lbs: 'kg',
      kg: 'lbs',
    };
    return map[initUnit];
  };

  // Spell out units for string output
  this.spellOutUnit = function (unit) {
    const map = {
      gal: 'gallons',
      L: 'liters',
      mi: 'miles',
      km: 'kilometers',
      lbs: 'pounds',
      kg: 'kilograms',
    };
    return map[unit];
  };

  // Perform conversion
  this.convert = function (initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;

    switch (initUnit) {
      case 'gal':
        result = initNum * galToL;
        break;
      case 'L':
        result = initNum / galToL;
        break;
      case 'lbs':
        result = initNum * lbsToKg;
        break;
      case 'kg':
        result = initNum / lbsToKg;
        break;
      case 'mi':
        result = initNum * miToKm;
        break;
      case 'km':
        result = initNum / miToKm;
        break;
      default:
        result = null;
    }

    return parseFloat(result.toFixed(5));
  };

  // Return a descriptive string
  this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    const initUnitStr = this.spellOutUnit(initUnit);
    const returnUnitStr = this.spellOutUnit(returnUnit);
    return `${initNum} ${initUnitStr} converts to ${returnNum} ${returnUnitStr}`;
  };
}

module.exports = ConvertHandler;
