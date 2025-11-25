import { BooleanSimplifier } from '../src/lib/boolean-simplifier.ts';
import type { SimplificationStep } from '../src/types/boolean.ts';

const expressions = [
  "(A’·B’·C’)+(A’·B·C’)+(A·B’·C)",
  "A+A'.B",
  "A+A.B"
];

for (const expr of expressions) {
  const result = BooleanSimplifier.simplify(expr);
  console.log('Expression:', expr);
  console.log('Simplified:', result.simplified);
  console.log('Steps:');
  result.steps.forEach((step: SimplificationStep, index: number) => {
    console.log(`  ${index + 1}. [${step.theorem}] ${step.expression}`);
  });
  console.log('---');
}
