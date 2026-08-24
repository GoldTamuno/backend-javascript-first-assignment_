/* 6. For each value below, print the value and its type using typeof:

3.14
'Lucy'
true
null
undefined
Symbol('Lucy')
{ name: 'Lucy' }
['Lucy', 'Tom']
*/

console.log(3.14, typeof(3.14)) // number
console.log('Lucy', typeof('Lucy')) // string
console.log(true, typeof(true)) // boolean
console.log(null, typeof(null)) // object
console.log(undefined, typeof(undefined)) // undefined
console.log(Symbol('Lucy'), typeof(Symbol('Lucy'))) // symbol
console.log({name: 'Lucy'}, typeof({name: 'Lucy'})) // object
console.log(['Lucy', 'Tom'], typeof(['Lucy', 'Tom'])) // object


