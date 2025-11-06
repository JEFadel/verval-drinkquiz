// Componente para cadastrar perguntas e alternativas no quiz seguindo TDD

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QuizStorageService } from '../../services/quiz-storage.service';
import { Question, Answer } from '../../models/question.model';
import { LucideAngularModule, Plus, Trash2, X, Save, RotateCcw } from 'lucide-angular';

@Component({
    selector: 'app-admin-questions',
    standalone: true,
    imports: [CommonModule, FormsModule, LucideAngularModule],
    templateUrl: './admin-questions.component.html',
    styleUrl: './admin-questions.component.css'
})
export class AdminQuestionsComponent implements OnInit {
    questions: Question[] = [];
    newQuestion: string = '';
    newAnswers: { text: string; drinkCategory: string }[] = [
        { text: '', drinkCategory: 'sweet' },
        { text: '', drinkCategory: 'bitter' }
    ];

    drinkCategories = ['sweet', 'bitter', 'citric', 'strong', 'soft', 'creamy', 'fruity'];

    readonly Plus = Plus;
    readonly Trash2 = Trash2;
    readonly X = X;
    readonly Save = Save;
    readonly RotateCcw = RotateCcw;

    constructor(private storageService: QuizStorageService) { }

    ngOnInit(): void {
        this.loadQuestions();
    }

    loadQuestions(): void {
        this.questions = this.storageService.getQuestions();
    }

    addAnswerField(): void {
        this.newAnswers.push({ text: '', drinkCategory: 'sweet' });
    }

    removeAnswerField(index: number): void {
        if (this.newAnswers.length > 2) {
            this.newAnswers.splice(index, 1);
        }
    }

    saveQuestion(): void {
        if (!this.newQuestion.trim()) {
            alert('Por favor, insira o texto da pergunta.');
            return;
        }

        const validAnswers = this.newAnswers.filter(a => a.text.trim() !== '');
        if (validAnswers.length < 2) {
            alert('Por favor, insira pelo menos 2 alternativas.');
            return;
        }

        const question: Question = {
            id: this.generateId(),
            text: this.newQuestion,
            answers: validAnswers.map(a => ({
                id: this.generateId(),
                text: a.text,
                drinkCategory: a.drinkCategory
            }))
        };

        this.storageService.addQuestion(question);
        this.loadQuestions();
        this.resetForm();
    }

    deleteQuestion(id: string): void {
        if (confirm('Deseja realmente excluir esta pergunta?')) {
            this.storageService.deleteQuestion(id);
            this.loadQuestions();
        }
    }

    resetForm(): void {
        this.newQuestion = '';
        this.newAnswers = [
            { text: '', drinkCategory: 'sweet' },
            { text: '', drinkCategory: 'bitter' }
        ];
    }

    private generateId(): string {
        return Date.now().toString(36) + Math.random().toString(36).substring(2);
    }
}
