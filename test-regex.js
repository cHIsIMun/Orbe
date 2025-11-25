// Test regex patterns for complement detection

const expr = "(A'·C'·(B'+B))+(A·B'·C)";

console.log("Testing expression:", expr);
console.log("");

// Test 1: Pattern for (B'+B)
const pattern1 = /\(([A-Z])'\+\1\)/g;
console.log("Pattern 1: /\\(([A-Z])'\\+\\1\\)/g");
console.log("Should match: (B'+B)");
console.log("Test result:", pattern1.test(expr));
pattern1.lastIndex = 0; // Reset regex
console.log("Matches found:", expr.match(pattern1));
console.log("");

// Test 2: Pattern for (B+B')
const pattern2 = /\(([A-Z])\+\1'\)/g;
console.log("Pattern 2: /\\(([A-Z])\\+\\1'\\)/g");
console.log("Should match: (B+B')");
console.log("Test result:", pattern2.test(expr));
pattern2.lastIndex = 0;
console.log("Matches found:", expr.match(pattern2));
console.log("");

// Test 3: NEW Pattern for X·(Y'+Y)
const pattern3 = /([A-Z]'?(?:·[A-Z]'?)*)·\(([A-Z])'\+\2\)/g;
console.log("Pattern 3: /([A-Z]'?(?:·[A-Z]'?)*)·\\(([A-Z])'\\+\\2\\)/g");
console.log("Should match: A'·C'·(B'+B) and extract A'·C'");
console.log("Test result:", pattern3.test(expr));
pattern3.lastIndex = 0;
const match3 = expr.match(pattern3);
console.log("Matches found:", match3);
if (match3) {
  const fullPattern = /([A-Z]'?(?:·[A-Z]'?)*)·\(([A-Z])'\+\2\)/;
  const result = expr.match(fullPattern);
  console.log("Captured groups:", result);
  console.log("Group 1 (X):", result?.[1]);
  console.log("Group 2 (Y):", result?.[2]);
}
console.log("");

// Test 4: Check if the pattern exists in the string
console.log("Does string contain (B'+B)?", expr.includes("(B'+B)"));
console.log("Does string contain A'·C'·(B'+B)?", expr.includes("A'·C'·(B'+B)"));
