/* 3. Predict the output, then run the code. In one or two sentences, explain why var and let behave differently here.

console.log(pet);
var pet = 'lucy';

console.log(animal);
let animal = 'tom';*/

// To use console .log before a variable with var key word
console.log(pet); // outputs undefined
var pet = 'lucy'; 


// To use console .log before a variable with let key word
//console.log(animal); // outputs reference error
//let animal = 'tom'

//Explanation: var returns undefined when accessed before its declaration because it is hoisted and initialized with undefined. let is also hoisted, but it is not initialized until its declaration is reached, so accessing it before then throws a ReferenceError.