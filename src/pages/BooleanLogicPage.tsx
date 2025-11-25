import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { BooleanLogicTutor } from '@/widgets/boolean/BooleanLogicTutor';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Home } from 'lucide-react';
import type { BooleanWidgetConfig } from '@/types/boolean';

export default function BooleanLogicPage() {
  const [searchParams] = useSearchParams();
  const [config, setConfig] = useState<BooleanWidgetConfig>({
    title: 'Boolean Logic Tutor',
    theme: 'auto',
    enableChallenges: true,
    enableExerciseGenerator: true,
    showTruthTables: true,
    animationSpeed: 'normal',
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      // Parse configuration from URL parameters
      const configParam = searchParams.get('config');
      
      if (configParam) {
        const decodedConfig = JSON.parse(decodeURIComponent(configParam));
        setConfig((prev) => ({ ...prev, ...decodedConfig }));
      }

      // Individual parameters override config object
      const title = searchParams.get('title');
      const theme = searchParams.get('theme');
      const enableChallenges = searchParams.get('enableChallenges');
      const enableExerciseGenerator = searchParams.get('enableExerciseGenerator');
      const showTruthTables = searchParams.get('showTruthTables');
      const animationSpeed = searchParams.get('animationSpeed');

      setConfig((prev) => ({
        ...prev,
        ...(title && { title }),
        ...(theme && { theme: theme as 'light' | 'dark' | 'auto' }),
        ...(enableChallenges !== null && { enableChallenges: enableChallenges === 'true' }),
        ...(enableExerciseGenerator !== null && { enableExerciseGenerator: enableExerciseGenerator === 'true' }),
        ...(showTruthTables !== null && { showTruthTables: showTruthTables === 'true' }),
        ...(animationSpeed && { animationSpeed: animationSpeed as 'slow' | 'normal' | 'fast' }),
      }));

      setError(null);
    } catch (err) {
      setError('Erro ao carregar configuração. Usando configurações padrão.');
      console.error('Error parsing config:', err);
    }
  }, [searchParams]);

  return (
    <div className="container mx-auto max-w-7xl p-4">
      {/* Navigation */}
      <div className="mb-4">
        <Link to="/">
          <Button variant="ghost" className="gap-2">
            <Home className="h-4 w-4" />
            Voltar para Home
          </Button>
        </Link>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Widget */}
      <BooleanLogicTutor config={config} />
    </div>
  );
}
