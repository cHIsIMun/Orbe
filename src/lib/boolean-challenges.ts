import type { Challenge } from '@/types/boolean';

// Collection of challenges organized by level
export const CHALLENGES: Challenge[] = [
  // LEVEL 1 - Basic simplifications
  {
    id: 'challenge-1-1',
    level: 1,
    type: 'simplify',
    question: 'Simplifique a expressão usando a Lei da Identidade',
    expression: 'A + 0',
    correctAnswer: 'A',
    explanation: 'Pela Lei da Identidade (OR), qualquer variável OR com 0 resulta na própria variável.',
    hints: ['Lembre-se: A + 0 = A', 'O OR com falso não altera o valor'],
    points: 10,
  },
  {
    id: 'challenge-1-2',
    level: 1,
    type: 'simplify',
    question: 'Simplifique a expressão usando a Lei da Identidade',
    expression: 'B · 1',
    correctAnswer: 'B',
    explanation: 'Pela Lei da Identidade (AND), qualquer variável AND com 1 resulta na própria variável.',
    hints: ['Lembre-se: A · 1 = A', 'O AND com verdadeiro não altera o valor'],
    points: 10,
  },
  {
    id: 'challenge-1-3',
    level: 1,
    type: 'identify-theorem',
    question: 'Qual teorema foi aplicado nesta simplificação: X + X → X?',
    options: ['Lei da Identidade', 'Lei da Idempotência', 'Lei da Absorção', 'Lei do Complemento'],
    correctAnswer: 'Lei da Idempotência',
    explanation: 'A Lei da Idempotência afirma que A + A = A e A · A = A.',
    points: 15,
  },
  {
    id: 'challenge-1-4',
    level: 1,
    type: 'simplify',
    question: 'Simplifique usando a Lei do Nulo',
    expression: 'C · 0',
    correctAnswer: '0',
    explanation: 'Pela Lei do Nulo (AND), qualquer variável AND com 0 resulta em 0.',
    hints: ['O AND com falso sempre resulta em falso'],
    points: 10,
  },
  {
    id: 'challenge-1-5',
    level: 1,
    type: 'simplify',
    question: 'Simplifique usando a Lei do Nulo',
    expression: 'D + 1',
    correctAnswer: '1',
    explanation: 'Pela Lei do Nulo (OR), qualquer variável OR com 1 resulta em 1.',
    hints: ['O OR com verdadeiro sempre resulta em verdadeiro'],
    points: 10,
  },

  // LEVEL 2 - Complement and Idempotent
  {
    id: 'challenge-2-1',
    level: 2,
    type: 'simplify',
    question: 'Simplifique usando a Lei do Complemento',
    expression: "A + A'",
    correctAnswer: '1',
    explanation: 'Pela Lei do Complemento (OR), uma variável OR com seu complemento resulta em 1.',
    hints: ['Uma proposição ou sua negação é sempre verdadeira'],
    points: 20,
  },
  {
    id: 'challenge-2-2',
    level: 2,
    type: 'simplify',
    question: 'Simplifique usando a Lei do Complemento',
    expression: "B · B'",
    correctAnswer: '0',
    explanation: 'Pela Lei do Complemento (AND), uma variável AND com seu complemento resulta em 0.',
    hints: ['Uma proposição e sua negação nunca são ambas verdadeiras'],
    points: 20,
  },
  {
    id: 'challenge-2-3',
    level: 2,
    type: 'simplify',
    question: 'Simplifique aplicando múltiplos teoremas',
    expression: 'A · A · A',
    correctAnswer: 'A',
    explanation: 'Aplicando a Lei da Idempotência repetidamente: A · A = A, então A · A = A.',
    hints: ['A · A = A pela Idempotência', 'Aplique o teorema duas vezes'],
    points: 25,
  },
  {
    id: 'challenge-2-4',
    level: 2,
    type: 'identify-theorem',
    question: "Qual teorema foi usado: (A')' → A?",
    options: ['Lei da Absorção', 'Lei do Complemento Duplo', 'Lei da Distributiva', 'Lei da Identidade'],
    correctAnswer: 'Lei do Complemento Duplo',
    explanation: "O complemento do complemento resulta na variável original: (A')' = A",
    points: 20,
  },

  // LEVEL 3 - Absorption
  {
    id: 'challenge-3-1',
    level: 3,
    type: 'simplify',
    question: 'Simplifique usando a Lei da Absorção',
    expression: 'A + (A · B)',
    correctAnswer: 'A',
    explanation: 'Pela Lei da Absorção tipo 1, A absorve o termo A·B porque se A é verdadeiro, o termo A·B é irrelevante.',
    hints: ['Se A é verdadeiro, toda expressão é verdadeira', 'A absorve termos que já contêm A'],
    points: 30,
  },
  {
    id: 'challenge-3-2',
    level: 3,
    type: 'simplify',
    question: 'Simplifique usando a Lei da Absorção',
    expression: 'X · (X + Y)',
    correctAnswer: 'X',
    explanation: 'Pela Lei da Absorção tipo 2, X absorve o termo (X+Y) porque se X é falso, toda expressão é falsa.',
    hints: ['Se X é falso, toda expressão é falsa', 'X absorve termos que já contêm X'],
    points: 30,
  },
  {
    id: 'challenge-3-3',
    level: 3,
    type: 'simplify',
    question: 'Simplifique esta expressão mais complexa',
    expression: "A + (A' · B)",
    correctAnswer: 'A + B',
    explanation: 'Pela Lei da Absorção tipo 3: A + (A\'·B) = A + B. Se A é falso, A\' é verdadeiro, então B importa.',
    hints: ['Esta é a absorção com complemento', 'Considere quando A é falso'],
    points: 35,
  },
  {
    id: 'challenge-3-4',
    level: 3,
    type: 'spot-error',
    question: 'Encontre o erro: A + (A · B) → A · B',
    correctAnswer: 'Deveria ser A + (A · B) → A',
    explanation: 'O erro está no resultado. Pela Lei da Absorção, A + (A·B) simplifica para A, não para A·B.',
    points: 40,
  },

  // LEVEL 4 - De Morgan and Distribution
  {
    id: 'challenge-4-1',
    level: 4,
    type: 'simplify',
    question: 'Aplique o Teorema de De Morgan',
    expression: "(A + B)'",
    correctAnswer: "A' · B'",
    explanation: 'Pelo Teorema de De Morgan tipo 1: (A+B)\' = A\'·B\'. A negação distribui invertendo o operador.',
    hints: ['O complemento de OR vira AND dos complementos', 'Negação inverte o operador'],
    points: 40,
  },
  {
    id: 'challenge-4-2',
    level: 4,
    type: 'simplify',
    question: 'Aplique o Teorema de De Morgan',
    expression: "(X · Y)'",
    correctAnswer: "X' + Y'",
    explanation: 'Pelo Teorema de De Morgan tipo 2: (X·Y)\' = X\'+Y\'. A negação distribui invertendo o operador.',
    hints: ['O complemento de AND vira OR dos complementos'],
    points: 40,
  },
  {
    id: 'challenge-4-3',
    level: 4,
    type: 'simplify',
    question: 'Use a Lei Distributiva (AND sobre OR)',
    expression: 'A · (B + C)',
    correctAnswer: '(A · B) + (A · C)',
    explanation: 'Pela Lei Distributiva, AND distribui sobre OR: A·(B+C) = (A·B)+(A·C).',
    hints: ['Distribua o A para ambos termos dentro dos parênteses'],
    points: 45,
  },
  {
    id: 'challenge-4-4',
    level: 4,
    type: 'identify-theorem',
    question: 'Quais teoremas foram aplicados: (A·B) + (A·B\') → A·(B+B\') → A·1 → A?',
    options: [
      'Distributiva e Identidade',
      'Distributiva, Complemento e Identidade',
      'Absorção e Identidade',
      'De Morgan e Distributiva'
    ],
    correctAnswer: 'Distributiva, Complemento e Identidade',
    explanation: 'Primeiro aplicou-se a Distributiva (fatoração), depois o Complemento (B+B\'=1), e por fim a Identidade (A·1=A).',
    points: 50,
  },

  // LEVEL 5 - Advanced combinations
  {
    id: 'challenge-5-1',
    level: 5,
    type: 'simplify',
    question: 'Desafio Avançado: Simplifique completamente',
    expression: '(A · B) + (A · B\')',
    correctAnswer: 'A',
    explanation: 'Aplicando Distributiva: A·(B+B\'), depois Complemento: A·1, e finalmente Identidade: A.',
    hints: ['Fatore o A', 'B+B\' = 1', 'A·1 = A'],
    points: 60,
  },
  {
    id: 'challenge-5-2',
    level: 5,
    type: 'simplify',
    question: 'Desafio Avançado: Simplifique completamente',
    expression: "(A' + B) · (A' + B')",
    correctAnswer: "A'",
    explanation: 'Aplicando Distributiva: A\' + (B·B\'), depois Complemento: A\' + 0, e finalmente Identidade: A\'.',
    hints: ['Use Distributiva para expandir', 'B·B\' = 0'],
    points: 60,
  },
  {
    id: 'challenge-5-3',
    level: 5,
    type: 'equivalence',
    question: 'Estas expressões são equivalentes? A·B + A·C vs A·(B+C)',
    correctAnswer: 'Sim',
    explanation: 'São equivalentes pela Lei Distributiva. A·(B+C) = (A·B)+(A·C).',
    points: 50,
  },
  {
    id: 'challenge-5-4',
    level: 5,
    type: 'simplify',
    question: 'Desafio Master: Teorema do Consenso',
    expression: '(A · B) + (A\' · C) + (B · C)',
    correctAnswer: '(A · B) + (A\' · C)',
    explanation: 'Pelo Teorema do Consenso, o termo B·C é redundante e pode ser eliminado.',
    hints: ['O terceiro termo é coberto pelos dois primeiros', 'Este é o Teorema do Consenso'],
    points: 80,
  },
  {
    id: 'challenge-5-5',
    level: 5,
    type: 'spot-error',
    question: 'Encontre o erro na sequência: (A+B)\' → A\'+B → A\'+B+0 → A\'+B',
    correctAnswer: 'O erro está no primeiro passo: (A+B)\' deveria ser A\'·B\', não A\'+B',
    explanation: 'Pelo Teorema de De Morgan, (A+B)\' = A\'·B\', não A\'+B. A negação inverte o operador.',
    points: 70,
  },
];

// Helper functions
export function getChallengesByLevel(level: 1 | 2 | 3 | 4 | 5): Challenge[] {
  return CHALLENGES.filter(c => c.level === level);
}

export function getChallengeById(id: string): Challenge | undefined {
  return CHALLENGES.find(c => c.id === id);
}

export function getRandomChallenge(level?: number): Challenge {
  const filtered = level ? CHALLENGES.filter(c => c.level === level) : CHALLENGES;
  return filtered[Math.floor(Math.random() * filtered.length)];
}

export function getChallengeStats() {
  return {
    total: CHALLENGES.length,
    byLevel: {
      1: getChallengesByLevel(1).length,
      2: getChallengesByLevel(2).length,
      3: getChallengesByLevel(3).length,
      4: getChallengesByLevel(4).length,
      5: getChallengesByLevel(5).length,
    },
    byType: {
      simplify: CHALLENGES.filter(c => c.type === 'simplify').length,
      'identify-theorem': CHALLENGES.filter(c => c.type === 'identify-theorem').length,
      'spot-error': CHALLENGES.filter(c => c.type === 'spot-error').length,
      equivalence: CHALLENGES.filter(c => c.type === 'equivalence').length,
    },
    totalPoints: CHALLENGES.reduce((sum, c) => sum + c.points, 0),
  };
}
