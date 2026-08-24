/* 12. Create an array called bunnies with six bunny names.

Add Mario to the end
Add Luigi to the beginning
Remove Lucy from the array (use whatever method you like, as long as Lucy is gone)
Print the final array.*/

const bunnies = ['Lucy', 'Tom', 'Molly', 'Bella', 'Daisy', 'Oliver'];

// Add Mario to the end
bunnies.push('Mario');

// Add Luigi to the beginning
bunnies.unshift('Luigi');

// Remove Lucy
bunnies.splice(2, 1);

console.log(bunnies);