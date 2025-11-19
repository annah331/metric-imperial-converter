function ConvertHandler() {
  this.getNum = function (input) {
    if (!input) return 1;

    const regex = /^[\d/.]+/;
    const numStr = input.match(regex) ? input.match(regex)[0] : '';

    if (!numStr) return 1;

    if (numStr.split('/').length > 2) return 'invalid number';

    try {
      return eval(numStr);
    } catch (e) {
      return 'invalid number';
    }
  };

  this.getUnit = function (input) {
    const units = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];
    const regex = /[a-zA-Z]+$/;
    const unit = input.match(regex) ? input.match(regex)[0].toLowerCase() : '';
    if (unit === 'l') return 'L';
    if (units.includes(unit)) return unit;
    return 'invalid unit';
  };

  this.getReturnUnit = function (initUnit) {
    const map = {
      gal: 'L',
      l: 'gal',
      mi: 'km',
      km: 'mi',
      lbs: 'kg',
      kg: 'lbs',
    };
    return map[initUnit.toLowerCase()] || 'invalid unit';
  };

  this.spellOutUnit = function (unit) {
    const map = {
      gal: 'gallons',
      L: 'liters',
      mi: 'miles',
      km: 'kilometers',
      lbs: 'pounds',
      kg: 'kilograms',
    };
    return map[unit] || 'invalid unit';
  };

  this.convert = function (initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;

    let result;
    switch (initUnit.toLowerCase()) {
      case 'gal':
        result = initNum * galToL;
        break;
      case 'l':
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
        result = 'invalid unit';
    }

    return typeof result === 'number' ? Math.round(result * 1e5) / 1e5 : result;
  };

  this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    const initUnitStr = this.spellOutUnit(initUnit);
    const returnUnitStr = this.spellOutUnit(returnUnit);
    return `${initNum} ${initUnitStr} converts to ${returnNum} ${returnUnitStr}`;
  };
}

module.exports = ConvertHandler;
