// Test the EXACT expression after step 1

const expr = "(A'·C'·(B'+B))+(A·B'·C)";

console.log("Testing expression:", expr);
console.log("");

// Pattern 1: With outer parentheses (X·(Y'+Y))
const pattern1 = /\(([A-Z]'?(?:·[A-Z]'?)*)·\(([A-Z])'\+\2\)\)/g;
console.log("Pattern 1: With outer parens - /\\(([A-Z]'?(?:·[A-Z]'?)*)·\\(([A-Z])'\\+\\2\\)\\)/g");
console.log("Should match: (A'·C'·(B'+B))");
console.log("Test result:", pattern1.test(expr));
pattern1.lastIndex = 0;
const match1 = expr.match(pattern1);
console.log("Matches found:", match1);
if (match1) {
  const fullPattern1 = /\(([A-Z]'?(?:·[A-Z]'?)*)·\(([A-Z])'\+\2\)\)/;
  const result1 = expr.match(fullPattern1);
  console.log("Would replace with: ($1) =", `(${result1[1]})`);
}
console.log("");

// Pattern 2: Without outer parentheses X·(Y'+Y)
const pattern2 = /([A-Z]'?(?:·[A-Z]'?)*)·\(([A-Z])'\+\2\)/g;
console.log("Pattern 2: Without outer parens - /([A-Z]'?(?:·[A-Z]'?)*)·\\(([A-Z])'\\+\\2\\)/g");
console.log("Should match: A'·C'·(B'+B)");
console.log("Test result:", pattern2.test(expr));
pattern2.lastIndex = 0;
const match2 = expr.match(pattern2);
console.log("Matches found:", match2);
if (match2) {
  const fullPattern2 = /([A-Z]'?(?:·[A-Z]'?)*)·\(([A-Z])'\+\2\)/;
  const result2 = expr.match(fullPattern2);
  console.log("Would replace with: $1 =", result2[1]);
}
console.log("");

// Let's check what the regex is actually capturing
console.log("Manual check:");
console.log("Looking for pattern: (A'·C'·(B'+B))");
console.log("Does it start with (?", expr.startsWith("("));
console.log("First char:", expr[0]);
console.log("Substring to check:", expr.substring(0, 17));
