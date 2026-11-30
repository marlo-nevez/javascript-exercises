const removeFromArray = function (array, ...argument) {
    return array.filter(item => !argument.includes(item))
};
console.log(removeFromArray([1, 2, 3, 4], 3, 2, 1));
// Do not edit below this line
module.exports = removeFromArray;
