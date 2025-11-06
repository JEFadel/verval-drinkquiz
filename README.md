# Quiz para saber qual o seu drink ideal

Sistema de quiz interativo desenvolvido com **Angular 19**, aplicando metodologias **TDD (Test-Driven Development)** e **BDD (Behavior-Driven Development)** para garantir qualidade e manutenibilidade do código.

## Índice

- [Visão Geral](#visão-geral)
- [Funcionalidades Principais](#funcionalidades-principais)
- [Metodologias Aplicadas](#metodologias-aplicadas)
- [Arquitetura e Estrutura](#arquitetura-e-estrutura)
- [Especificações BDD](#especificações-bdd)
- [Testes Automatizados](#testes-automatizados)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Como Executar](#como-executar)
- [Como Testar](#como-testar)
- [Solução de Problemas](#solução-de-problemas)

## Visão Geral

O **Quiz para saber qual o seu drink ideal** é uma aplicação web que permite aos usuários descobrirem qual drink combina com sua personalidade através de um questionário interativo. O sistema também oferece uma área administrativa para gerenciar as perguntas do quiz.

### Principais Características

- **Duas funcionalidades principais**: Quiz interativo e Administração de perguntas
- **Persistência local**: Uso de localStorage (sem necessidade de APIs ou banco de dados)
- **7 perguntas pré-cadastradas** sobre preferências de drinks
- **Sistema de categorização** que identifica o drink ideal
- **Imagens dos drinks** obtidas do Unsplash
- **Interface responsiva** com tema escuro moderno
- **Ícones Lucide** para UI moderna
- **100% testado** com TDD e BDD (48 testes)

## Funcionalidades Principais

### 1. Quiz Interativo

Permite que os usuários respondam perguntas e descubram seu drink ideal.

**Recursos:**

- Inicialização do quiz com validação de perguntas disponíveis
- Navegação sequencial pelas perguntas
- Barra de progresso visual
- Seleção de respostas com feedback imediato
- Cálculo automático do drink ideal baseado nas respostas
- **Exibição de imagem do drink recomendado**
- Exibição de resultado personalizado com descrição
- Opção de refazer o quiz

**Drinks Possíveis:**

- **Piña Colada** - Para perfis doces (sweet)
- **Negroni** - Para perfis amargos (bitter)
- **Caipirinha** - Para perfis cítricos (citric)
- **Old Fashioned** - Para perfis fortes (strong)
- **Mojito** - Para perfis suaves (soft)
- **White Russian** - Para perfis cremosos (creamy)
- **Sex on the Beach** - Para perfis frutados (fruity)

### 2. Administração de Perguntas

Permite adicionar, visualizar e remover perguntas do quiz.

**Recursos:**

- Formulário para cadastro de novas perguntas
- Adicionar múltiplas alternativas (mínimo 2)
- Associar cada alternativa a uma categoria de drink
- Visualizar todas as perguntas cadastradas
- Excluir perguntas com confirmação
- Contador de perguntas cadastradas
- Validações de formulário

## Metodologias Aplicadas

### TDD (Test-Driven Development)

O desenvolvimento seguiu o ciclo Red-Green-Refactor do TDD:

1. **Red**: Escrever teste que falha
2. **Green**: Implementar código mínimo para passar
3. **Refactor**: Melhorar o código mantendo os testes passando

**Benefícios obtidos:**

- Código mais confiável e com menos bugs
- Design de código mais limpo e modular
- Documentação viva através dos testes
- Facilidade para refatoração

### BDD (Behavior-Driven Development)

Os testes foram escritos seguindo o padrão BDD com estrutura Given-When-Then:

```typescript
Given [contexto inicial]
When [ação executada]
Then [resultado esperado]
```

**Exemplo real do código:**
```typescript
it('Given perguntas no storage, When componente inicializa, Then deve carregar as perguntas', () => {
  const mockQuestions: Question[] = [
    { id: '1', text: 'Pergunta 1?', answers: [] }
  ];
  
  storageService.saveQuestions(mockQuestions);
  component.ngOnInit();

  expect(component.questions.length).toBe(1);
});
```

## Arquitetura e Estrutura

### Estrutura de Pastas

```
src/app/
├── models/
│   └── question.model.ts              # Interfaces e tipos de dados
├── services/
│   ├── quiz-storage.service.ts        # Gerenciamento de localStorage
│   ├── quiz-storage.service.spec.ts   # Testes do storage service
│   ├── quiz-initializer.service.ts    # Inicialização de perguntas padrão
│   └── quiz-initializer.service.spec.ts
├── components/
│   ├── quiz/
│   │   ├── quiz.component.ts          # Lógica do quiz
│   │   ├── quiz.component.html        # Template do quiz
│   │   ├── quiz.component.css         # Estilos do quiz
│   │   └── quiz.component.spec.ts     # Testes BDD do quiz
│   └── admin-questions/
│       ├── admin-questions.component.ts    # Lógica de administração
│       ├── admin-questions.component.html  # Template de administração
│       ├── admin-questions.component.css   # Estilos de administração
│       └── admin-questions.component.spec.ts
└── app.component.ts                   # Componente raiz com navegação
```

### Modelos de Dados

```typescript
// Estrutura de uma pergunta
interface Question {
  id: string;
  text: string;
  answers: Answer[];
}

// Estrutura de uma resposta
interface Answer {
  id: string;
  text: string;
  drinkCategory: string;
}

// Estrutura de resposta do usuário
interface UserAnswer {
  questionId: string;
  answerId: string;
  drinkCategory: string;
}

// Estrutura do resultado
interface QuizResult {
  drinkName: string;
  description: string;
  category: string;
}
```

### Camadas da Aplicação

1. **Camada de Apresentação**: Componentes Angular (Quiz e Admin)
2. **Camada de Serviços**: QuizStorageService e QuizInitializerService
3. **Camada de Dados**: localStorage do navegador
4. **Camada de Modelos**: Interfaces TypeScript

## Cenários BDD Implementados

### Feature: Gerenciamento de Perguntas

**Scenario 1: Carregar perguntas existentes**
- Given: Perguntas existentes no storage
- When: Componente inicializa
- Then: Deve carregar todas as perguntas

**Scenario 2: Adicionar nova pergunta**
- Given: Formulário válido com pergunta e alternativas
- When: Usuário salva a pergunta
- Then: Pergunta é adicionada ao storage

**Scenario 3: Validar pergunta vazia**
- Given: Campo de pergunta vazio
- When: Usuário tenta salvar
- Then: Sistema exibe alerta e não salva

**Scenario 4: Validar mínimo de alternativas**
- Given: Menos de 2 alternativas válidas
- When: Usuário tenta salvar
- Then: Sistema exibe alerta e não salva

**Scenario 5: Remover pergunta**
- Given: Pergunta existente
- When: Usuário confirma exclusão
- Then: Pergunta é removida do storage

### Feature: Quiz Interativo

**Scenario 1: Iniciar quiz**
- Given: Perguntas disponíveis no sistema
- When: Usuário inicia o quiz
- Then: Quiz é configurado com estado inicial

**Scenario 2: Responder pergunta**
- Given: Quiz iniciado
- When: Usuário seleciona uma resposta
- Then: Resposta é salva e quiz avança

**Scenario 3: Finalizar quiz**
- Given: Última pergunta respondida
- When: Usuário seleciona resposta final
- Then: Quiz é finalizado e resultado calculado

**Scenario 4: Calcular resultado**
- Given: Todas as respostas coletadas
- When: Sistema calcula categoria dominante
- Then: Drink ideal é determinado e exibido

**Scenario 5: Reiniciar quiz**
- Given: Quiz finalizado
- When: Usuário escolhe fazer novamente
- Then: Estado é resetado e quiz reinicia

### Feature: Persistência de Dados

**Scenario 1: Salvar no localStorage**
- Given: Dados para persistir
- When: Serviço salva os dados
- Then: Dados são armazenados corretamente

**Scenario 2: Recuperar do localStorage**
- Given: Dados previamente salvos
- When: Serviço busca os dados
- Then: Dados são retornados corretamente

**Scenario 3: Limpar dados**
- Given: Dados existentes
- When: Serviço limpa os dados
- Then: Storage fica vazio

## Testes Automatizados

### Cobertura de Testes

O projeto possui **3 suítes de testes** principais:

#### 1. QuizStorageService (17 testes)

- Criação do serviço
- Salvar perguntas
- Recuperar perguntas
- Adicionar pergunta
- Deletar pergunta
- Salvar respostas do usuário
- Recuperar respostas do usuário
- Limpar respostas
- Limpar todos os dados

#### 2. QuizComponent (15 testes)

- Inicialização do componente
- Carregar perguntas
- Iniciar quiz
- Validar perguntas disponíveis
- Selecionar resposta
- Avançar para próxima pergunta
- Finalizar quiz
- Calcular resultado para cada categoria
- Reiniciar quiz
- Obter pergunta atual
- Calcular progresso

#### 3. AdminQuestionsComponent (12 testes)

- Inicialização do componente
- Carregar perguntas existentes
- Adicionar nova pergunta válida
- Validar pergunta vazia
- Validar mínimo de alternativas
- Deletar pergunta com confirmação
- Cancelar deleção
- Adicionar campo de alternativa
- Remover campo de alternativa
- Manter mínimo de alternativas
- Resetar formulário

#### 4. QuizInitializerService (5 testes)

- Inicializar perguntas padrão
- Não sobrescrever perguntas existentes
- Resetar para padrão
- Obter perguntas padrão
- Proteção de dados originais

**Total: 49 testes automatizados**

### Padrões de Teste Utilizados

1. **Arrange-Act-Assert (AAA)**
```typescript
// Arrange
const mockQuestion = { id: '1', text: 'Test?', answers: [] };

// Act
service.addQuestion(mockQuestion);

// Assert
expect(service.getQuestions().length).toBe(1);
```

2. **Given-When-Then (BDD)**
```typescript
it('Given formulário válido, When salvar pergunta, Then deve adicionar', () => {
  // Implementação do teste
});
```

3. **Test Doubles (Spies)**
```typescript
spyOn(window, 'alert');
component.saveQuestion();
expect(window.alert).toHaveBeenCalled();
```

## Tecnologias Utilizadas

### Core
- **Angular 19.1.0** - Framework principal
- **TypeScript 5.7.2** - Linguagem de programação
- **RxJS 7.8.0** - Programação reativa

### Testes
- **Jasmine 5.5.0** - Framework de testes
- **Karma 6.4.0** - Test runner
- **karma-jasmine** - Integração Jasmine/Karma
- **karma-coverage** - Cobertura de código

### Build e Deploy
- **Angular CLI 19.1.8** - Ferramenta de linha de comando
- **esbuild** - Bundler rápido
- **Angular SSR** - Server-Side Rendering

### Desenvolvimento
- **Angular Forms** - Formulários reativos
- **Angular Common** - Diretivas e pipes
- **Standalone Components** - Arquitetura moderna do Angular

## Como Executar

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Instalação

```bash
# Navegue até a pasta do projeto
cd quiz

# Instale as dependências
npm install
```

### Executar em Desenvolvimento

```bash
# Inicia o servidor de desenvolvimento
npm start
# Ou
ng serve
```

Acesse: `http://localhost:4200`

O servidor abrirá automaticamente no navegador.

### Build para Produção

```bash
# Gera build otimizado
npm run build

# Build com watch mode
npm run watch
```

Os arquivos de produção estarão em `dist/quiz/`

## Como Testar

### Executar Todos os Testes (Recomendado)

```bash
# Executa todos os testes uma vez (não trava)
npm test
```

Este comando executará os testes em modo headless e fechará automaticamente.

### Executar Testes em Watch Mode

```bash
# Abre o navegador e fica observando mudanças
npm run test:watch
```

**Nota**: Use Ctrl+C para encerrar o watch mode.

### Gerar Relatório de Cobertura

```bash
# Gera relatório de cobertura de código
npm run test:coverage
```

O relatório será gerado em `coverage/quiz/index.html`

### Executar Testes Manualmente

```bash
# Com ChromeHeadless (recomendado para CI/CD)
ng test --watch=false --browsers=ChromeHeadless

# Com Chrome visível
ng test --watch=false --browsers=Chrome
```

### Scripts Disponíveis

- `npm start` - Inicia servidor de desenvolvimento
- `npm test` - Executa testes uma vez (headless)
- `npm run test:watch` - Executa testes em modo watch
- `npm run test:coverage` - Gera relatório de cobertura
- `npm run build` - Build de produção
- `npm run watch` - Build em modo watch


## Perguntas Pré-cadastradas

O sistema vem com **7 perguntas padrão** que cobrem diferentes aspectos das preferências de drinks:

1. **Sabor Preferido** - Identifica se o usuário prefere doce, amargo, cítrico ou frutado
2. **Intensidade do Álcool** - Avalia a preferência por drinks fortes ou suaves
3. **Textura** - Determina se prefere cremoso, líquido ou granizado
4. **Momento de Consumo** - Identifica o horário preferido para drinks
5. **Ingrediente Favorito** - Descobre ingredientes que mais atraem
6. **Apresentação** - Avalia preferências visuais do drink
7. **Perfil Pessoal** - Conecta personalidade com tipo de drink

Cada pergunta possui **4 alternativas**, cada uma associada a uma categoria específica de drink.

## Funcionalidades de UI/UX

- Interface moderna com gradientes coloridos
- Animações suaves em transições
- Feedback visual em hover e cliques
- Barra de progresso do quiz
- Layout responsivo para mobile e desktop
- Mensagens de validação claras
- Confirmações antes de ações destrutivas

## Validações Implementadas

### Cadastro de Perguntas

- Texto da pergunta não pode ser vazio
- Mínimo de 2 alternativas obrigatórias
- Alternativas não podem estar vazias
- Confirmação antes de excluir pergunta

### Quiz

- Validação de perguntas disponíveis antes de iniciar
- Persistência automática das respostas
- Proteção contra perda de progresso

## Especificações BDD

### Feature: Gerenciamento de Perguntas do Quiz

Como administrador do quiz, eu quero poder gerenciar as perguntas para customizar a experiência do usuário.

**Scenario: Visualizar perguntas cadastradas**
- Given: Existem perguntas cadastradas no sistema
- When: Acesso a área de administração
- Then: Vejo a lista de todas as perguntas com suas alternativas

**Scenario: Adicionar nova pergunta válida**
- Given: Estou na área de administração
- When: Preencho texto da pergunta, adiciono 2+ alternativas válidas e salvo
- Then: Pergunta é adicionada ao localStorage e aparece na lista

**Scenario: Validar pergunta sem texto**
- Given: Campo de pergunta vazio
- When: Tento salvar
- Then: Sistema exibe alerta e não salva

**Scenario: Validar mínimo de alternativas**
- Given: Menos de 2 alternativas válidas
- When: Tento salvar
- Then: Sistema exibe alerta e não salva

**Scenario: Remover pergunta**
- Given: Pergunta existente
- When: Clico em excluir e confirmo
- Then: Pergunta é removida do localStorage

### Feature: Realização do Quiz

Como usuário, eu quero responder um quiz personalizado para descobrir qual drink combina comigo.

**Scenario: Iniciar o quiz**
- Given: Perguntas cadastradas
- When: Clico em "Começar Quiz"
- Then: Quiz inicia, vejo primeira pergunta e barra de progresso

**Scenario: Responder pergunta**
- Given: Quiz em andamento
- When: Seleciono uma alternativa
- Then: Resposta é registrada, avanço para próxima pergunta

**Scenario: Finalizar quiz**
- Given: Última pergunta
- When: Seleciono resposta final
- Then: Quiz finaliza, resultado é calculado e exibido com imagem

**Scenario: Refazer quiz**
- Given: Quiz finalizado
- When: Clico em "Fazer Novamente"
- Then: Estado é resetado e quiz reinicia

### Feature: Cálculo do Drink Ideal

O sistema calcula o drink ideal baseado na categoria dominante das respostas:
- **sweet** → Piña Colada
- **bitter** → Negroni
- **citric** → Caipirinha
- **strong** → Old Fashioned
- **soft** → Mojito
- **creamy** → White Russian
- **fruity** → Sex on the Beach

### Feature: Persistência de Dados

**Scenario: Salvar no localStorage**
- Given: Dados para persistir
- When: Serviço salva os dados
- Then: Dados ficam armazenados e podem ser recuperados

**Scenario: Limpar dados**
- Given: Dados existentes
- When: Usuário refaz quiz
- Then: Respostas antigas são removidas

## Próximos Passos (Melhorias Futuras)

- [ ] Adicionar mais categorias de drinks
- [ ] Implementar sistema de compartilhamento de resultados
- [ ] Adicionar animações mais elaboradas
- [ ] Adicionar internacionalização (i18n)
- [ ] Implementar analytics de respostas
- [ ] Criar sistema de backup/restore de perguntas

---

## Solução de Problemas

### npm test não fecha o Chrome
Use o script configurado:
```bash
npm test
```

Para ver os testes no navegador:
```bash
npm run test:watch
```
Pressione Ctrl+C para encerrar.

### Erro de build ou servidor não inicia
```bash
rm -r .angular
rm -r dist
npm install
npm start
```

### Porta 4200 já está em uso
```bash
ng serve --port 4300
```

Ou mate o processo:
```powershell
netstat -ano | findstr :4200
taskkill /F /PID <PID>
```

### localStorage não funciona
Certifique-se de:
1. Acessar via `http://localhost:4200`
2. JavaScript habilitado
3. Não estar em modo anônimo/privado

Para limpar:
```javascript
localStorage.clear()
```

### Comandos Úteis
```bash
npm start              # Inicia servidor
npm test               # Executa testes
npm run build          # Build de produção
```

---

## Licença

Este projeto foi desenvolvido para fins educacionais, demonstrando a aplicação de TDD e BDD em Angular.

---

Desenvolvido usando Angular 19 + TDD + BDD
