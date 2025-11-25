// Types for Boolean Logic Widget

export interface BooleanExpression {
  original: string;
  variables: string[];
  complexity: number; // 1-5 scale
}

export interface SimplificationStep {
  expression: string;
  theorem: string;
  theoremId: string;
  explanation: string;
  highlightedParts?: {
    before: string;
    after: string;
  };
}

export interface SimplificationResult {
  original: string;
  simplified: string;
  steps: SimplificationStep[];
  equivalenceVerified: boolean;
}

export interface BooleanTheorem {
  id: string;
  name: string;
  category: 'identity' | 'complement' | 'idempotent' | 'commutative' | 'associative' | 'distributive' | 'absorption' | 'demorgan' | 'consensus' | 'null';
  formula: {
    left: string;
    right: string;
  };
  description: string;
  example: {
    before: string;
    after: string;
    explanation: string;
  };
  truthTable?: {
    variables: string[];
    rows: {
      inputs: { [key: string]: boolean };
      leftOutput: boolean;
      rightOutput: boolean;
    }[];
  };
}

export interface Challenge {
  id: string;
  level: 1 | 2 | 3 | 4 | 5;
  type: 'simplify' | 'identify-theorem' | 'spot-error' | 'equivalence';
  question: string;
  expression?: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  hints?: string[];
  points: number;
}

export interface ChallengeProgress {
  challengeId: string;
  completed: boolean;
  attempts: number;
  score: number;
  timeSpent: number;
}

export interface UserProgress {
  totalChallenges: number;
  completedChallenges: number;
  totalPoints: number;
  level: number;
  challengeHistory: ChallengeProgress[];
  theoremsLearned: string[];
}

export interface ExerciseConfig {
  count: number;
  variables: number; // 2-5
  complexity: 1 | 2 | 3 | 4 | 5;
  includeTheorems?: string[];
  showSolutions: boolean;
}

export interface GeneratedExercise {
  id: string;
  expression: string;
  difficulty: number;
  expectedTheorems: string[];
  solution?: SimplificationResult;
}

export interface BooleanWidgetConfig {
  title?: string;
  theme?: 'light' | 'dark' | 'auto';
  enableChallenges?: boolean;
  enableExerciseGenerator?: boolean;
  showTruthTables?: boolean;
  animationSpeed?: 'slow' | 'normal' | 'fast';
}
