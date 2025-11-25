# Boolean Logic Tutor - Widget Educacional

## 📚 Visão Geral

O **Boolean Logic Tutor** é um widget educacional interativo completo para ensino de álgebra booleana. Combina quatro ferramentas poderosas em uma única interface:

1. **Simplificador de Expressões** - Simplificação passo a passo com teoremas aplicados
2. **Biblioteca de Teoremas** - Referência interativa com exemplos e explicações
3. **Sistema de Desafios** - Gamificação com 5 níveis de dificuldade
4. **Gerador de Exercícios** - Ferramenta para professores criarem listas personalizadas

## 🎯 Funcionalidades Principais

### 1. Simplificador de Expressões

- ✅ Input de expressões booleanas
- ✅ Simplificação passo a passo
- ✅ Destaque dos teoremas aplicados
- ✅ Navegação entre passos (anterior/próximo)
- ✅ Visualização completa de todos os passos
- ✅ Geração de tabela verdade
- ✅ Verificação de equivalência

**Exemplo de uso:**
```
Input: A + A'B
Passo 1: A + A'B → (Absorção Tipo 3)
Resultado: A + B
```

### 2. Biblioteca de Teoremas

**Categorias incluídas:**
- 🔑 Identidade (A+0=A, A·1=A)
- ⭕ Nulo (A+1=1, A·0=0)
- ♾️ Idempotência (A+A=A, A·A=A)
- 🔄 Complemento (A+A'=1, A·A'=0)
- ↔️ Comutatividade
- 🔗 Associatividade
- 📐 Distributividade
- 🧲 Absorção
- 🎭 De Morgan
- 🤝 Consenso

**Para cada teorema:**
- Fórmula matemática
- Descrição detalhada
- Exemplo prático
- Explicação didática

### 3. Sistema de Desafios

**5 Níveis de Dificuldade:**
1. **Iniciante** - Leis básicas (Identidade, Nulo)
2. **Básico** - Complemento e Idempotência
3. **Intermediário** - Absorção
4. **Avançado** - De Morgan e Distributiva
5. **Expert** - Combinações complexas e Consenso

**Tipos de desafios:**
- 📝 Simplificar expressão
- 🎯 Identificar teorema aplicado
- 🔍 Encontrar erro na simplificação
- ✔️ Verificar equivalência

**Gamificação:**
- Sistema de pontos
- Progresso salvo localmente
- Feedback imediato
- Dicas contextuais
- Rastreamento de conquistas

### 4. Gerador de Exercícios

**Configurações:**
- Quantidade de exercícios (1-50)
- Número de variáveis (2-5)
- Nível de complexidade (1-5)
- Incluir/excluir gabarito com soluções

**Exportação:**
- 📄 Formato TXT para impressão
- 📊 Formato JSON para integração

## 🚀 Como Usar

### Acesso Direto
```
http://localhost:5173/boolean-logic
```

### Com Configurações via URL
```
http://localhost:5173/boolean-logic?title=Meu%20Curso&enableChallenges=true
```

### Parâmetros Suportados

| Parâmetro | Tipo | Padrão | Descrição |
|-----------|------|--------|-----------|
| `title` | string | "Boolean Logic Tutor" | Título do widget |
| `theme` | 'light' \| 'dark' \| 'auto' | 'auto' | Tema visual |
| `enableChallenges` | boolean | true | Habilitar desafios |
| `enableExerciseGenerator` | boolean | true | Habilitar gerador |
| `showTruthTables` | boolean | true | Mostrar tabelas verdade |
| `animationSpeed` | 'slow' \| 'normal' \| 'fast' | 'normal' | Velocidade animações |

### Exemplo com JSON
```
http://localhost:5173/boolean-logic?config=%7B%22title%22%3A%22Curso%20de%20L%C3%B3gica%22%2C%22theme%22%3A%22dark%22%7D
```

## 📖 Sintaxe de Expressões

### Operadores Suportados

| Operador | Significado | Exemplo |
|----------|-------------|---------|
| `+` | OR (Soma Lógica) | `A + B` |
| `·` ou `*` | AND (Produto Lógico) | `A · B` |
| `'` ou `!` | NOT (Complemento) | `A'` |
| `( )` | Agrupamento | `(A + B)` |

### Exemplos de Expressões Válidas

```
A + B
A · B + C
A + A'B
(A + B) · (A + C)
A · B + A · B' + A' · B
(A' + B) · (A' + B')
```

## 🎓 Casos de Uso

### Para Estudantes
- ✅ Aprender teoremas booleanos
- ✅ Praticar simplificação de expressões
- ✅ Verificar respostas de exercícios
- ✅ Progredir por níveis de dificuldade

### Para Professores
- ✅ Gerar listas de exercícios customizadas
- ✅ Demonstrar simplificações em aula
- ✅ Criar material didático com gabarito
- ✅ Acompanhar conceitos ensinados

### Para Desenvolvedores
- ✅ Integrar em LMS/plataformas educacionais
- ✅ Embedar via iframe
- ✅ Customizar aparência e funcionalidades
- ✅ Exportar dados em JSON

## 🔧 Estrutura de Arquivos

```
src/
├── types/
│   └── boolean.ts                    # Tipos TypeScript
├── lib/
│   ├── boolean-theorems.ts          # Biblioteca de teoremas
│   ├── boolean-simplifier.ts        # Parser e simplificador
│   └── boolean-challenges.ts        # Base de desafios
├── widgets/
│   └── boolean/
│       ├── BooleanLogicTutor.tsx    # Componente principal
│       ├── ExpressionSimplifier.tsx # Simplificador
│       ├── TheoremsViewer.tsx       # Visualizador de teoremas
│       ├── ChallengesSystem.tsx     # Sistema de desafios
│       ├── ExerciseGenerator.tsx    # Gerador de exercícios
│       └── BooleanLogic.css         # Estilos e animações
└── pages/
    └── BooleanLogicPage.tsx         # Página wrapper
```

## 🎨 Personalização

### Temas
O widget suporta modo claro, escuro e automático (segue preferência do sistema).

### Cores
Utiliza o sistema de tokens CSS do Tailwind/shadcn, permitindo fácil customização via `--primary`, `--secondary`, etc.

### Animações
Velocidade configurável: `slow` (aprendizado), `normal` (padrão), `fast` (revisão).

## 📊 Dados e Persistência

### LocalStorage
- Progresso dos desafios salvo automaticamente
- Pontuação e nível do usuário
- Teoremas aprendidos

### Reset
Botão "Resetar" disponível na aba de Desafios para limpar progresso.

## 🌐 Integração

### Iframe Simples
```html
<iframe 
  src="https://seu-dominio.com/boolean-logic"
  width="100%"
  height="800"
  frameborder="0"
></iframe>
```

### Iframe com Configurações
```html
<iframe 
  src="https://seu-dominio.com/boolean-logic?title=Meu+Curso&theme=dark"
  width="100%"
  height="800"
  frameborder="0"
></iframe>
```

## 🧪 Tecnologias Utilizadas

- **React** - Framework UI
- **TypeScript** - Type safety
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes UI
- **Framer Motion** - Animações
- **Radix UI** - Componentes acessíveis
- **React Router** - Navegação

## 📝 Teoremas Implementados

Total de **20 teoremas** organizados em 10 categorias, cobrindo:
- Leis básicas (Identidade, Nulo)
- Propriedades fundamentais (Idempotência, Complemento)
- Operações (Comutatividade, Associatividade, Distributividade)
- Simplificações avançadas (Absorção, De Morgan, Consenso)

## 🎯 Desafios Disponíveis

Total de **25+ desafios** distribuídos em 5 níveis, incluindo:
- Simplificações básicas
- Identificação de teoremas
- Detecção de erros
- Verificação de equivalência

## 🚧 Melhorias Futuras

Possíveis expansões:
- [ ] Mapa de Karnaugh interativo
- [ ] Visualizador de circuitos lógicos
- [ ] Mais tipos de desafios (arrastar e soltar, múltipla escolha)
- [ ] Sistema de conquistas e badges
- [ ] Exportação de progresso para PDF
- [ ] Modo multiplayer/competitivo
- [ ] Integração com APIs educacionais (Canvas, Moodle)

## 📄 Licença

Este widget faz parte do projeto **Orbe - Widgets Educacionais**.

---

**Desenvolvido com ❤️ para educação em lógica digital e álgebra booleana**
