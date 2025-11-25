import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { BooleanSimplifier } from '@/lib/boolean-simplifier';
import type { SimplificationResult } from '@/types/boolean';
import {
  Play,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  ChevronsRight,
  CheckCircle2,
  AlertCircle,
  Zap,
  Table2,
} from 'lucide-react';

export function ExpressionSimplifier() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState<SimplificationResult | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [showAllSteps, setShowAllSteps] = useState(false);
  const [showTruthTable, setShowTruthTable] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSimplify = () => {
    if (!expression.trim()) {
      setError('Digite uma expressão booleana');
      return;
    }

    try {
      const simplified = BooleanSimplifier.simplify(expression);
      setResult(simplified);
      setCurrentStep(0);
      setShowAllSteps(false);
      setError(null);
    } catch {
      setError('Erro ao simplificar a expressão. Verifique a sintaxe.');
      setResult(null);
    }
  };

  const handleReset = () => {
    setExpression('');
    setResult(null);
    setCurrentStep(0);
    setShowAllSteps(false);
    setShowTruthTable(false);
    setError(null);
  };

  const handleNextStep = () => {
    if (result && currentStep < result.steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleShowAll = () => {
    setShowAllSteps(true);
    if (result) {
      setCurrentStep(result.steps.length);
    }
  };

  const getCurrentExpression = () => {
    if (!result) return '';
    if (currentStep === 0) return result.original;
    return result.steps[currentStep - 1].expression;
  };

  const truthTable = result ? BooleanSimplifier.generateTruthTable(result.simplified) : null;

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Simplificador de Expressões Booleanas
          </CardTitle>
          <CardDescription>
            Use + (OR), · ou . (AND), ' (NOT). Exemplos: A+B, A.B, A'B+AB
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Ex: A+A'B, A.B+A.B', A+AB (use . ou · para AND)"
              value={expression}
              onChange={(e) => setExpression(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSimplify()}
              className="font-mono"
            />
            <Button onClick={handleSimplify} className="gap-2">
              <Play className="h-4 w-4" />
              Simplificar
            </Button>
            {result && (
              <Button onClick={handleReset} variant="outline" className="gap-2">
                <RotateCcw className="h-4 w-4" />
                Limpar
              </Button>
            )}
          </div>

          {/* Example suggestions */}
          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground">Exemplos:</span>
            {["A+A'B", "A·B+A·B'", "A+A·B", "A·(A+B)", "A+0", "A·1"].map((ex) => (
              <Badge
                key={ex}
                variant="outline"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                onClick={() => setExpression(ex)}
              >
                {ex}
              </Badge>
            ))}
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Results Section */}
      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Summary */}
            <Card>
              <CardContent className="pt-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="mb-2 text-sm font-medium text-muted-foreground">Expressão Original</p>
                    <code className="block rounded-lg bg-muted p-4 font-mono text-lg">
                      {result.original}
                    </code>
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-medium text-muted-foreground">Expressão Simplificada</p>
                    <code className="block rounded-lg bg-primary/10 p-4 font-mono text-lg text-primary">
                      {result.simplified}
                    </code>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Badge variant={result.equivalenceVerified ? 'default' : 'destructive'}>
                      {result.equivalenceVerified ? (
                        <>
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          Equivalência verificada
                        </>
                      ) : (
                        <>
                          <AlertCircle className="mr-1 h-3 w-3" />
                          Verificação falhou
                        </>
                      )}
                    </Badge>
                    <Badge variant="outline">
                      {result.steps.length} {result.steps.length === 1 ? 'passo' : 'passos'}
                    </Badge>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowTruthTable(!showTruthTable)}
                    className="gap-2"
                  >
                    <Table2 className="h-4 w-4" />
                    {showTruthTable ? 'Ocultar' : 'Ver'} Tabela Verdade
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Truth Table */}
            <AnimatePresence>
              {showTruthTable && truthTable && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Tabela Verdade</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-sm">
                          <thead>
                            <tr className="border-b">
                              {truthTable.variables.map((v) => (
                                <th key={v} className="p-2 text-center font-mono font-semibold">
                                  {v}
                                </th>
                              ))}
                              <th className="p-2 text-center font-semibold">Resultado</th>
                            </tr>
                          </thead>
                          <tbody>
                            {truthTable.rows.map((row, i) => (
                              <tr key={i} className="border-b hover:bg-muted/50">
                                {truthTable.variables.map((v) => (
                                  <td key={v} className="p-2 text-center font-mono">
                                    {row.inputs[v] ? '1' : '0'}
                                  </td>
                                ))}
                                <td
                                  className={`p-2 text-center font-mono font-semibold ${
                                    row.output ? 'text-green-600' : 'text-red-600'
                                  }`}
                                >
                                  {row.output ? '1' : '0'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Step-by-Step Simplification */}
            {result.steps.length > 0 && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Simplificação Passo a Passo</CardTitle>
                    {!showAllSteps && (
                      <Button variant="outline" size="sm" onClick={handleShowAll} className="gap-2">
                        <ChevronsRight className="h-4 w-4" />
                        Ver todos os passos
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Step Navigation */}
                  {!showAllSteps && (
                    <div className="flex items-center justify-between rounded-lg bg-muted p-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handlePrevStep}
                        disabled={currentStep === 0}
                        className="gap-2"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Anterior
                      </Button>
                      <Badge variant="secondary">
                        Passo {currentStep} de {result.steps.length}
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleNextStep}
                        disabled={currentStep >= result.steps.length}
                        className="gap-2"
                      >
                        Próximo
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {/* Steps Display */}
                  <div className="space-y-3">
                    <AnimatePresence mode="wait">
                      {showAllSteps ? (
                        // Show all steps
                        <motion.div
                          key="all-steps"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="space-y-3"
                        >
                          {/* Initial expression */}
                          <div className="rounded-lg border-2 border-muted p-4">
                            <p className="mb-2 text-xs font-medium text-muted-foreground">Inicial:</p>
                            <code className="block font-mono text-lg">{result.original}</code>
                          </div>

                          {/* All steps */}
                          {result.steps.map((step, index) => (
                            <div key={index} className="space-y-2">
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <ChevronRight className="h-4 w-4" />
                                <Badge variant="outline" className="text-xs">
                                  {step.theorem}
                                </Badge>
                                <span className="text-xs">{step.explanation}</span>
                              </div>
                              <div className="rounded-lg border-2 border-primary/20 bg-primary/5 p-4">
                                <code className="block font-mono text-lg text-primary">
                                  {step.expression}
                                </code>
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      ) : (
                        // Show current step only
                        <motion.div
                          key={currentStep}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-4"
                        >
                          <div className="rounded-lg border-2 border-muted p-4">
                            <p className="mb-2 text-xs font-medium text-muted-foreground">
                              {currentStep === 0 ? 'Expressão Atual:' : `Após Passo ${currentStep}:`}
                            </p>
                            <code className="block font-mono text-lg">{getCurrentExpression()}</code>
                          </div>

                          {currentStep > 0 && currentStep <= result.steps.length && (
                            <div className="rounded-lg border-2 border-primary/20 bg-primary/5 p-4">
                              <div className="mb-3 flex items-center gap-2">
                                <Badge variant="default" className="text-xs">
                                  {result.steps[currentStep - 1].theorem}
                                </Badge>
                              </div>
                              <p className="mb-3 text-sm text-muted-foreground">
                                {result.steps[currentStep - 1].explanation}
                              </p>
                              <code className="block font-mono text-lg text-primary">
                                {result.steps[currentStep - 1].expression}
                              </code>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </CardContent>
              </Card>
            )}

            {result.steps.length === 0 && (
              <Card>
                <CardContent className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-green-500" />
                  <p className="mt-2 font-medium">Expressão já está simplificada!</p>
                  <p className="text-sm text-muted-foreground">
                    Nenhuma simplificação adicional é possível.
                  </p>
                </CardContent>
              </Card>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
