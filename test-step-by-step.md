# Teste de Simplificação Passo a Passo

## Expressão: `A'·B'·C' + A'·B·C' + A·B'·C`

### Passo 1: Fatoração
```
Input:  (A'·B'·C') + (A'·B·C') + (A·B'·C)
Output: (A'·C'·(B'+B)) + (A·B'·C)
```
✓ Funcionou!

### Passo 2: Complemento em parênteses
```
Input:  (A'·C'·(B'+B)) + (A·B'·C)
Regra:  (B'+B) → 1
Output: (A'·C'·1) + (A·B'·C)
```
❓ Precisa detectar (B'+B)

### Passo 3: Remover parênteses de (1)
```
Input:  (A'·C'·(1)) + (A·B'·C)
Regra:  (1) → 1
Output: (A'·C'·1) + (A·B'·C)
```

### Passo 4: Identidade X·1 = X
```
Input:  (A'·C'·1) + (A·B'·C)
Regra:  A'·C'·1 → A'·C'
Output: (A'·C') + (A·B'·C)
```

### Passo 5: Remover parênteses desnecessários
```
Input:  (A'·C') + (A·B'·C)
Output: A'·C' + A·B'·C
```

## Mudanças implementadas:

1. ✅ Movi complemento em parênteses para PRIMEIRO na lista
2. ✅ Adicionei regra para remover `(1)` → `1`
3. ✅ Melhorei regras de identidade `X·1 = X`
4. ✅ Adicionei `trySimplifyNestedOperations` para operações aninhadas

## Teste no navegador:
http://localhost:5175/boolean-logic
