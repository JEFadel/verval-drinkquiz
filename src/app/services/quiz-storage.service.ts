// Serviço para gerenciar persistência de dados no localStorage seguindo princípios de TDD

import { Injectable } from '@angular/core';
import { Question, UserAnswer } from '../models/question.model';

@Injectable({
    providedIn: 'root'
})
export class QuizStorageService {
    private readonly QUESTIONS_KEY = 'quiz_questions';
    private readonly USER_ANSWERS_KEY = 'quiz_user_answers';

    constructor() { }

    saveQuestions(questions: Question[]): void {
        localStorage.setItem(this.QUESTIONS_KEY, JSON.stringify(questions));
    }

    getQuestions(): Question[] {
        const data = localStorage.getItem(this.QUESTIONS_KEY);
        return data ? JSON.parse(data) : [];
    }

    addQuestion(question: Question): void {
        const questions = this.getQuestions();
        questions.push(question);
        this.saveQuestions(questions);
    }

    deleteQuestion(questionId: string): void {
        const questions = this.getQuestions().filter(q => q.id !== questionId);
        this.saveQuestions(questions);
    }

    saveUserAnswers(answers: UserAnswer[]): void {
        localStorage.setItem(this.USER_ANSWERS_KEY, JSON.stringify(answers));
    }

    getUserAnswers(): UserAnswer[] {
        const data = localStorage.getItem(this.USER_ANSWERS_KEY);
        return data ? JSON.parse(data) : [];
    }

    clearUserAnswers(): void {
        localStorage.removeItem(this.USER_ANSWERS_KEY);
    }

    clearAllData(): void {
        localStorage.removeItem(this.QUESTIONS_KEY);
        localStorage.removeItem(this.USER_ANSWERS_KEY);
    }
}
