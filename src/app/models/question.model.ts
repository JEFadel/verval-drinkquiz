// Modelo de dados para representar uma pergunta do quiz com suas alternativas e categorias de drinks

export interface Answer {
  id: string;
  text: string;
  drinkCategory: string;
}

export interface Question {
  id: string;
  text: string;
  answers: Answer[];
}

export interface QuizResult {
  drinkName: string;
  description: string;
  category: string;
}

export interface UserAnswer {
  questionId: string;
  answerId: string;
  drinkCategory: string;
}
