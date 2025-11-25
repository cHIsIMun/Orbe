import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { ExpressionSimplifier } from './ExpressionSimplifier';
import { TheoremsViewer } from './TheoremsViewer';
import { ChallengesSystem } from './ChallengesSystem';
import { ExerciseGenerator } from './ExerciseGenerator';
import type { BooleanWidgetConfig } from '@/types/boolean';
import { Zap, BookOpen, Trophy, FileText } from 'lucide-react';
import './BooleanLogic.css';

interface BooleanLogicTutorProps {
  config?: BooleanWidgetConfig;
}

export function BooleanLogicTutor({ config }: BooleanLogicTutorProps) {
  const [activeTab, setActiveTab] = useState('simplifier');

  const {
    title = 'Boolean Logic Tutor',
    enableChallenges = true,
    enableExerciseGenerator = true,
  } = config || {};

  return (
    <div className="w-full space-y-4">
      {/* Header */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="text-muted-foreground">
              Aprenda álgebra booleana de forma interativa e divertida
            </p>
          </div>
          <div className="flex gap-2">
            <div className="rounded-full bg-primary/10 p-3">
              <Zap className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>
      </Card>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="simplifier" className="gap-2">
            <Zap className="h-4 w-4" />
            Simplificador
          </TabsTrigger>
          <TabsTrigger value="theorems" className="gap-2">
            <BookOpen className="h-4 w-4" />
            Teoremas
          </TabsTrigger>
          {enableChallenges && (
            <TabsTrigger value="challenges" className="gap-2">
              <Trophy className="h-4 w-4" />
              Desafios
            </TabsTrigger>
          )}
          {enableExerciseGenerator && (
            <TabsTrigger value="exercises" className="gap-2">
              <FileText className="h-4 w-4" />
              Gerar Exercícios
            </TabsTrigger>
          )}
        </TabsList>

        <div className="mt-6">
          <TabsContent value="simplifier">
            <ExpressionSimplifier />
          </TabsContent>

          <TabsContent value="theorems">
            <TheoremsViewer />
          </TabsContent>

          {enableChallenges && (
            <TabsContent value="challenges">
              <ChallengesSystem />
            </TabsContent>
          )}

          {enableExerciseGenerator && (
            <TabsContent value="exercises">
              <ExerciseGenerator />
            </TabsContent>
          )}
        </div>
      </Tabs>

      {/* Footer Info */}
      <Card className="p-4">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex gap-4">
            <span>💡 Sintaxe: + (OR) | · ou . (AND) | ' (NOT)</span>
          </div>
          <div>
            <span>Desenvolvido com ❤️ para educação</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
