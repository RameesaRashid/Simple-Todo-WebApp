// function flatten(array) {

// const flatArray = [];
//   for (let i = 0; i < array.length; i++) {
//     const current = array[i];

//     for (let j = 0; j < current.length; j++) {
//       flatArray.push(current[j]);
//     }
//   }
//   return flatArray;
// }

// console.log(flatten([['and', 'or', ['do', 'it']], ['yes', 'no']]));

function flatten(array) {
  let flatArray = [];

  for (let i = 0; i < array.length; i++) {

    if (Array.isArray(array[i])) {
      const nested = flatten(array[i]);
      
      for (let j = 0; j < nested.length; j++) {
        flatArray.push(nested[j]);
      }
      
    } else {
      flatArray.push(array[i]);
    }
  }

  return flatArray;
}

const input = [['and', 'or', ['do', 'it', ['why', 'when']]], ['yes', 'no'], 2, 4];
console.log(flatten(input)); 