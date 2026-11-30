const sumAll = function (num1, num2) {
      if (
      num1 < 0 ||
      num2 < 0 ||
      !Number.isInteger(num1) ||
      !Number.isInteger(num2)
    )
      return "ERROR"
  const inicio = Math.min(num1, num2);
  const fim = Math.max(num1, num2);
  let numAtual = 0;
  for (let i = inicio; i <= fim; i++) {
    numAtual += i;
  }
  return numAtual;
};

// Do not edit below this line
module.exports = sumAll;
