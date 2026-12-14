function printDiamond(n) {
  // Upper half (pyramid)
  for (let i = 1; i <= n; i++) {
    let row = "";
    // Add leading spaces
    for (let j = 1; j <= n - i; j++) {
      row += " ";
    }
    // Add stars
    for (let k = 1; k <= 2 * i - 1; k++) {
      row += "*";
    }
    console.log(row);
  }

  // Lower half (inverted pyramid)
  for (let i = n - 1; i >= 1; i--) {
    let row = "";
    // Add leading spaces
    for (let j = 1; j <= n - i; j++) {
      row += " ";
    }
    // Add stars
    for (let k = 1; k <= 2 * i - 1; k++) {
      row += "*";
    }
    console.log(row);
  }
}

printDiamond(5);
