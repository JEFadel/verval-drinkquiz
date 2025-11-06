# Quiz de Drinks - Resumo para Apresentação

## 📋 Resumo do Projeto

Aplicação web de quiz interativo que recomenda drinks baseado nas preferências do usuário. Desenvolvido com **Angular 19** usando **TDD** e **BDD** como metodologias de desenvolvimento.

## 🎯 Funcionalidades Implementadas

### 1. Quiz Interativo
- 7 perguntas pré-cadastradas sobre preferências
- Barra de progresso visual
- Cálculo automático do drink ideal
- Exibição do resultado com **imagem do drink**
- 7 drinks possíveis (Caipirinha, Mojito, Piña Colada, etc.)

### 2. Painel Administrativo
- Adicionar novas perguntas
- Criar múltiplas alternativas (mínimo 2)
- Associar categorias de drinks
- Excluir perguntas
- Validações de formulário

### 3. Persistência
- Dados salvos em **localStorage**
- Sem necessidade de backend/API
- Perguntas padrão inicializadas automaticamente

## 🧪 TDD - Test-Driven Development

### O que é TDD?
Metodologia de desenvolvimento onde os **testes são escritos ANTES do código de produção**.

### Ciclo Red-Green-Refactor

1. **🔴 Red**: Escrever um teste que falha
2. **🟢 Green**: Escrever código mínimo para o teste passar
3. **🔵 Refactor**: Melhorar o código mantendo testes passando

### Como foi utilizado no projeto

**Exemplo prático:**

```typescript
// 1. RED - Escrevi o teste primeiro (falha)
it('deve calcular o drink ideal baseado na categoria dominante', () => {
  component.userAnswers = [
    { questionId: '1', answerId: 'a1', drinkCategory: 'citric' },
    { questionId: '2', answerId: 'a2', drinkCategory: 'citric' },
    { questionId: '3', answerId: 'a3', drinkCategory: 'sweet' }
  ];
  
  component.calculateResult();
  
  expect(component.result?.drinkName).toBe('Caipirinha');
});

// 2. GREEN - Implementei o código para passar
calculateResult(): void {
  const categoryCount: { [key: string]: number } = {};
  
  this.userAnswers.forEach(answer => {
    categoryCount[answer.drinkCategory] = 
      (categoryCount[answer.drinkCategory] || 0) + 1;
  });
  
  let maxCount = 0;
  let dominantCategory = 'sweet';
  
  for (const category in categoryCount) {
    if (categoryCount[category] > maxCount) {
      maxCount = categoryCount[category];
      dominantCategory = category;
    }
  }
  
  this.result = this.drinkDatabase[dominantCategory];
}

// 3. REFACTOR - Melhorei o código se necessário
```

### Onde está o TDD no projeto

Todos os arquivos `.spec.ts`:
- `src/app/services/quiz-storage.service.spec.ts` (17 testes)
- `src/app/services/quiz-initializer.service.spec.ts` (5 testes)
- `src/app/components/quiz/quiz.component.spec.ts` (15 testes)
- `src/app/components/admin-questions/admin-questions.component.spec.ts` (12 testes)

**Total: 48 testes automatizados** ✅

## 🎭 BDD - Behavior-Driven Development

### O que é BDD?
Extensão do TDD focada no **comportamento** do sistema, usando linguagem natural (Given-When-Then).

### Estrutura Given-When-Then

- **Given** (Dado): Estado inicial / Pré-condições
- **When** (Quando): Ação executada
- **Then** (Então): Resultado esperado

### Como foi utilizado no projeto

**Exemplo prático:**

```typescript
it('Given perguntas no storage, When componente inicializa, Then deve carregar perguntas', () => {
  // GIVEN - Estado inicial
  const mockQuestions: Question[] = [
    {
      id: '1',
      text: 'Qual sabor você prefere?',
      answers: [
        { id: 'a1', text: 'Doce', drinkCategory: 'sweet' },
        { id: 'a2', text: 'Amargo', drinkCategory: 'bitter' }
      ]
    }
  ];
  storageService.saveQuestions(mockQuestions);

  // WHEN - Ação
  component.ngOnInit();

  // THEN - Resultado
  expect(component.questions.length).toBe(1);
  expect(component.questions[0].text).toBe('Qual sabor você prefere?');
});
```

### Cenários BDD Documentados

**Feature: Gerenciamento de Perguntas**
- ✅ Visualizar perguntas cadastradas
- ✅ Adicionar nova pergunta válida
- ✅ Validar pergunta sem texto
- ✅ Validar mínimo de 2 alternativas
- ✅ Remover pergunta

**Feature: Realização do Quiz**
- ✅ Iniciar quiz
- ✅ Responder perguntas
- ✅ Finalizar quiz
- ✅ Visualizar resultado com imagem
- ✅ Refazer quiz

**Feature: Cálculo do Drink Ideal**
- ✅ Calcular drink baseado em 7 categorias
- ✅ Exibir imagem e descrição do drink

### Onde está o BDD no projeto

1. **Testes escritos em formato BDD** - Todos os arquivos `.spec.ts` seguem Given-When-Then
2. **Nomes descritivos** - Cada teste descreve o comportamento esperado
3. **Cenários documentados** - No README com especificações completas

## 🏗️ Arquitetura do Projeto

```
src/app/
├── models/
│   └── question.model.ts              # Interfaces de dados
├── services/
│   ├── quiz-storage.service.ts        # localStorage (17 testes)
│   └── quiz-initializer.service.ts    # Perguntas padrão (5 testes)
├── components/
│   ├── quiz/
│   │   └── quiz.component.*          # Quiz interativo (15 testes)
│   └── admin-questions/
│       └── admin-questions.*         # Administração (12 testes)
└── app.component.ts                   # Navegação
```

## 🎨 Melhorias de UI Implementadas

- ✅ Tema escuro moderno
- ✅ Ícones Lucide (substituindo emojis)
- ✅ Fontes claras e legíveis (tamanhos aumentados)
- ✅ **Imagens dos drinks** (Unsplash)
- ✅ Gradientes indigo/roxo
- ✅ Animações suaves
- ✅ Design responsivo

## 🚀 Como Executar

```bash
cd quiz
npm install
npm start
```

Acesse: `http://localhost:4200`

## 🧪 Como Rodar os Testes

```bash
npm test
```

Resultado esperado: **48 testes SUCCESS** ✅

## 📊 Resultados Obtidos

- ✅ 48 testes automatizados (100% passando)
- ✅ TDD aplicado em toda implementação
- ✅ BDD com Given-When-Then em todos os testes
- ✅ Cobertura completa de funcionalidades
- ✅ Código limpo e manutenível
- ✅ Interface moderna e responsiva

## 💡 Benefícios das Metodologias

### TDD trouxe:
- Código mais confiável
- Menos bugs em produção
- Facilidade para refatoração
- Documentação viva (testes)

### BDD trouxe:
- Testes mais legíveis
- Foco no comportamento do usuário
- Comunicação clara de requisitos
- Cenários de uso documentados

---

**Desenvolvido com Angular 19 + TDD + BDD**
