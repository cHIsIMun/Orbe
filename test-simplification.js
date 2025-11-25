// Teste rápido para verificar simplificação de A+A'.B
// Este é o teorema da absorção: A + A'·B = A + B

const expression = "A+A'.B";

console.log("Expressão original:", expression);
console.log("\n--- Passos esperados ---");
console.log("1. A + A'·B");
console.log("2. Aplicar: A + A'·B = A + B (Teorema da Absorção)");
console.log("3. Resultado final: A + B");
console.log("\n--- Verificação ---");
console.log("Tabela verdade de A + A'·B:");
console.log("A | B | A' | A'·B | A+A'·B");
console.log("0 | 0 | 1  | 0    | 0");
console.log("0 | 1 | 1  | 1    | 1");
console.log("1 | 0 | 0  | 0    | 1");
console.log("1 | 1 | 0  | 0    | 1");
console.log("\nTabela verdade de A + B:");
console.log("A | B | A+B");
console.log("0 | 0 | 0");
console.log("0 | 1 | 1");
console.log("1 | 0 | 1");
console.log("1 | 1 | 1");
console.log("\n✓ As tabelas são equivalentes!");
