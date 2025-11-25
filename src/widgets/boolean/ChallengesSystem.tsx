import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CHALLENGES, getChallengesByLevel, getChallengeStats } from '@/lib/boolean-challenges';
import { BooleanSimplifier } from '@/lib/boolean-simplifier';
import type { Challenge, UserProgress } from '@/types/boolean';
import {
  Trophy,
  Star,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Target,
} from 'lucide-react';

const LEVEL_NAMES = {
  1: 'Iniciante',
  2: 'Básico',
  3: 'Intermediário',
  4: 'Avançado',
  5: 'Expert',
};

const LEVEL_COLORS = {
  1: 'bg-green-500',
  2: 'bg-blue-500',
  3: 'bg-yellow-500',
  4: 'bg-orange-500',
  5: 'bg-red-500',
};

export function ChallengesSystem() {
  const [progress, setProgress] = useState<UserProgress>({
    totalChallenges: CHALLENGES.length,
    completedChallenges: 0,
    totalPoints: 0,
    level: 1,
    challengeHistory: [],
    theoremsLearned: [],
  });

  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3 | 4 | 5>(1);

  const stats = getChallengeStats();

  useEffect(() => {
    // Load progress from localStorage
    const saved = localStorage.getItem('boolean-challenges-progress');
    if (saved) {
      try {
        setProgress(JSON.parse(saved));
      } catch {
        // Invalid data, keep default
      }
    }
  }, []);

  useEffect(() => {
    // Save progress to localStorage
    localStorage.setItem('boolean-challenges-progress', JSON.stringify(progress));
  }, [progress]);

  const startChallenge = (level: 1 | 2 | 3 | 4 | 5) => {
    const levelChallenges = getChallengesByLevel(level);
    const uncompletedChallenges = levelChallenges.filter(
      c => !progress.challengeHistory.find(h => h.challengeId === c.id && h.completed)
    );

    const challenge = uncompletedChallenges.length > 0
      ? uncompletedChallenges[0]
      : levelChallenges[0];

    setCurrentChallenge(challenge);
    setUserAnswer('');
    setShowResult(false);
    setIsCorrect(false);
    setShowHint(false);
    setHintIndex(0);
  };

  const checkAnswer = () => {
    if (!currentChallenge) return;

    const normalizedAnswer = BooleanSimplifier.normalize(userAnswer);
    const normalizedCorrect = BooleanSimplifier.normalize(currentChallenge.correctAnswer);
    
    let correct = false;

    if (currentChallenge.type === 'simplify') {
      correct = BooleanSimplifier.areEquivalent(normalizedAnswer, normalizedCorrect);
    } else if (currentChallenge.type === 'equivalence') {
      correct = userAnswer.toLowerCase() === currentChallenge.correctAnswer.toLowerCase();
    } else {
      correct = userAnswer.trim() === currentChallenge.correctAnswer;
    }

    setIsCorrect(correct);
    setShowResult(true);

    // Update progress
    if (correct) {
      const existingHistory = progress.challengeHistory.find(
        h => h.challengeId === currentChallenge.id
      );

      if (!existingHistory?.completed) {
        setProgress({
          ...progress,
          completedChallenges: progress.completedChallenges + 1,
          totalPoints: progress.totalPoints + currentChallenge.points,
          challengeHistory: [
            ...progress.challengeHistory.filter(h => h.challengeId !== currentChallenge.id),
            {
              challengeId: currentChallenge.id,
              completed: true,
              attempts: (existingHistory?.attempts || 0) + 1,
              score: currentChallenge.points,
              timeSpent: 0,
            },
          ],
        });
      }
    } else {
      const existingHistory = progress.challengeHistory.find(
        h => h.challengeId === currentChallenge.id
      );

      setProgress({
        ...progress,
        challengeHistory: [
          ...progress.challengeHistory.filter(h => h.challengeId !== currentChallenge.id),
          {
            challengeId: currentChallenge.id,
            completed: false,
            attempts: (existingHistory?.attempts || 0) + 1,
            score: 0,
            timeSpent: 0,
          },
        ],
      });
    }
  };

  const nextChallenge = () => {
    startChallenge(selectedLevel);
  };

  const showNextHint = () => {
    if (currentChallenge?.hints && hintIndex < currentChallenge.hints.length - 1) {
      setHintIndex(hintIndex + 1);
    }
    setShowHint(true);
  };

  const resetProgress = () => {
    if (confirm('Tem certeza que deseja resetar todo o progresso?')) {
      setProgress({
        totalChallenges: CHALLENGES.length,
        completedChallenges: 0,
        totalPoints: 0,
        level: 1,
        challengeHistory: [],
        theoremsLearned: [],
      });
      setCurrentChallenge(null);
    }
  };

  const getCompletionPercentage = () => {
    return Math.round((progress.completedChallenges / progress.totalChallenges) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                Seu Progresso
              </CardTitle>
              <CardDescription>Continue praticando para dominar a álgebra booleana!</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={resetProgress}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Resetar
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{progress.totalPoints}</div>
              <p className="text-sm text-muted-foreground">Pontos Totais</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{progress.completedChallenges}</div>
              <p className="text-sm text-muted-foreground">Desafios Completos</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{getCompletionPercentage()}%</div>
              <p className="text-sm text-muted-foreground">Conclusão</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progresso Geral</span>
              <span>{progress.completedChallenges} / {stats.total}</span>
            </div>
            <Progress value={getCompletionPercentage()} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Level Selection */}
      {!currentChallenge && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Escolha um Nível
            </CardTitle>
            <CardDescription>Selecione seu nível de dificuldade</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-5">
              {([1, 2, 3, 4, 5] as const).map((level) => {
                const levelChallenges = getChallengesByLevel(level);
                const completed = levelChallenges.filter(
                  c => progress.challengeHistory.find(h => h.challengeId === c.id && h.completed)
                ).length;

                return (
                  <motion.div
                    key={level}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Card
                      className="cursor-pointer transition-all hover:shadow-lg"
                      onClick={() => {
                        setSelectedLevel(level);
                        startChallenge(level);
                      }}
                    >
                      <CardContent className="p-4 text-center">
                        <div className={`mx-auto mb-2 h-12 w-12 rounded-full ${LEVEL_COLORS[level]} flex items-center justify-center text-white font-bold text-xl`}>
                          {level}
                        </div>
                        <h3 className="font-semibold">{LEVEL_NAMES[level]}</h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          {completed} / {levelChallenges.length}
                        </p>
                        <div className="mt-2 flex justify-center gap-1">
                          {Array.from({ length: level }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Current Challenge */}
      <AnimatePresence mode="wait">
        {currentChallenge && (
          <motion.div
            key={currentChallenge.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge className={LEVEL_COLORS[currentChallenge.level]}>
                      Nível {currentChallenge.level} - {LEVEL_NAMES[currentChallenge.level]}
                    </Badge>
                    <Badge variant="outline">{currentChallenge.points} pontos</Badge>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setCurrentChallenge(null)}>
                    Voltar
                  </Button>
                </div>
                <CardTitle className="text-xl">{currentChallenge.question}</CardTitle>
                {currentChallenge.expression && (
                  <div className="mt-2 rounded-lg bg-muted p-4">
                    <code className="font-mono text-lg">{currentChallenge.expression}</code>
                  </div>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Answer Input */}
                {!showResult && (
                  <>
                    {currentChallenge.options ? (
                      <div className="space-y-2">
                        {currentChallenge.options.map((option) => (
                          <Button
                            key={option}
                            variant={userAnswer === option ? 'default' : 'outline'}
                            className="w-full justify-start"
                            onClick={() => setUserAnswer(option)}
                          >
                            {option}
                          </Button>
                        ))}
                      </div>
                    ) : currentChallenge.type === 'equivalence' ? (
                      <div className="flex gap-2">
                        <Button
                          variant={userAnswer === 'Sim' ? 'default' : 'outline'}
                          className="flex-1"
                          onClick={() => setUserAnswer('Sim')}
                        >
                          Sim
                        </Button>
                        <Button
                          variant={userAnswer === 'Não' ? 'default' : 'outline'}
                          className="flex-1"
                          onClick={() => setUserAnswer('Não')}
                        >
                          Não
                        </Button>
                      </div>
                    ) : (
                      <Input
                        placeholder="Digite sua resposta..."
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && userAnswer && checkAnswer()}
                        className="font-mono"
                      />
                    )}

                    {/* Hints */}
                    {currentChallenge.hints && currentChallenge.hints.length > 0 && (
                      <div className="space-y-2">
                        {!showHint && (
                          <Button variant="outline" size="sm" onClick={showNextHint} className="gap-2">
                            <Lightbulb className="h-4 w-4" />
                            Ver Dica
                          </Button>
                        )}
                        {showHint && (
                          <Alert>
                            <Lightbulb className="h-4 w-4" />
                            <AlertDescription>
                              {currentChallenge.hints[hintIndex]}
                            </AlertDescription>
                          </Alert>
                        )}
                      </div>
                    )}

                    <Button
                      onClick={checkAnswer}
                      disabled={!userAnswer}
                      className="w-full gap-2"
                    >
                      Verificar Resposta
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </>
                )}

                {/* Result */}
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4"
                  >
                    <Alert variant={isCorrect ? 'default' : 'destructive'}>
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )}
                      <AlertDescription>
                        {isCorrect ? (
                          <div>
                            <strong>Parabéns! 🎉</strong>
                            <p>Você ganhou {currentChallenge.points} pontos!</p>
                          </div>
                        ) : (
                          <div>
                            <strong>Resposta incorreta</strong>
                            <p>A resposta correta é: <code>{currentChallenge.correctAnswer}</code></p>
                          </div>
                        )}
                      </AlertDescription>
                    </Alert>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Explicação</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">{currentChallenge.explanation}</p>
                      </CardContent>
                    </Card>

                    <Button onClick={nextChallenge} className="w-full gap-2">
                      Próximo Desafio
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
