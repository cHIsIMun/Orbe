import type { SimplificationStep, SimplificationResult } from '@/types/boolean';
import { BOOLEAN_THEOREMS } from './boolean-theorems';

/**
 * Boolean Expression Parser and Simplifier
 * Handles parsing and step-by-step simplification of boolean expressions
 */

export class BooleanSimplifier {
  // Normalize expression for comparison and processing
  static normalize(expr: string): string {
    return expr
      .replace(/\s+/g, '') // Remove spaces
      .replace(/\*/g, '·') // Normalize AND operator
      .replace(/\./g, '·') // Normalize AND operator (dot)
  .replace(/!/g, "'") // Normalize NOT operator
  .replace(/[’‘`]/g, "'") // Handle curly apostrophes and backticks
      .replace(/NOT/gi, "'")
      .replace(/AND/gi, '·')
      .replace(/OR/gi, '+')
      .toUpperCase();
  }

  // Extract variables from expression
  static extractVariables(expr: string): string[] {
    const normalized = this.normalize(expr);
    const matches = normalized.match(/[A-Z]/g) || [];
    return Array.from(new Set(matches)).sort();
  }

  // Check if two expressions are equivalent using truth table
  static areEquivalent(expr1: string, expr2: string): boolean {
    try {
      const vars = Array.from(
        new Set([...this.extractVariables(expr1), ...this.extractVariables(expr2)])
      );

      if (vars.length === 0) return expr1 === expr2;
      if (vars.length > 5) return false; // Too complex

      const numCombinations = Math.pow(2, vars.length);

      for (let i = 0; i < numCombinations; i++) {
        const values: { [key: string]: boolean } = {};
        for (let j = 0; j < vars.length; j++) {
          values[vars[j]] = Boolean((i >> j) & 1);
        }

        const result1 = this.evaluate(expr1, values);
        const result2 = this.evaluate(expr2, values);

        if (result1 !== result2) {
          return false;
        }
      }

      return true;
    } catch {
      return false;
    }
  }

  // Evaluate expression with given variable values
  static evaluate(expr: string, values: { [key: string]: boolean }): boolean {
    try {
      let normalized = this.normalize(expr);

      // Replace variables with values
      for (const [variable, value] of Object.entries(values)) {
        const regex = new RegExp(variable + "(?!')", 'g');
        normalized = normalized.replace(regex, value ? '1' : '0');
      }

      // Handle complements
      normalized = normalized.replace(/0'/g, '1');
      normalized = normalized.replace(/1'/g, '0');

      // Evaluate with proper precedence: NOT > AND > OR
      return this.evaluateExpression(normalized);
    } catch {
      return false;
    }
  }

  // Evaluate boolean expression respecting operator precedence
  private static evaluateExpression(expr: string): boolean {
    // Handle parentheses first (recursively)
    while (expr.includes('(')) {
      const innerMatch = expr.match(/\(([^()]+)\)/);
      if (!innerMatch) break;
      
      const innerExpr = innerMatch[1];
      const innerResult = this.evaluateExpression(innerExpr);
      expr = expr.replace(innerMatch[0], innerResult ? '1' : '0');
    }

    // Split by OR (lowest precedence)
    if (expr.includes('+')) {
      const terms = this.splitByOperator(expr, '+');
      return terms.some(term => this.evaluateExpression(term));
    }

    // Split by AND (higher precedence)
    if (expr.includes('·')) {
      const factors = this.splitByOperator(expr, '·');
      return factors.every(factor => this.evaluateExpression(factor));
    }

    // Handle complements (highest precedence)
    if (expr.endsWith("'")) {
      const base = expr.slice(0, -1);
      return !this.evaluateExpression(base);
    }

    // Base case: single value
    if (expr === '1') return true;
    if (expr === '0') return false;

    // Shouldn't reach here, default to false
    return false;
  }

  // Split expression by operator, respecting higher precedence operators
  private static splitByOperator(expr: string, operator: string): string[] {
    const parts: string[] = [];
    let current = '';
    let depth = 0;

    for (let i = 0; i < expr.length; i++) {
      const char = expr[i];

      if (char === '(') {
        depth++;
        current += char;
      } else if (char === ')') {
        depth--;
        current += char;
      } else if (char === operator && depth === 0) {
        if (current) parts.push(current);
        current = '';
      } else {
        current += char;
      }
    }

    if (current) parts.push(current);
    return parts;
  }

  // Add implicit parentheses to respect operator precedence: · before +
  private static addImplicitParentheses(expr: string): string {
    // If already fully parenthesized or no operators, return as is
    if (!expr.includes('+') || !expr.includes('·')) {
      return expr;
    }

    // Split by + (lowest precedence), keeping track of depth
    const terms: string[] = [];
    let current = '';
    let depth = 0;

    for (let i = 0; i < expr.length; i++) {
      const char = expr[i];

      if (char === '(') {
        depth++;
        current += char;
      } else if (char === ')') {
        depth--;
        current += char;
      } else if (char === '+' && depth === 0) {
        if (current) {
          // Wrap term in parentheses if it contains · and isn't already wrapped
          if (current.includes('·') && !current.startsWith('(')) {
            terms.push(`(${current})`);
          } else {
            terms.push(current);
          }
        }
        current = '';
      } else {
        current += char;
      }
    }

    if (current) {
      // Wrap last term if needed
      if (current.includes('·') && !current.startsWith('(')) {
        terms.push(`(${current})`);
      } else {
        terms.push(current);
      }
    }

    return terms.join('+');
  }

  // Simplify expression step by step
  static simplify(expression: string): SimplificationResult {
    const normalized = this.addImplicitParentheses(this.normalize(expression));
    const steps: SimplificationStep[] = [];
    let current = normalized;
    const maxSteps = 50; // Increased from 20 to allow more complex simplifications

    for (let step = 0; step < maxSteps; step++) {
      const next = this.applySingleSimplification(current);

      if (!next || next.expression === current) {
        break;
      }

      steps.push(next);
      current = next.expression;
    }

    return {
      original: normalized,
      simplified: current,
      steps,
      equivalenceVerified: this.areEquivalent(normalized, current),
    };
  }

  // Apply a single simplification rule
  private static applySingleSimplification(expr: string): SimplificationStep | null {
    expr = expr.replace(/\s+/g, '');

    const simplifications = [
      // Complement in parentheses FIRST (most nested operations)
      () => this.applyRule(expr, /\(([A-Z])\+\1'\)/g, '1', 'complement-or'),
      () => this.applyRule(expr, /\(([A-Z])'\+\1\)/g, '1', 'complement-or'),
      () => this.applyRule(expr, /\(([A-Z])·\1'\)/g, '0', 'complement-and'),
      () => this.applyRule(expr, /\(([A-Z])'·\1\)/g, '0', 'complement-and'),
      
      // Complement in multiplication: (X·(Y+Y')) = (X·1) = (X)
      () => this.applyRule(expr, /\(([A-Z]'?(?:·[A-Z]'?)*)·\(([A-Z])\+\2'\)\)/g, '($1)', 'complement-or'),
      () => this.applyRule(expr, /\(([A-Z]'?(?:·[A-Z]'?)*)·\(([A-Z])'\+\2\)\)/g, '($1)', 'complement-or'),
      // Without outer parentheses: X·(Y+Y') = X
      () => this.applyRule(expr, /([A-Z]'?(?:·[A-Z]'?)*)·\(([A-Z])\+\2'\)/g, '$1', 'complement-or'),
      () => this.applyRule(expr, /([A-Z]'?(?:·[A-Z]'?)*)·\(([A-Z])'\+\2\)/g, '$1', 'complement-or'),
      
      // Remove unnecessary parentheses around constants
      () => this.applyRule(expr, /\(1\)/g, '1', 'identity-and'),
      () => this.applyRule(expr, /\(0\)/g, '0', 'identity-or'),

      // Null Laws
      () => this.applyRule(expr, /([A-Z]'?)·0/g, '0', 'null-and'),
      () => this.applyRule(expr, /0·([A-Z]'?)/g, '0', 'null-and'),
      () => this.applyRule(expr, /([A-Z]'?)\+1/g, '1', 'null-or'),
      () => this.applyRule(expr, /1\+([A-Z]'?)/g, '1', 'null-or'),

      // Complement Laws
      () => this.applyRule(expr, /([A-Z])·\1'/g, '0', 'complement-and'),
      () => this.applyRule(expr, /([A-Z])'·\1/g, '0', 'complement-and'),
      () => this.applyRule(expr, /([A-Z])\+\1'/g, '1', 'complement-or'),
      () => this.applyRule(expr, /([A-Z])'\+\1/g, '1', 'complement-or'),

      // Identity Laws
      () => this.applyRule(expr, /([A-Z]'?)\+0/g, '$1', 'identity-or'),
      () => this.applyRule(expr, /0\+([A-Z]'?)/g, '$1', 'identity-or'),
      () => this.applyRule(expr, /([A-Z]'?)·1(?![A-Z·(])/g, '$1', 'identity-and'),
      () => this.applyRule(expr, /1·([A-Z]'?)(?![A-Z·])/g, '$1', 'identity-and'),
      // Identity with parentheses: X·(1) = X
      () => this.applyRule(expr, /([A-Z]'?(?:·[A-Z]'?)*)·\(1\)/g, '$1', 'identity-and'),
      // Identity with multiple terms: (A·B·C)·1 = A·B·C
      () => this.applyRule(expr, /\(([^)]+)\)·1(?![A-Z])/g, '($1)', 'identity-and'),
      () => this.applyRule(expr, /([A-Z]'?·[A-Z]'?(?:·[A-Z]'?)*)·1(?![A-Z])/g, '$1', 'identity-and'),

      // Idempotent Laws
      () => this.applyRule(expr, /([A-Z]'?)\+\1(?![A-Z'])/g, '$1', 'idempotent-or'),
      () => this.applyRule(expr, /([A-Z]'?)·\1(?![A-Z'])/g, '$1', 'idempotent-and'),

      // Absorption Laws
      () => this.tryBasicAbsorption(expr),
      () => this.applyRule(expr, /([A-Z]'?)·\(?\1\+([A-Z]'?)\)?/g, '$1', 'absorption-2'),
      () => this.tryAbsorptionWithComplement(expr),

      // Double Complement
      () => this.applyRule(expr, /\(([A-Z])'\)'/g, '$1', 'double-complement'),
      () => this.applyRule(expr, /([A-Z])''/g, '$1', 'double-complement'),

      // Simplify nested operations
      () => this.trySimplifyNestedOperations(expr),

  // Common term and complementary product simplifications
  () => this.tryCommonSharedTermProduct(expr),
  () => this.tryComplementaryProductSimplification(expr),

      // Factorization rules
      () => this.tryFactorization(expr),
      
      // Distributive factorization: (A+B)·(A+C) = A + B·C
      () => this.tryDistributiveFactorization(expr),
      
      // Factorization with complement: A·B + A·B' = A
      () => this.tryComplementFactorization(expr),
    ];

    for (const simplify of simplifications) {
      const result = simplify();
      if (result && result.expression !== expr) {
        return result;
      }
    }

    return null;
  }

  // Apply a simple regex-based rule
  private static applyRule(
    expr: string,
    pattern: RegExp,
    replacement: string,
    theoremId: string
  ): SimplificationStep | null {
    // Reset regex lastIndex to avoid issues with global flag
    pattern.lastIndex = 0;
    
    const match = expr.match(pattern);
    if (match) {
      const before = match[0];
      pattern.lastIndex = 0; // Reset again before replace
      const newExpr = expr.replace(pattern, replacement);

      if (newExpr !== expr) {
        const theorem = BOOLEAN_THEOREMS.find(t => t.id === theoremId);

        return {
          expression: newExpr,
          theorem: theorem?.name || 'Simplificação',
          theoremId,
          explanation: theorem?.description || '',
          highlightedParts: {
            before,
            after: replacement,
          },
        };
      }
    }

    return null;
  }

  // Simplify nested operations like (A·C·(1)) or (A·C·1)
  private static trySimplifyNestedOperations(expr: string): SimplificationStep | null {
    // Pattern: (X·1) or (X·(1)) where X is any expression
    const pattern1 = /\(([A-Z]'?(?:·[A-Z]'?)*)·1\)/g;
    if (pattern1.test(expr)) {
      const match = expr.match(pattern1);
      if (match) {
        const fullMatch = match[0];
        const innerExpr = fullMatch.match(/\(([^)]+)·1\)/)?.[1];
        if (innerExpr) {
          const newExpr = expr.replace(fullMatch, innerExpr);
          return {
            expression: newExpr,
            theorem: 'Lei da Identidade',
            theoremId: 'identity-and',
            explanation: `X·1 = X`,
            highlightedParts: {
              before: fullMatch,
              after: innerExpr,
            },
          };
        }
      }
    }

    // Pattern: (X·(1)) - nested parentheses with 1
    const pattern2 = /\(([A-Z]'?(?:·[A-Z]'?)*)·\(1\)\)/g;
    if (pattern2.test(expr)) {
      const match = expr.match(pattern2);
      if (match) {
        const fullMatch = match[0];
        const innerExpr = fullMatch.match(/\(([^(]+)·\(1\)\)/)?.[1];
        if (innerExpr) {
          const newExpr = expr.replace(fullMatch, innerExpr);
          return {
            expression: newExpr,
            theorem: 'Lei da Identidade',
            theoremId: 'identity-and',
            explanation: `X·1 = X`,
            highlightedParts: {
              before: fullMatch,
              after: innerExpr,
            },
          };
        }
      }
    }

    return null;
  }

  // Detect patterns like (X+C)·(Y+C) and reduce to C + X·Y
  private static tryCommonSharedTermProduct(expr: string): SimplificationStep | null {
    const pattern = /\(([^()]+)\+([A-Z]'?)\)·\(([^()]+)\+\2\)/;
    const match = expr.match(pattern);

    if (match) {
      const [fullMatch, leftPart, commonTerm, rightPart] = match;
      const formatTerm = (term: string) => (term.includes('+') ? `(${term})` : term);
      const replacement = `${commonTerm}+${formatTerm(leftPart)}·${formatTerm(rightPart)}`;
      const newExpr = expr.replace(fullMatch, replacement);

      return {
        expression: newExpr,
        theorem: 'Fatoração por termo comum',
        theoremId: 'distributive-common-term',
        explanation: `(X+C)·(Y+C) = C + X·Y`,
        highlightedParts: {
          before: fullMatch,
          after: replacement,
        },
      };
    }

    return null;
  }

  // Simplify complementary products like (A+B)·(A'+B') to A·B' + A'·B
  private static tryComplementaryProductSimplification(expr: string): SimplificationStep | null {
    const pattern = /\(([^()]+)\)·\(([^()]+)\)/g;
    let match: RegExpExecArray | null;

    const stripParens = (term: string) => term.replace(/^\((.*)\)$/g, '$1');
    const baseVar = (term: string) => term.replace(/'/g, '');
    const isComplement = (term: string) => term.endsWith("'");

    while ((match = pattern.exec(expr))) {
      const [fullMatch, leftExpr, rightExpr] = match;
      const leftTerms = leftExpr.split('+');
      const rightTerms = rightExpr.split('+');

      if (leftTerms.length !== 2 || rightTerms.length !== 2) {
        continue;
      }

      const map = new Map<string, { positive?: string; negative?: string }>();

      const registerTerm = (term: string) => {
        const clean = stripParens(term);
        const base = baseVar(clean);
        const entry = map.get(base) ?? {};
        if (isComplement(clean)) {
          entry.negative = entry.negative ?? clean;
        } else {
          entry.positive = entry.positive ?? clean;
        }
        map.set(base, entry);
      };

      [...leftTerms, ...rightTerms].forEach(registerTerm);

      if (map.size !== 2) {
        continue;
      }

      const entries = Array.from(map.entries());
      if (entries.some(([, info]) => !info.positive || !info.negative)) {
        continue;
      }

      const [, infoA] = entries[0];
      const [, infoB] = entries[1];

      const term1 = `${infoA.positive!}·${infoB.negative!}`;
      const term2 = `${infoA.negative!}·${infoB.positive!}`;
      const replacement = `${term1}+${term2}`;
      const newExpr = expr.replace(fullMatch, replacement);

      return {
        expression: newExpr,
        theorem: 'Produto de somas complementares',
        theoremId: 'complementary-product',
        explanation: '(A+B)·(A\'+B\') = A·B\' + A\'·B',
        highlightedParts: {
          before: fullMatch,
          after: replacement,
        },
      };
    }

    return null;
  }

  // Try basic absorption: A + A·B = A (or with parentheses A+(A·B))
  private static tryBasicAbsorption(expr: string): SimplificationStep | null {
    // Pattern 1: A+A·B (without parentheses)
    const pattern1 = /([A-Z]'?)\+\1·([A-Z]'?)/;
    let match = expr.match(pattern1);
    
    if (match) {
      const [fullMatch, variable] = match;
      const newExpr = expr.replace(fullMatch, variable);
      
      return {
        expression: newExpr,
        theorem: 'Lei da Absorção',
        theoremId: 'absorption-1',
        explanation: `A + A·B = A`,
        highlightedParts: {
          before: fullMatch,
          after: variable,
        },
      };
    }

    // Pattern 2: A+(A·B) (with parentheses around A·B)
    const pattern2 = /([A-Z]'?)\+\(\1·([A-Z]'?)\)/;
    match = expr.match(pattern2);
    
    if (match) {
      const [fullMatch, variable] = match;
      const newExpr = expr.replace(fullMatch, variable);
      
      return {
        expression: newExpr,
        theorem: 'Lei da Absorção',
        theoremId: 'absorption-1',
        explanation: `A + A·B = A`,
        highlightedParts: {
          before: fullMatch,
          after: variable,
        },
      };
    }

    return null;
  }

  // Try factorization: find common terms in sum of products
  // Examples: A·B + A·C = A·(B+C), A'·B' + A'·B = A'·(B'+B) = A'
  private static tryFactorization(expr: string): SimplificationStep | null {
    // Split expression by + to get sum terms
    const terms = this.splitByOperator(expr, '+');
    
    if (terms.length < 2) return null;

    // Try to find common factors between pairs of terms
    for (let i = 0; i < terms.length; i++) {
      for (let j = i + 1; j < terms.length; j++) {
        const term1 = terms[i].replace(/^\(|\)$/g, ''); // Remove outer parens
        const term2 = terms[j].replace(/^\(|\)$/g, '');
        
        // Get factors from each term (split by ·)
        const factors1 = term1.split('·').filter(f => f);
        const factors2 = term2.split('·').filter(f => f);
        
        if (factors1.length === 0 || factors2.length === 0) continue;
        
        // Find common factors
        const common = factors1.filter(f => factors2.includes(f));
        
        if (common.length > 0) {
          // Get remaining factors
          const remaining1 = factors1.filter(f => !common.includes(f));
          const remaining2 = factors2.filter(f => !common.includes(f));
          
          // Check if remaining factors are complements (e.g., B and B')
          if (remaining1.length === 1 && remaining2.length === 1) {
            const r1 = remaining1[0];
            const r2 = remaining2[0];
            
            // Check if they are complements: X and X'
            if ((r1.endsWith("'") && r1.slice(0, -1) === r2) || 
                (r2.endsWith("'") && r2.slice(0, -1) === r1)) {
              // X + X' = 1, so result is just the common factors
              const result = common.join('·');
              const originalPart = `${term1}+${term2}`;
              
              // Replace in original expression
              let newExpr = expr;
              const pattern = new RegExp(
                `\\(?${this.escapeRegex(term1)}\\)?\\+\\(?${this.escapeRegex(term2)}\\)?`
              );
              newExpr = newExpr.replace(pattern, result);
              
              return {
                expression: newExpr,
                theorem: 'Fatoração com Complemento',
                theoremId: 'factorization-complement',
                explanation: `${common.join('·')}·(${r1}+${r2}) = ${common.join('·')}·1 = ${common.join('·')}`,
                highlightedParts: {
                  before: originalPart,
                  after: result,
                },
              };
            }
          }
          
          // General factorization: A·B + A·C = A·(B+C)
          if (common.length === factors1.length - 1 || common.length === factors2.length - 1) {
            const r1Str = remaining1.length > 0 ? remaining1.join('·') : '1';
            const r2Str = remaining2.length > 0 ? remaining2.join('·') : '1';
            
            if (r1Str !== '1' && r2Str !== '1' && r1Str !== r2Str) {
              const factored = `${common.join('·')}·(${r1Str}+${r2Str})`;
              const originalPart = `${term1}+${term2}`;
              
              let newExpr = expr;
              const pattern = new RegExp(
                `\\(?${this.escapeRegex(term1)}\\)?\\+\\(?${this.escapeRegex(term2)}\\)?`
              );
              newExpr = newExpr.replace(pattern, `(${factored})`);
              
              return {
                expression: newExpr,
                theorem: 'Lei Distributiva (Fatoração)',
                theoremId: 'distributive-factorization',
                explanation: `Fatorando ${common.join('·')} de ambos os termos`,
                highlightedParts: {
                  before: originalPart,
                  after: factored,
                },
              };
            }
          }
        }
      }
    }

    return null;
  }

  // Helper to escape special regex characters
  private static escapeRegex(str: string): string {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Try absorption with complement: A + A'·B = A + B (or with parentheses A+(A'·B))
  private static tryAbsorptionWithComplement(expr: string): SimplificationStep | null {
    const patterns: Array<{
      regex: RegExp;
      buildResult: (variable: string, remainder: string) => string;
    }> = [
      {
        regex: /([A-Z])\+\1'·([A-Z]'?(?:·[A-Z]'?)*)/,
        buildResult: (variable, remainder) => `${variable}+${remainder}`,
      },
      {
        regex: /([A-Z])\+\(\1'·([A-Z]'?(?:·[A-Z]'?)*)\)/,
        buildResult: (variable, remainder) => `${variable}+${remainder}`,
      },
      {
        regex: /([A-Z])\+([A-Z]'?(?:·[A-Z]'?)*)·\1'/,
        buildResult: (variable, remainder) => `${variable}+${remainder}`,
      },
      {
        regex: /([A-Z])\+\(([A-Z]'?(?:·[A-Z]'?)*)·\1'\)/,
        buildResult: (variable, remainder) => `${variable}+${remainder}`,
      },
      {
        regex: /([A-Z])'\+\1·([A-Z]'?(?:·[A-Z]'?)*)/,
        buildResult: (variable, remainder) => `${variable}'${remainder ? '+' + remainder : ''}`,
      },
      {
        regex: /([A-Z])'\+\(\1·([A-Z]'?(?:·[A-Z]'?)*)\)/,
        buildResult: (variable, remainder) => `${variable}'${remainder ? '+' + remainder : ''}`,
      },
      {
        regex: /([A-Z])'\+([A-Z]'?(?:·[A-Z]'?)*)·\1/,
        buildResult: (variable, remainder) => `${variable}'${remainder ? '+' + remainder : ''}`,
      },
      {
        regex: /([A-Z])'\+\(([A-Z]'?(?:·[A-Z]'?)*)·\1\)/,
        buildResult: (variable, remainder) => `${variable}'${remainder ? '+' + remainder : ''}`,
      },
    ];

    for (const { regex, buildResult } of patterns) {
      const match = expr.match(regex);
      if (match) {
        const [fullMatch, variable, rawRemainder] = match;
        const remainder = rawRemainder ?? '';
        const formattedRemainder = remainder.includes('+') ? `(${remainder})` : remainder;
        const result = buildResult(variable, formattedRemainder);
        const newExpr = expr.replace(fullMatch, result);

        return {
          expression: newExpr,
          theorem: 'Lei da Absorção com Complemento',
          theoremId: 'absorption-3',
          explanation: `A + A'·B = A + B`,
          highlightedParts: {
            before: fullMatch,
            after: result,
          },
        };
      }
    }

    return null;
  }

  // Try distributive factorization: (A+B)·(A+C) = A + B·C
  private static tryDistributiveFactorization(expr: string): SimplificationStep | null {
    // Pattern: (X+Y)·(X+Z) = X + Y·Z
    const pattern = /\(([A-Z]'?)\+([A-Z]'?)\)·\((\1)\+([A-Z]'?)\)/;
    const match = expr.match(pattern);
    
    if (match) {
      const [fullMatch, common, term1, , term2] = match;
      const result = `${common}+${term1}·${term2}`;
      const newExpr = expr.replace(fullMatch, result);
      
      return {
        expression: newExpr,
        theorem: 'Lei Distributiva (Fatoração)',
        theoremId: 'distributive-or-over-and',
        explanation: `(X+Y)·(X+Z) = X + Y·Z`,
        highlightedParts: {
          before: fullMatch,
          after: result,
        },
      };
    }

    // Pattern: (Y+X)·(X+Z) = X + Y·Z
    const pattern2 = /\(([A-Z]'?)\+([A-Z]'?)\)·\(([A-Z]'?)\+(\2)\)/;
    const match2 = expr.match(pattern2);
    
    if (match2) {
      const [fullMatch, term1, common, term2] = match2;
      const result = `${common}+${term1}·${term2}`;
      const newExpr = expr.replace(fullMatch, result);
      
      return {
        expression: newExpr,
        theorem: 'Lei Distributiva (Fatoração)',
        theoremId: 'distributive-or-over-and',
        explanation: `(Y+X)·(X+Z) = X + Y·Z`,
        highlightedParts: {
          before: fullMatch,
          after: result,
        },
      };
    }

    return null;
  }

  // Try factorization with complement: A·B + A·B' = A
  private static tryComplementFactorization(expr: string): SimplificationStep | null {
    // Pattern: A·B + A·B' = A
    const pattern = /([A-Z]'?)·([A-Z])\+\1·\2'/;
    const match = expr.match(pattern);
    
    if (match) {
      const [fullMatch, common] = match;
      const newExpr = expr.replace(fullMatch, common);
      
      return {
        expression: newExpr,
        theorem: 'Lei Distributiva + Complemento',
        theoremId: 'distributive-and-over-or',
        explanation: `A·B + A·B' = A·(B+B') = A·1 = A`,
        highlightedParts: {
          before: fullMatch,
          after: common,
        },
      };
    }

    // Pattern: A·B' + A·B = A
    const pattern2 = /([A-Z]'?)·([A-Z])'\+\1·\2/;
    const match2 = expr.match(pattern2);
    
    if (match2) {
      const [fullMatch, common] = match2;
      const newExpr = expr.replace(fullMatch, common);
      
      return {
        expression: newExpr,
        theorem: 'Lei Distributiva + Complemento',
        theoremId: 'distributive-and-over-or',
        explanation: `A·B' + A·B = A·(B'+B) = A·1 = A`,
        highlightedParts: {
          before: fullMatch,
          after: common,
        },
      };
    }

    return null;
  }

  // Generate truth table for expression
  static generateTruthTable(expr: string): {
    variables: string[];
    rows: Array<{ inputs: { [key: string]: boolean }; output: boolean }>;
  } {
    const variables = this.extractVariables(expr);
    const rows: Array<{ inputs: { [key: string]: boolean }; output: boolean }> = [];

    const numCombinations = Math.pow(2, variables.length);

    for (let i = 0; i < numCombinations; i++) {
      const inputs: { [key: string]: boolean } = {};

      for (let j = 0; j < variables.length; j++) {
        inputs[variables[j]] = Boolean((i >> j) & 1);
      }

      const output = this.evaluate(expr, inputs);
      rows.push({ inputs, output });
    }

    return { variables, rows };
  }

  // Calculate complexity score (1-5)
  static calculateComplexity(expr: string): number {
    const normalized = this.normalize(expr);
    const variables = this.extractVariables(normalized).length;
    const operators = (normalized.match(/[+·']/g) || []).length;
    const parentheses = (normalized.match(/[()]/g) || []).length;

    const score = variables + operators * 0.5 + parentheses * 0.3;

    if (score <= 3) return 1;
    if (score <= 6) return 2;
    if (score <= 10) return 3;
    if (score <= 15) return 4;
    return 5;
  }
}
