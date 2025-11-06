// Testes para AdminQuestionsComponent seguindo TDD e BDD

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminQuestionsComponent } from './admin-questions.component';
import { QuizStorageService } from '../../services/quiz-storage.service';
import { Question } from '../../models/question.model';

describe('AdminQuestionsComponent - TDD/BDD', () => {
    let component: AdminQuestionsComponent;
    let fixture: ComponentFixture<AdminQuestionsComponent>;
    let storageService: QuizStorageService;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AdminQuestionsComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(AdminQuestionsComponent);
        component = fixture.componentInstance;
        storageService = TestBed.inject(QuizStorageService);
        localStorage.clear();
        fixture.detectChanges();
    });

    afterEach(() => {
        localStorage.clear();
    });

    describe('Feature: Gerenciamento de Perguntas', () => {
        describe('Scenario: Carregar perguntas existentes', () => {
            it('Given perguntas no storage, When componente inicializa, Then deve carregar as perguntas', () => {
                const mockQuestions: Question[] = [
                    { id: '1', text: 'Pergunta 1?', answers: [] }
                ];

                storageService.saveQuestions(mockQuestions);
                component.ngOnInit();

                expect(component.questions.length).toBe(1);
                expect(component.questions[0].text).toBe('Pergunta 1?');
            });

            it('Given nenhuma pergunta no storage, When componente inicializa, Then deve mostrar lista vazia', () => {
                component.ngOnInit();
                expect(component.questions.length).toBe(0);
            });
        });

        describe('Scenario: Adicionar nova pergunta', () => {
            it('Given formulário válido, When salvar pergunta, Then deve adicionar ao storage', () => {
                component.newQuestion = 'Nova pergunta?';
                component.newAnswers = [
                    { text: 'Resposta 1', drinkCategory: 'sweet' },
                    { text: 'Resposta 2', drinkCategory: 'bitter' }
                ];

                component.saveQuestion();

                const questions = storageService.getQuestions();
                expect(questions.length).toBe(1);
                expect(questions[0].text).toBe('Nova pergunta?');
                expect(questions[0].answers.length).toBe(2);
            });

            it('Given pergunta vazia, When salvar, Then não deve adicionar', () => {
                spyOn(window, 'alert');
                component.newQuestion = '';
                component.saveQuestion();

                expect(window.alert).toHaveBeenCalled();
                expect(storageService.getQuestions().length).toBe(0);
            });

            it('Given menos de 2 alternativas válidas, When salvar, Then não deve adicionar', () => {
                spyOn(window, 'alert');
                component.newQuestion = 'Pergunta?';
                component.newAnswers = [{ text: 'Apenas uma', drinkCategory: 'sweet' }];

                component.saveQuestion();

                expect(window.alert).toHaveBeenCalled();
                expect(storageService.getQuestions().length).toBe(0);
            });
        });

        describe('Scenario: Remover pergunta', () => {
            it('Given pergunta existente, When confirmar exclusão, Then deve remover do storage', () => {
                const question: Question = {
                    id: '123',
                    text: 'Pergunta para remover?',
                    answers: []
                };

                storageService.addQuestion(question);
                spyOn(window, 'confirm').and.returnValue(true);

                component.deleteQuestion('123');

                expect(storageService.getQuestions().length).toBe(0);
            });

            it('Given pergunta existente, When cancelar exclusão, Then não deve remover', () => {
                const question: Question = {
                    id: '123',
                    text: 'Pergunta para remover?',
                    answers: []
                };

                storageService.addQuestion(question);
                spyOn(window, 'confirm').and.returnValue(false);

                component.deleteQuestion('123');

                expect(storageService.getQuestions().length).toBe(1);
            });
        });

        describe('Scenario: Gerenciar campos de alternativas', () => {
            it('Given formulário, When adicionar campo de alternativa, Then deve aumentar array', () => {
                const initialLength = component.newAnswers.length;
                component.addAnswerField();

                expect(component.newAnswers.length).toBe(initialLength + 1);
            });

            it('Given mais de 2 alternativas, When remover alternativa, Then deve diminuir array', () => {
                component.newAnswers = [
                    { text: 'A1', drinkCategory: 'sweet' },
                    { text: 'A2', drinkCategory: 'bitter' },
                    { text: 'A3', drinkCategory: 'citric' }
                ];

                component.removeAnswerField(1);

                expect(component.newAnswers.length).toBe(2);
            });

            it('Given apenas 2 alternativas, When tentar remover, Then deve manter mínimo de 2', () => {
                component.newAnswers = [
                    { text: 'A1', drinkCategory: 'sweet' },
                    { text: 'A2', drinkCategory: 'bitter' }
                ];

                component.removeAnswerField(0);

                expect(component.newAnswers.length).toBe(2);
            });
        });

        describe('Scenario: Resetar formulário', () => {
            it('Given formulário preenchido, When resetar, Then deve limpar campos', () => {
                component.newQuestion = 'Pergunta teste';
                component.newAnswers = [
                    { text: 'Resposta', drinkCategory: 'sweet' }
                ];

                component.resetForm();

                expect(component.newQuestion).toBe('');
                expect(component.newAnswers.length).toBe(2);
                expect(component.newAnswers[0].text).toBe('');
            });
        });
    });
});
