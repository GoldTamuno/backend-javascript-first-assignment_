/*
24. Write sumBunnies(blackBunnies, whiteBunnies) so that it throws an error if either argument is not a number. Wrap a call to sumBunnies(10, 'twenty') in try / catch and print the error message.
*/

function sumBunnies(blackBunnies, whiteBunnies) {
  if (typeof blackBunnies !== 'number' || typeof whiteBunnies !== 'number') {
    throw new Error('Both arguments must be numbers.');
  }
  return blackBunnies + whiteBunnies;
}

try {
  sumBunnies(10, 'twenty');
} catch (error) {
  console.log(error.message);
}