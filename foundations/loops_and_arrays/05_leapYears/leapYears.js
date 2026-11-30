const leapYears = function (ano) {
  if(ano % 100 === 0 && ano % 400 === 0){
    return true
  } else if(ano % 4 === 0 && ano % 100 !== 0){
    return true
  }else{
    return false
  }
};
console.log(leapYears(1600));
console.log(leapYears(700));

// Do not edit below this line
module.exports = leapYears;
