// ============================================================================

// JAVASCRIPT LOOPS - COMPLETE GUIDE

// ============================================================================



// 1. THE STANDARD 'for' LOOP

// Runs a block of code a known number of times using a counter.
// how many time to run the code 
// Syntax: for (initialization; condition; afterthought)

for (let i = 0; i < 5; i++) {

  console.log(`1. Iteration number: ${i}`); // Runs 0, 1, 2, 3, 4

}





// 2. THE 'while' LOOP

// Checks the condition BEFORE running; runs while condition remains true.

let fuel = 3;



while (fuel > 0) {

  console.log(`2. Driving... Fuel remaining: ${fuel}`); // Runs for 3, 2, 1

  fuel--; // Decrement to prevent an infinite loop

}





// 3. THE 'do...while' LOOP

// Runs the code block AT LEAST ONCE before checking the condition.

let attempts = 0;



do {

  attempts++;

  console.log(`3. Connection attempt #${attempts}`); // Runs once (#1)

} while (attempts < 0); // Condition is false, so it stops after first run





// 4. THE 'for...of' LOOP

// Loops directly over the VALUES of iterables (Arrays, Strings, Sets, Maps).

const colors = ["Red", "Green", "Blue"];



for (const color of colors) {

  console.log(`4. Color: ${color}`); // "Red", "Green", "Blue"

}



// Also iterates character by character over strings

for (const char of "JS") {

  console.log(`4. Char: ${char}`); // "J", "S"

}





// 5. THE 'for...in' LOOP

// Loops over the ENUMERABLE KEYS (property names) of an Object.

const user = {

  name: "Aarav",

  role: "Developer",

  active: true

};



for (const key in user) {

  console.log(`5. ${key}: ${user[key]}`); // Accesses key and its value

}





// 6. THE 'for await...of' LOOP

// Loops over asynchronous Promises/streams in strict sequential order.

const fetchItem = (item, ms) =>

  new Promise(resolve => setTimeout(() => resolve(item), ms));



async function processQueue() {

  const tasks = [

    fetchItem("Task 1", 300),

    fetchItem("Task 2", 100)

  ];



  // Pauses at each step until the current Promise resolves

  for await (const result of tasks) {

    console.log(`6. Completed: ${result}`); // "Task 1", then "Task 2"

  }

}



processQueue();





// 7. LOOP CONTROL STATEMENTS ('break' and 'continue')

// 'continue' skips the current iteration; 'break' exits the loop completely.

for (let i = 1; i <= 5; i++) {

  if (i === 2) {

    continue; // Skips 2 and jumps to i = 3

  }

  if (i === 4) {

    break; // Terminates loop completely at 4

  }

  console.log(`7. Number: ${i}`); // Outputs 1, 3

}





// 8. ARRAY ITERATION METHODS (forEach, map, filter)

// Functional alternatives to standard loops (break/continue do not work here).

const prices = [10, 20, 30];



// forEach(): Executes a function for each element (returns undefined)

prices.forEach((price, index) => {

  console.log(`8. Item ${index}: $${price}`);

});



// map(): Transforms every element and returns a NEW array

const taxedPrices = prices.map(price => price * 1.1);

console.log("8. Taxed:", taxedPrices); // [11, 22, 33]



// filter(): Returns a NEW array with elements that pass the test

const expensive = prices.filter(price => price > 15);

console.log("8. Expensive:", expensive); // [20, 30]