import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { BooleanSimplifier } from '@/lib/boolean-simplifier';
import type { GeneratedExercise, ExerciseConfig } from '@/types/boolean';
import { FileDown, Plus, Settings, RefreshCw, Eye, EyeOff } from 'lucide-react';

// Função para gerar expressões aleatórias
function generateRandomExpression(variables: number, complexity: number): string {
  const varNames = ['A', 'B', 'C', 'D', 'E'].slice(0, variables);
  const operators = ['+', '·'];
  
  let expr = '';
  const terms = Math.min(complexity + 1, 5);

  for (let i = 0; i < terms; i++) {
    const useComplement = Math.random() > 0.5;
    const varIndex = Math.floor(Math.random() * varNames.length);
    const variable = varNames[varIndex];
    
    expr += useComplement ? `${variable}'` : variable;
    
    if (i < terms - 1) {
      expr += operators[Math.floor(Math.random() * operators.length)];
    }
  }

  // Add some parentheses for higher complexity
  if (complexity >= 3 && Math.random() > 0.5) {
    const mid = Math.floor(expr.length / 2);
    expr = `(${expr.slice(0, mid)})${operators[Math.floor(Math.random() * operators.length)]}(${expr.slice(mid)})`;
  }

  return expr;
}

export function ExerciseGenerator() {
  const [config, setConfig] = useState<ExerciseConfig>({
    count: 5,
    variables: 2,
    complexity: 2,
    showSolutions: false,
  });

  const [exercises, setExercises] = useState<GeneratedExercise[]>([]);
  const [showSolutions, setShowSolutions] = useState(false);

  const generateExercises = () => {
    const newExercises: GeneratedExercise[] = [];

    for (let i = 0; i < config.count; i++) {
      const expression = generateRandomExpression(config.variables, config.complexity);
      const solution = BooleanSimplifier.simplify(expression);

      newExercises.push({
        id: `exercise-${Date.now()}-${i}`,
        expression,
        difficulty: BooleanSimplifier.calculateComplexity(expression),
        expectedTheorems: solution.steps.map(s => s.theoremId),
        solution: config.showSolutions ? solution : undefined,
      });
    }

    setExercises(newExercises);
    setShowSolutions(false);
  };

  const exportToText = () => {
    let text = '# Lista de Exercícios - Álgebra Booleana\n\n';
    text += `Gerado em: ${new Date().toLocaleDateString()}\n`;
    text += `Total de exercícios: ${exercises.length}\n`;
    text += `Variáveis: ${config.variables}\n`;
    text += `Complexidade: ${config.complexity}\n\n`;
    text += '---\n\n';

    exercises.forEach((ex, index) => {
      text += `## Exercício ${index + 1}\n\n`;
      text += `**Simplifique a expressão:**\n\n`;
      text += `\`${ex.expression}\`\n\n`;
      
      if (showSolutions && ex.solution) {
        text += `### Solução\n\n`;
        text += `**Resultado:** \`${ex.solution.simplified}\`\n\n`;
        
        if (ex.solution.steps.length > 0) {
          text += `**Passos:**\n\n`;
          ex.solution.steps.forEach((step, i) => {
            text += `${i + 1}. \`${step.expression}\` - ${step.theorem}\n`;
          });
        }
        text += '\n';
      } else {
        text += `\n\n`;
      }
      
      text += '---\n\n';
    });

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `exercicios-algebra-booleana-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportToJSON = () => {
    const data = {
      metadata: {
        generatedAt: new Date().toISOString(),
        config,
        total: exercises.length,
      },
      exercises: exercises.map((ex, index) => ({
        number: index + 1,
        expression: ex.expression,
        difficulty: ex.difficulty,
        solution: showSolutions ? {
          simplified: ex.solution?.simplified,
          steps: ex.solution?.steps.map(s => ({
            expression: s.expression,
            theorem: s.theorem,
            explanation: s.explanation,
          })),
        } : undefined,
      })),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `exercicios-algebra-booleana-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Gerador de Exercícios
          </CardTitle>
          <CardDescription>
            Configure e gere listas de exercícios personalizadas para seus alunos
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="count">Quantidade de Exercícios</Label>
              <Input
                id="count"
                type="number"
                min={1}
                max={50}
                value={config.count}
                onChange={(e) => setConfig({ ...config, count: parseInt(e.target.value) || 1 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="variables">Número de Variáveis</Label>
              <Input
                id="variables"
                type="number"
                min={2}
                max={5}
                value={config.variables}
                onChange={(e) => setConfig({ ...config, variables: parseInt(e.target.value) || 2 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="complexity">
                Complexidade
                <Badge variant="outline" className="ml-2">
                  {config.complexity}
                </Badge>
              </Label>
              <Input
                id="complexity"
                type="range"
                min={1}
                max={5}
                value={config.complexity}
                onChange={(e) => setConfig({ ...config, complexity: parseInt(e.target.value) as 1 | 2 | 3 | 4 | 5 })}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Simples</span>
                <span>Complexo</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Gabarito</Label>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="showSolutions"
                  checked={config.showSolutions}
                  onChange={(e) => setConfig({ ...config, showSolutions: e.target.checked })}
                  className="h-4 w-4"
                />
                <Label htmlFor="showSolutions" className="cursor-pointer">
                  Incluir soluções no gabarito
                </Label>
              </div>
            </div>
          </div>

          <Button onClick={generateExercises} className="w-full gap-2">
            <Plus className="h-4 w-4" />
            Gerar Exercícios
          </Button>
        </CardContent>
      </Card>

      {/* Generated Exercises */}
      {exercises.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Exercícios Gerados</CardTitle>
                  <CardDescription>{exercises.length} exercícios criados</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowSolutions(!showSolutions)}
                    className="gap-2"
                  >
                    {showSolutions ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    {showSolutions ? 'Ocultar' : 'Ver'} Soluções
                  </Button>
                  <Button variant="outline" size="sm" onClick={generateExercises} className="gap-2">
                    <RefreshCw className="h-4 w-4" />
                    Gerar Novos
                  </Button>
                  <Button variant="outline" size="sm" onClick={exportToText} className="gap-2">
                    <FileDown className="h-4 w-4" />
                    TXT
                  </Button>
                  <Button variant="outline" size="sm" onClick={exportToJSON} className="gap-2">
                    <FileDown className="h-4 w-4" />
                    JSON
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <div className="space-y-4">
                  {exercises.map((exercise, index) => (
                    <div key={exercise.id}>
                      <Card>
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base">
                              Exercício {index + 1}
                            </CardTitle>
                            <div className="flex gap-2">
                              <Badge variant="outline">
                                {exercise.difficulty} ★
                              </Badge>
                              <Badge variant="secondary">
                                {config.variables} variáveis
                              </Badge>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div>
                            <p className="mb-2 text-sm font-medium text-muted-foreground">
                              Simplifique a expressão:
                            </p>
                            <code className="block rounded-lg bg-muted p-4 font-mono text-lg">
                              {exercise.expression}
                            </code>
                          </div>

                          {showSolutions && exercise.solution && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="space-y-3"
                            >
                              <Separator />
                              <div>
                                <p className="mb-2 text-sm font-medium text-muted-foreground">
                                  Resposta:
                                </p>
                                <code className="block rounded-lg bg-primary/10 p-4 font-mono text-lg text-primary">
                                  {exercise.solution.simplified}
                                </code>
                              </div>

                              {exercise.solution.steps.length > 0 && (
                                <div>
                                  <p className="mb-2 text-sm font-medium text-muted-foreground">
                                    Passo a passo:
                                  </p>
                                  <div className="space-y-2">
                                    {exercise.solution.steps.map((step, stepIndex) => (
                                      <div
                                        key={stepIndex}
                                        className="rounded-lg border bg-card p-3 text-sm"
                                      >
                                        <div className="flex items-center gap-2 mb-1">
                                          <Badge variant="outline" className="text-xs">
                                            {stepIndex + 1}
                                          </Badge>
                                          <span className="text-xs text-muted-foreground">
                                            {step.theorem}
                                          </span>
                                        </div>
                                        <code className="font-mono">{step.expression}</code>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </motion.div>
                          )}
                        </CardContent>
                      </Card>
                      {index < exercises.length - 1 && <Separator className="my-4" />}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {exercises.length === 0 && (
        <Card>
          <CardContent className="py-16 text-center">
            <Settings className="mx-auto h-16 w-16 text-muted-foreground opacity-20" />
            <p className="mt-4 text-muted-foreground">
              Configure os parâmetros e clique em "Gerar Exercícios"
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
