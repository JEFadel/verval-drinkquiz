// Serviço para inicializar o quiz com perguntas padrão sobre drinks

import { Injectable } from '@angular/core';
import { Question } from '../models/question.model';
import { QuizStorageService } from './quiz-storage.service';

@Injectable({
  providedIn: 'root'
})
export class QuizInitializerService {
  private defaultQuestions: Question[] = [
    {
      id: 'q1',
      text: 'Qual é o seu sabor preferido?',
      answers: [
        { id: 'q1a1', text: 'Doce e açucarado', drinkCategory: 'sweet' },
        { id: 'q1a2', text: 'Amargo e encorpado', drinkCategory: 'bitter' },
        { id: 'q1a3', text: 'Cítrico e refrescante', drinkCategory: 'citric' },
        { id: 'q1a4', text: 'Frutado e tropical', drinkCategory: 'fruity' }
      ]
    },
    {
      id: 'q2',
      text: 'Como você gosta da intensidade do álcool?',
      answers: [
        { id: 'q2a1', text: 'Forte e intenso', drinkCategory: 'strong' },
        { id: 'q2a2', text: 'Suave e leve', drinkCategory: 'soft' },
        { id: 'q2a3', text: 'Equilibrado', drinkCategory: 'citric' },
        { id: 'q2a4', text: 'Quase imperceptível', drinkCategory: 'sweet' }
      ]
    },
    {
      id: 'q3',
      text: 'Qual textura você prefere?',
      answers: [
        { id: 'q3a1', text: 'Cremosa e aveludada', drinkCategory: 'creamy' },
        { id: 'q3a2', text: 'Líquida e refrescante', drinkCategory: 'citric' },
        { id: 'q3a3', text: 'Com gelo granizado', drinkCategory: 'fruity' },
        { id: 'q3a4', text: 'Espumante', drinkCategory: 'soft' }
      ]
    },
    {
      id: 'q4',
      text: 'Quando você prefere tomar um drink?',
      answers: [
        { id: 'q4a1', text: 'À tarde, para refrescar', drinkCategory: 'citric' },
        { id: 'q4a2', text: 'À noite, para relaxar', drinkCategory: 'strong' },
        { id: 'q4a3', text: 'Em festas e comemorações', drinkCategory: 'fruity' },
        { id: 'q4a4', text: 'Após o jantar', drinkCategory: 'bitter' }
      ]
    },
    {
      id: 'q5',
      text: 'Qual ingrediente mais te atrai?',
      answers: [
        { id: 'q5a1', text: 'Limão e hortelã', drinkCategory: 'citric' },
        { id: 'q5a2', text: 'Creme de leite e licor', drinkCategory: 'creamy' },
        { id: 'q5a3', text: 'Frutas tropicais', drinkCategory: 'fruity' },
        { id: 'q5a4', text: 'Whisky ou cachaça pura', drinkCategory: 'strong' }
      ]
    },
    {
      id: 'q6',
      text: 'Como você gostaria que fosse a apresentação do drink?',
      answers: [
        { id: 'q6a1', text: 'Colorido e festivo', drinkCategory: 'fruity' },
        { id: 'q6a2', text: 'Elegante e sofisticado', drinkCategory: 'bitter' },
        { id: 'q6a3', text: 'Simples e autêntico', drinkCategory: 'citric' },
        { id: 'q6a4', text: 'Cremoso e convidativo', drinkCategory: 'creamy' }
      ]
    },
    {
      id: 'q7',
      text: 'Qual dessas palavras melhor te descreve?',
      answers: [
        { id: 'q7a1', text: 'Aventureiro', drinkCategory: 'strong' },
        { id: 'q7a2', text: 'Romântico', drinkCategory: 'sweet' },
        { id: 'q7a3', text: 'Descontraído', drinkCategory: 'soft' },
        { id: 'q7a4', text: 'Sofisticado', drinkCategory: 'bitter' }
      ]
    }
  ];

  constructor(private storageService: QuizStorageService) {}

  initializeDefaultQuestions(): void {
    const existingQuestions = this.storageService.getQuestions();
    
    if (existingQuestions.length === 0) {
      this.storageService.saveQuestions(this.defaultQuestions);
    }
  }

  resetToDefault(): void {
    this.storageService.saveQuestions(this.defaultQuestions);
  }

  getDefaultQuestions(): Question[] {
    return [...this.defaultQuestions];
  }
}
