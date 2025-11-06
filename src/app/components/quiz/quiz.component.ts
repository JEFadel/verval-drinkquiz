// Componente para exibir o quiz e calcular o drink ideal baseado nas respostas do usuário

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuizStorageService } from '../../services/quiz-storage.service';
import { Question, UserAnswer, QuizResult } from '../../models/question.model';
import { LucideAngularModule, Play, RotateCcw, Trophy, AlertCircle, ChevronRight } from 'lucide-angular';

@Component({
    selector: 'app-quiz',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    templateUrl: './quiz.component.html',
    styleUrl: './quiz.component.css'
})
export class QuizComponent implements OnInit {
    questions: Question[] = [];
    currentQuestionIndex: number = 0;
    userAnswers: UserAnswer[] = [];
    quizCompleted: boolean = false;
    quizStarted: boolean = false;
    result: QuizResult | null = null;

    readonly Play = Play;
    readonly RotateCcw = RotateCcw;
    readonly Trophy = Trophy;
    readonly AlertCircle = AlertCircle;
    readonly ChevronRight = ChevronRight;

    drinkImages: { [key: string]: string } = {
        'Piña Colada': 'https://images.unsplash.com/photo-1568626779440-d7051d36c0b5?w=400&h=400&fit=crop',
        'Negroni': 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&h=400&fit=crop',
        'Caipirinha': 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=400&fit=crop',
        'Old Fashioned': 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&h=400&fit=crop',
        'Mojito': 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=400&fit=crop',
        'White Russian': 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=400&h=400&fit=crop',
        'Sex on the Beach': 'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=400&h=400&fit=crop'
    };

    private drinkDatabase: { [key: string]: QuizResult } = {
        sweet: {
            drinkName: 'Piña Colada',
            description: 'Um drink cremoso e tropical, perfeito para quem adora sabores doces e exóticos.',
            category: 'sweet'
        },
        bitter: {
            drinkName: 'Negroni',
            description: 'Um clássico italiano amargo e sofisticado, para paladares refinados.',
            category: 'bitter'
        },
        citric: {
            drinkName: 'Caipirinha',
            description: 'O clássico brasileiro refrescante com um toque cítrico irresistível.',
            category: 'citric'
        },
        strong: {
            drinkName: 'Old Fashioned',
            description: 'Um drink forte e marcante, ideal para quem aprecia sabores intensos.',
            category: 'strong'
        },
        soft: {
            drinkName: 'Mojito',
            description: 'Leve, refrescante e delicado, perfeito para momentos descontraídos.',
            category: 'soft'
        },
        creamy: {
            drinkName: 'White Russian',
            description: 'Cremoso e suave, uma combinação perfeita de café e vodka.',
            category: 'creamy'
        },
        fruity: {
            drinkName: 'Sex on the Beach',
            description: 'Tropical e frutado, uma explosão de sabores refrescantes.',
            category: 'fruity'
        }
    };

    constructor(private storageService: QuizStorageService) { }

    ngOnInit(): void {
        this.loadQuestions();
    }

    loadQuestions(): void {
        this.questions = this.storageService.getQuestions();
    }

    startQuiz(): void {
        if (this.questions.length === 0) {
            alert('Nenhuma pergunta disponível. Cadastre perguntas primeiro.');
            return;
        }
        this.quizStarted = true;
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.quizCompleted = false;
        this.result = null;
    }

    selectAnswer(answerId: string, drinkCategory: string): void {
        const currentQuestion = this.questions[this.currentQuestionIndex];

        const userAnswer: UserAnswer = {
            questionId: currentQuestion.id,
            answerId: answerId,
            drinkCategory: drinkCategory
        };

        this.userAnswers.push(userAnswer);
        this.storageService.saveUserAnswers(this.userAnswers);

        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
        } else {
            this.finishQuiz();
        }
    }

    finishQuiz(): void {
        this.quizCompleted = true;
        this.calculateResult();
    }

    calculateResult(): void {
        const categoryCount: { [key: string]: number } = {};

        this.userAnswers.forEach(answer => {
            categoryCount[answer.drinkCategory] = (categoryCount[answer.drinkCategory] || 0) + 1;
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

    restartQuiz(): void {
        this.storageService.clearUserAnswers();
        this.startQuiz();
    }

    getDrinkImage(drinkName: string): string {
        return this.drinkImages[drinkName] || 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=400&fit=crop';
    }

    get currentQuestion(): Question | null {
        return this.questions[this.currentQuestionIndex] || null;
    }

    get progress(): number {
        if (this.questions.length === 0) return 0;
        return ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
    }
}
