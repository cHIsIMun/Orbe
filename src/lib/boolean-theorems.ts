import type { BooleanTheorem } from '@/types/boolean';

// Comprehensive collection of Boolean Algebra theorems
export const BOOLEAN_THEOREMS: BooleanTheorem[] = [
  // IDENTITY LAWS
  {
    id: 'identity-or',
    name: 'Lei da Identidade (OR)',
    category: 'identity',
    formula: {
      left: 'A + 0',
      right: 'A',
    },
    description: 'Qualquer variável OR com 0 resulta na própria variável',
    example: {
      before: 'X + 0',
      after: 'X',
      explanation: 'O OR com falso não altera o valor',
    },
  },
  {
    id: 'identity-and',
    name: 'Lei da Identidade (AND)',
    category: 'identity',
    formula: {
      left: 'A · 1',
      right: 'A',
    },
    description: 'Qualquer variável AND com 1 resulta na própria variável',
    example: {
      before: 'Y · 1',
      after: 'Y',
      explanation: 'O AND com verdadeiro não altera o valor',
    },
  },
  
  // NULL LAWS
  {
    id: 'null-or',
    name: 'Lei do Nulo (OR)',
    category: 'null',
    formula: {
      left: 'A + 1',
      right: '1',
    },
    description: 'Qualquer variável OR com 1 resulta em 1',
    example: {
      before: 'X + 1',
      after: '1',
      explanation: 'OR com verdadeiro sempre resulta em verdadeiro',
    },
  },
  {
    id: 'null-and',
    name: 'Lei do Nulo (AND)',
    category: 'null',
    formula: {
      left: 'A · 0',
      right: '0',
    },
    description: 'Qualquer variável AND com 0 resulta em 0',
    example: {
      before: 'Y · 0',
      after: '0',
      explanation: 'AND com falso sempre resulta em falso',
    },
  },

  // IDEMPOTENT LAWS
  {
    id: 'idempotent-or',
    name: 'Lei da Idempotência (OR)',
    category: 'idempotent',
    formula: {
      left: 'A + A',
      right: 'A',
    },
    description: 'Uma variável OR com ela mesma resulta na própria variável',
    example: {
      before: 'X + X',
      after: 'X',
      explanation: 'Duplicatas são redundantes no OR',
    },
  },
  {
    id: 'idempotent-and',
    name: 'Lei da Idempotência (AND)',
    category: 'idempotent',
    formula: {
      left: 'A · A',
      right: 'A',
    },
    description: 'Uma variável AND com ela mesma resulta na própria variável',
    example: {
      before: 'Y · Y',
      after: 'Y',
      explanation: 'Duplicatas são redundantes no AND',
    },
  },

  // COMPLEMENT LAWS
  {
    id: 'complement-or',
    name: 'Lei do Complemento (OR)',
    category: 'complement',
    formula: {
      left: "A + A'",
      right: '1',
    },
    description: 'Uma variável OR com seu complemento resulta em 1',
    example: {
      before: "X + X'",
      after: '1',
      explanation: 'Uma proposição ou sua negação é sempre verdadeira',
    },
  },
  {
    id: 'complement-and',
    name: 'Lei do Complemento (AND)',
    category: 'complement',
    formula: {
      left: "A · A'",
      right: '0',
    },
    description: 'Uma variável AND com seu complemento resulta em 0',
    example: {
      before: "Y · Y'",
      after: '0',
      explanation: 'Uma proposição e sua negação nunca são ambas verdadeiras',
    },
  },
  {
    id: 'double-complement',
    name: 'Lei do Complemento Duplo',
    category: 'complement',
    formula: {
      left: "(A')'",
      right: 'A',
    },
    description: 'O complemento do complemento resulta na variável original',
    example: {
      before: "(X')'",
      after: 'X',
      explanation: 'Duas negações se cancelam',
    },
  },

  // COMMUTATIVE LAWS
  {
    id: 'commutative-or',
    name: 'Lei Comutativa (OR)',
    category: 'commutative',
    formula: {
      left: 'A + B',
      right: 'B + A',
    },
    description: 'A ordem dos operandos não altera o resultado do OR',
    example: {
      before: 'X + Y',
      after: 'Y + X',
      explanation: 'OR é comutativo',
    },
  },
  {
    id: 'commutative-and',
    name: 'Lei Comutativa (AND)',
    category: 'commutative',
    formula: {
      left: 'A · B',
      right: 'B · A',
    },
    description: 'A ordem dos operandos não altera o resultado do AND',
    example: {
      before: 'X · Y',
      after: 'Y · X',
      explanation: 'AND é comutativo',
    },
  },

  // ASSOCIATIVE LAWS
  {
    id: 'associative-or',
    name: 'Lei Associativa (OR)',
    category: 'associative',
    formula: {
      left: '(A + B) + C',
      right: 'A + (B + C)',
    },
    description: 'O agrupamento dos operandos não altera o resultado do OR',
    example: {
      before: '(X + Y) + Z',
      after: 'X + (Y + Z)',
      explanation: 'OR é associativo',
    },
  },
  {
    id: 'associative-and',
    name: 'Lei Associativa (AND)',
    category: 'associative',
    formula: {
      left: '(A · B) · C',
      right: 'A · (B · C)',
    },
    description: 'O agrupamento dos operandos não altera o resultado do AND',
    example: {
      before: '(X · Y) · Z',
      after: 'X · (Y · Z)',
      explanation: 'AND é associativo',
    },
  },

  // DISTRIBUTIVE LAWS
  {
    id: 'distributive-and-over-or',
    name: 'Lei Distributiva (AND sobre OR)',
    category: 'distributive',
    formula: {
      left: 'A · (B + C)',
      right: '(A · B) + (A · C)',
    },
    description: 'AND distribui sobre OR',
    example: {
      before: 'X · (Y + Z)',
      after: '(X · Y) + (X · Z)',
      explanation: 'Distribuição similar à multiplicação sobre adição',
    },
  },
  {
    id: 'distributive-or-over-and',
    name: 'Lei Distributiva (OR sobre AND)',
    category: 'distributive',
    formula: {
      left: 'A + (B · C)',
      right: '(A + B) · (A + C)',
    },
    description: 'OR distribui sobre AND (específico da álgebra booleana)',
    example: {
      before: 'X + (Y · Z)',
      after: '(X + Y) · (X + Z)',
      explanation: 'Diferente da álgebra tradicional!',
    },
  },
  {
    id: 'distributive-common-term',
    name: 'Fatoração por termo comum',
    category: 'distributive',
    formula: {
      left: '(X + C) · (Y + C)',
      right: 'C + (X · Y)',
    },
    description: 'Quando duas somas compartilham o mesmo termo, ele pode ser fatorado diretamente',
    example: {
      before: '(A + C) · (B + C)',
      after: 'C + (A · B)',
      explanation: 'Termo C aparece em ambas as somas, permitindo fatoração condensada',
    },
  },

  // ABSORPTION LAWS
  {
    id: 'absorption-1',
    name: 'Lei da Absorção (Tipo 1)',
    category: 'absorption',
    formula: {
      left: 'A + (A · B)',
      right: 'A',
    },
    description: 'A absorve o termo que já contém A',
    example: {
      before: 'X + (X · Y)',
      after: 'X',
      explanation: 'Se X é verdadeiro, X·Y é irrelevante',
    },
  },
  {
    id: 'absorption-2',
    name: 'Lei da Absorção (Tipo 2)',
    category: 'absorption',
    formula: {
      left: 'A · (A + B)',
      right: 'A',
    },
    description: 'A absorve o termo que já contém A',
    example: {
      before: 'X · (X + Y)',
      after: 'X',
      explanation: 'Se X é falso, toda expressão é falsa',
    },
  },
  {
    id: 'absorption-3',
    name: 'Lei da Absorção (Tipo 3)',
    category: 'absorption',
    formula: {
      left: "A + (A' · B)",
      right: 'A + B',
    },
    description: 'Simplificação com complemento',
    example: {
      before: "X + (X' · Y)",
      after: 'X + Y',
      explanation: "Se X é falso, X' é verdadeiro, então Y importa",
    },
  },

  // DE MORGAN'S LAWS
  {
    id: 'demorgan-1',
    name: 'Teorema de De Morgan (Tipo 1)',
    category: 'demorgan',
    formula: {
      left: "(A + B)'",
      right: "A' · B'",
    },
    description: 'O complemento de OR é AND dos complementos',
    example: {
      before: "(X + Y)'",
      after: "X' · Y'",
      explanation: 'Negação distribui invertendo operador',
    },
  },
  {
    id: 'demorgan-2',
    name: 'Teorema de De Morgan (Tipo 2)',
    category: 'demorgan',
    formula: {
      left: "(A · B)'",
      right: "A' + B'",
    },
    description: 'O complemento de AND é OR dos complementos',
    example: {
      before: "(X · Y)'",
      after: "X' + Y'",
      explanation: 'Negação distribui invertendo operador',
    },
  },

  // CONSENSUS THEOREM
  {
    id: 'consensus',
    name: 'Teorema do Consenso',
    category: 'consensus',
    formula: {
      left: '(A · B) + (A\' · C) + (B · C)',
      right: '(A · B) + (A\' · C)',
    },
    description: 'O termo de consenso B·C é redundante',
    example: {
      before: '(X · Y) + (X\' · Z) + (Y · Z)',
      after: '(X · Y) + (X\' · Z)',
      explanation: 'O terceiro termo é coberto pelos dois primeiros',
    },
  },
  {
    id: 'complementary-product',
    name: 'Produto de somas complementares',
    category: 'distributive',
    formula: {
      left: '(A + B) · (A\' + B\')',
      right: 'A · B\' + A\' · B',
    },
    description: 'Um produto de somas com variáveis complementares pode ser reescrito como soma de produtos cruzados',
    example: {
      before: '(X + Y) · (X\' + Y\')',
      after: 'X · Y\' + X\' · Y',
      explanation: 'Resultado equivalente que evidencia o comportamento XOR',
    },
  },
];

// Helper function to get theorems by category
export function getTheoremsByCategory(category: BooleanTheorem['category']): BooleanTheorem[] {
  return BOOLEAN_THEOREMS.filter(theorem => theorem.category === category);
}

// Helper function to get theorem by ID
export function getTheoremById(id: string): BooleanTheorem | undefined {
  return BOOLEAN_THEOREMS.find(theorem => theorem.id === id);
}

// Helper function to search theorems
export function searchTheorems(query: string): BooleanTheorem[] {
  const lowerQuery = query.toLowerCase();
  return BOOLEAN_THEOREMS.filter(
    theorem =>
      theorem.name.toLowerCase().includes(lowerQuery) ||
      theorem.description.toLowerCase().includes(lowerQuery) ||
      theorem.formula.left.toLowerCase().includes(lowerQuery) ||
      theorem.formula.right.toLowerCase().includes(lowerQuery)
  );
}

// Categories for organization
export const THEOREM_CATEGORIES = [
  { id: 'identity', name: 'Identidade', icon: '🔑' },
  { id: 'null', name: 'Nulo', icon: '⭕' },
  { id: 'idempotent', name: 'Idempotência', icon: '♾️' },
  { id: 'complement', name: 'Complemento', icon: '🔄' },
  { id: 'commutative', name: 'Comutatividade', icon: '↔️' },
  { id: 'associative', name: 'Associatividade', icon: '🔗' },
  { id: 'distributive', name: 'Distributividade', icon: '📐' },
  { id: 'absorption', name: 'Absorção', icon: '🧲' },
  { id: 'demorgan', name: 'De Morgan', icon: '🎭' },
  { id: 'consensus', name: 'Consenso', icon: '🤝' },
] as const;
