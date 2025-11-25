import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BOOLEAN_THEOREMS, THEOREM_CATEGORIES, searchTheorems, getTheoremsByCategory } from '@/lib/boolean-theorems';
import type { BooleanTheorem } from '@/types/boolean';
import { Search, BookOpen, Lightbulb, Check } from 'lucide-react';

interface TheoremsViewerProps {
  onTheoremSelect?: (theorem: BooleanTheorem) => void;
  learnedTheorems?: string[];
}

export function TheoremsViewer({ onTheoremSelect, learnedTheorems = [] }: TheoremsViewerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTheorem, setSelectedTheorem] = useState<BooleanTheorem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredTheorems = searchQuery
    ? searchTheorems(searchQuery)
    : selectedCategory === 'all'
    ? BOOLEAN_THEOREMS
    : getTheoremsByCategory(selectedCategory as BooleanTheorem['category']);

  const handleTheoremClick = (theorem: BooleanTheorem) => {
    setSelectedTheorem(theorem);
    onTheoremSelect?.(theorem);
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar teoremas..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
        <ScrollArea className="w-full pb-2">
          <TabsList className="inline-flex w-max">
            <TabsTrigger value="all">Todos</TabsTrigger>
            {THEOREM_CATEGORIES.map((category) => (
              <TabsTrigger key={category.id} value={category.id}>
                <span className="mr-1">{category.icon}</span>
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </ScrollArea>

        <TabsContent value={selectedCategory} className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Theorems List */}
            <ScrollArea className="h-[600px] rounded-lg border p-4">
              <div className="space-y-3">
                {filteredTheorems.map((theorem) => {
                  const isLearned = learnedTheorems.includes(theorem.id);
                  const category = THEOREM_CATEGORIES.find(c => c.id === theorem.category);
                  
                  return (
                    <motion.div
                      key={theorem.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Card
                        className={`cursor-pointer transition-all hover:shadow-md ${
                          selectedTheorem?.id === theorem.id ? 'ring-2 ring-primary' : ''
                        }`}
                        onClick={() => handleTheoremClick(theorem)}
                      >
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-lg">{category?.icon}</span>
                                <CardTitle className="text-base">{theorem.name}</CardTitle>
                                {isLearned && (
                                  <Check className="h-4 w-4 text-green-500" />
                                )}
                              </div>
                              <CardDescription className="mt-1 text-xs">
                                {theorem.description}
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="rounded-lg bg-muted p-3 font-mono text-sm">
                            <div className="flex items-center gap-2">
                              <code className="text-primary">{theorem.formula.left}</code>
                              <span className="text-muted-foreground">≡</span>
                              <code className="text-primary">{theorem.formula.right}</code>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}

                {filteredTheorems.length === 0 && (
                  <div className="py-8 text-center text-muted-foreground">
                    <BookOpen className="mx-auto h-12 w-12 opacity-20" />
                    <p className="mt-2">Nenhum teorema encontrado</p>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Theorem Details */}
            <div className="h-[600px]">
              <AnimatePresence mode="wait">
                {selectedTheorem ? (
                  <motion.div
                    key={selectedTheorem.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  >
                    <ScrollArea className="h-full rounded-lg border p-6">
                      <div className="space-y-6">
                        {/* Header */}
                        <div>
                          <Badge variant="outline" className="mb-2">
                            {THEOREM_CATEGORIES.find(c => c.id === selectedTheorem.category)?.name}
                          </Badge>
                          <h2 className="text-2xl font-bold">{selectedTheorem.name}</h2>
                          <p className="mt-2 text-muted-foreground">{selectedTheorem.description}</p>
                        </div>

                        {/* Formula */}
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-sm">Fórmula</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-center gap-4 rounded-lg bg-muted p-6 font-mono text-lg">
                              <code className="font-semibold text-primary">
                                {selectedTheorem.formula.left}
                              </code>
                              <motion.span
                                className="text-2xl text-muted-foreground"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
                              >
                                ≡
                              </motion.span>
                              <code className="font-semibold text-primary">
                                {selectedTheorem.formula.right}
                              </code>
                            </div>
                          </CardContent>
                        </Card>

                        {/* Example */}
                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-sm">
                              <Lightbulb className="h-4 w-4" />
                              Exemplo Prático
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div>
                              <p className="mb-2 text-xs font-medium text-muted-foreground">Antes:</p>
                              <code className="block rounded bg-muted p-3 font-mono text-sm">
                                {selectedTheorem.example.before}
                              </code>
                            </div>
                            <div className="flex justify-center">
                              <motion.div
                                animate={{ y: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                              >
                                ↓
                              </motion.div>
                            </div>
                            <div>
                              <p className="mb-2 text-xs font-medium text-muted-foreground">Depois:</p>
                              <code className="block rounded bg-primary/10 p-3 font-mono text-sm text-primary">
                                {selectedTheorem.example.after}
                              </code>
                            </div>
                            <div className="rounded-lg bg-blue-50 p-3 dark:bg-blue-950">
                              <p className="text-sm text-blue-900 dark:text-blue-100">
                                💡 {selectedTheorem.example.explanation}
                              </p>
                            </div>
                          </CardContent>
                        </Card>

                        {/* Interactive Test (Future enhancement) */}
                        <Card className="border-dashed">
                          <CardContent className="p-6 text-center">
                            <p className="text-sm text-muted-foreground">
                              🎯 Teste sua compreensão deste teorema nos desafios!
                            </p>
                          </CardContent>
                        </Card>
                      </div>
                    </ScrollArea>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex h-full items-center justify-center rounded-lg border"
                  >
                    <div className="text-center text-muted-foreground">
                      <BookOpen className="mx-auto h-16 w-16 opacity-20" />
                      <p className="mt-4">Selecione um teorema para ver detalhes</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
