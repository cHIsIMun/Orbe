// Teste de fatoração
console.log("=== TESTES DE SIMPLIFICAÇÃO ===\n");

console.log("1. A'·B' + A'·B");
console.log("   Fatores comuns: A'");
console.log("   Fatores restantes: B' e B (complementos!)");
console.log("   A'·(B' + B) = A'·1 = A'");
console.log("   ✓ Resultado esperado: A'\n");

console.log("2. A'·B'·C' + A'·B·C' + A·B'·C");
console.log("   Passo 1: Primeiros 2 termos");
console.log("     Fatores comuns: A', C'");
console.log("     Fatores restantes: B' e B (complementos!)");
console.log("     A'·C'·(B' + B) = A'·C'·1 = A'·C'");
console.log("   Passo 2: A'·C' + A·B'·C");
console.log("     Não há mais simplificação possível");
console.log("   ✓ Resultado esperado: A'·C' + A·B'·C\n");

console.log("3. A + A·B");
console.log("   Absorção: A + A·B = A");
console.log("   ✓ Resultado esperado: A\n");

console.log("4. A + A'·B");
console.log("   Absorção com complemento: A + A'·B = A + B");
console.log("   ✓ Resultado esperado: A+B\n");

console.log("Teste no navegador: http://localhost:5175/boolean-logic");
