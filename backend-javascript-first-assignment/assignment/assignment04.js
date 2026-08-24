/*4. Write two short examples:

a local variable inside a function called animalName
a global variable that the same function can still print
Call the function and show both results.*/


// For Global variable
let animal = "Rabbit";

function animalName() {
    // For Local variable
    let localAnimal = "Lucy";

    console.log("Global variable:", animal);
    console.log("Local variable:", localAnimal);
}

// Call the function
animalName();