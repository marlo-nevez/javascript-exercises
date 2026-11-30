const convertToCelsius = function(valor) {
  const convert = (valor - 32) * 5/9
  return parseFloat(convert.toFixed(1))
};

const convertToFahrenheit = function(valor) {
  const convert = (valor * 9/5) + 32
  return parseFloat(convert.toFixed(1))
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
