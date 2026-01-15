const Array = [1, 2, [3, 4, [5, 6]], 7, [8, 9], 10, 11];
const flatArray = Array.flat(2);
const flatArray2 = Array.flat(1)
const flatArray3 = Array.flat(3);
console.log(flatArray);
console.log(flatArray2);
console.log(flatArray3);


const Array2 = ['a', 'b', ['c', 'd', ['e', 'f']], 'g', ['h', 'i'], 'j', 'k'];
const flatArray1 = Array2.flat(1);
console.log(flatArray1);


export default flatArray;
