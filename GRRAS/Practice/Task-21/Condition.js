// ============================================================================
// JAVASCRIPT CONDITIONAL STATEMENTS - COMPLETE GUIDE
// ============================================================================

// 1. THE 'if' STATEMENT
// Runs code ONLY if the condition is true.
let battery = 15;

if (battery <= 20) {
  console.log("1. Low battery! Please charge."); // Runs (15 <= 20 is true)
}


// 2. THE 'if...else' STATEMENT
// Runs the first block if true, otherwise runs the 'else' fallback block.
let isLoggedIn = false;

if (isLoggedIn) {
  console.log("2. Welcome back!");
} else {
  console.log("2. Please log in first."); // Runs (isLoggedIn is false)
}


// 3. THE 'if...else if...else' CHAIN
// Tests conditions top-to-bottom and runs ONLY the first matching true block.
let temperature = 32;

if (temperature >= 40) {
  console.log("3. Extreme heat");
} else if (temperature >= 30) {
  console.log("3. Hot weather"); // Runs this and skips the rest
} else if (temperature >= 20) {
  console.log("3. Pleasant weather"); // Skipped
} else {
  console.log("3. Cold weather");
}


// 4. NESTED 'if' STATEMENTS
// Places a secondary check inside a primary check.
let hasTicket = true;
let age = 20;

if (hasTicket) {
  if (age >= 18) {
    console.log("4. Entry allowed."); // Runs both checks
  } else {
    console.log("4. Underage: Guardian required.");
  }
} else {
  console.log("4. Please buy a ticket.");
}


// 5. THE TERNARY OPERATOR (? :)
// Compact one-line if...else that returns a value.
// Syntax: condition ? valueIfTrue : valueIfFalse
let category = age >= 18 ? "Adult" : "Minor";
console.log(`5. Category: ${category}`); // "Adult"


// 6. THE 'switch' STATEMENT
// Compares one value against multiple exact cases using strict equality (===).
let role = "Editor";

switch (role) {
  case "Admin":
    console.log("6. Full access");
    break; // Stops execution from falling through to the next case
  case "Editor":
    console.log("6. Can edit content"); // Matches and runs
    break;
  case "Viewer":
    console.log("6. Read-only access");
    break;
  default:
    console.log("6. Unknown role"); // Runs if no case matches
}


// 7. TRUTHY AND FALSY VALUES
// Falsy values: false, 0, -0, 0n, "", null, undefined, NaN
// Truthy values: Everything else ("0", "hello", [], {}, 42, etc.)
let username = "";

if (username) {
  console.log(`7. Hello, ${username}`);
} else {
  console.log("7. Name cannot be empty"); // Runs because "" is falsy
}


// 8. LOGICAL OPERATORS IN CONDITIONS (&&, ||, !)
let hasID = true;
let isBanned = false;

// && (AND): Both must be true
// || (OR): At least one must be true
// !  (NOT): Reverses true/false
if ((age >= 18 && hasID) && !isBanned) {
  console.log("8. Verification complete: Access granted.");
}