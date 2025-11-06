// Testes para QuizComponent seguindo TDD e BDD

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuizComponent } from './quiz.component';
import { QuizStorageService } from '../../services/quiz-storage.service';
import { Question } from '../../models/question.model';

describe('QuizComponent - TDD/BDD', () => {
    let component: QuizComponent;
    let fixture: ComponentFixture<QuizComponent>;
    let storageService: QuizStorageService;

    const mockQuestions: Question[] = [
        {
            id: '1',
            text: 'Qual seu sabor preferido?',
            answers: [
                { id: '1a', text: 'Doce', drinkCategory: 'sweet' },
                { id: '1b', text: 'Amargo', drinkCategory: 'bitter' }
            ]
        },
        {
            id: '2',
            text: 'Qual temperatura prefere?',
            answers: [
                { id: '2a', text: 'Gelado', drinkCategory: 'citric' },
                { id: '2b', text: 'Natural', drinkCategory: 'soft' }
            ]
        }
    ];

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [QuizComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(QuizComponent);
        component = fixture.componentInstance;
        storageService = TestBed.inject(QuizStorageService);
        localStorage.clear();
        fixture.detectChanges();
    });

    afterEach(() => {
        localStorage.clear();
    });

    describe('Feature: Inicialização do Quiz', () => {
        describe('Scenario: Carregar perguntas disponíveis', () => {
            it('Given perguntas no storage, When componente inicializa, Then deve carregar perguntas', () => {
                storageService.saveQuestions(mockQuestions);
                component.ngOnInit();

                expect(component.questions.length).toBe(2);
            });

            it('Given nenhuma pergunta, When inicializar, Then deve ter array vazio', () => {
                component.ngOnInit();
                expect(component.questions.length).toBe(0);
            });
        });

        describe('Scenario: Iniciar o quiz', () => {
            it('Given perguntas disponíveis, When iniciar quiz, Then deve preparar estado inicial', () => {
                storageService.saveQuestions(mockQuestions);
                component.loadQuestions();
                component.startQuiz();

                expect(component.quizStarted).toBe(true);
                expect(component.currentQuestionIndex).toBe(0);
                expect(component.userAnswers.length).toBe(0);
                expect(component.quizCompleted).toBe(false);
            });

            it('Given nenhuma pergunta, When iniciar quiz, Then deve alertar usuário', () => {
                spyOn(window, 'alert');
                component.startQuiz();

                expect(window.alert).toHaveBeenCalled();
                expect(component.quizStarted).toBe(false);
            });
        });
    });

    describe('Feature: Responder Perguntas', () => {
        beforeEach(() => {
            storageService.saveQuestions(mockQuestions);
            component.loadQuestions();
            component.startQuiz();
        });

        describe('Scenario: Selecionar uma resposta', () => {
            it('Given primeira pergunta, When selecionar resposta, Then deve avançar para próxima', () => {
                component.selectAnswer('1a', 'sweet');

                expect(component.userAnswers.length).toBe(1);
                expect(component.currentQuestionIndex).toBe(1);
                expect(component.quizCompleted).toBe(false);
            });

            it('Given última pergunta, When selecionar resposta, Then deve finalizar quiz', () => {
                component.currentQuestionIndex = 1;
                component.selectAnswer('2a', 'citric');

                expect(component.quizCompleted).toBe(true);
            });

            it('Given resposta selecionada, When salvar, Then deve persistir no storage', () => {
                component.selectAnswer('1a', 'sweet');

                const savedAnswers = storageService.getUserAnswers();
                expect(savedAnswers.length).toBe(1);
                expect(savedAnswers[0].drinkCategory).toBe('sweet');
            });
        });
    });

    describe('Feature: Calcular Resultado', () => {
        beforeEach(() => {
            storageService.saveQuestions(mockQuestions);
            component.loadQuestions();
            component.startQuiz();
        });

        describe('Scenario: Determinar drink baseado nas respostas', () => {
            it('Given maioria de respostas sweet, When calcular, Then deve retornar drink doce', () => {
                component.userAnswers = [
                    { questionId: '1', answerId: '1a', drinkCategory: 'sweet' },
                    { questionId: '2', answerId: '2a', drinkCategory: 'sweet' }
                ];

                component.calculateResult();

                expect(component.result).toBeTruthy();
                expect(component.result?.category).toBe('sweet');
                expect(component.result?.drinkName).toBe('Piña Colada');
            });

            it('Given maioria de respostas bitter, When calcular, Then deve retornar drink amargo', () => {
                component.userAnswers = [
                    { questionId: '1', answerId: '1b', drinkCategory: 'bitter' },
                    { questionId: '2', answerId: '2b', drinkCategory: 'bitter' }
                ];

                component.calculateResult();

                expect(component.result?.category).toBe('bitter');
                expect(component.result?.drinkName).toBe('Negroni');
            });

            it('Given respostas citric, When calcular, Then deve retornar Caipirinha', () => {
                component.userAnswers = [
                    { questionId: '1', answerId: '1a', drinkCategory: 'citric' },
                    { questionId: '2', answerId: '2a', drinkCategory: 'citric' }
                ];

                component.calculateResult();

                expect(component.result?.drinkName).toBe('Caipirinha');
            });
        });
    });

    describe('Feature: Reiniciar Quiz', () => {
        describe('Scenario: Fazer quiz novamente', () => {
            it('Given quiz finalizado, When reiniciar, Then deve limpar respostas e resetar estado', () => {
                storageService.saveQuestions(mockQuestions);
                component.loadQuestions();
                component.startQuiz();
                component.selectAnswer('1a', 'sweet');

                component.restartQuiz();

                expect(component.currentQuestionIndex).toBe(0);
                expect(component.userAnswers.length).toBe(0);
                expect(component.quizCompleted).toBe(false);
                expect(storageService.getUserAnswers().length).toBe(0);
            });
        });
    });

    describe('Feature: Informações do Quiz', () => {
        describe('Scenario: Obter pergunta atual', () => {
            it('Given índice válido, When obter pergunta atual, Then deve retornar pergunta correta', () => {
                storageService.saveQuestions(mockQuestions);
                component.loadQuestions();
                component.currentQuestionIndex = 0;

                const current = component.currentQuestion;

                expect(current).toBeTruthy();
                expect(current?.id).toBe('1');
            });

            it('Given índice inválido, When obter pergunta atual, Then deve retornar null', () => {
                component.currentQuestionIndex = 999;

                const current = component.currentQuestion;

                expect(current).toBeNull();
            });
        });

        describe('Scenario: Calcular progresso', () => {
            it('Given primeira pergunta de 2, When calcular progresso, Then deve retornar 50%', () => {
                storageService.saveQuestions(mockQuestions);
                component.loadQuestions();
                component.currentQuestionIndex = 0;

                const progress = component.progress;

                expect(progress).toBe(50);
            });

            it('Given nenhuma pergunta, When calcular progresso, Then deve retornar 0%', () => {
                component.questions = [];

                const progress = component.progress;

                expect(progress).toBe(0);
            });
        });
    });
});
