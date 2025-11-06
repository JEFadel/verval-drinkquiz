// Testes para QuizInitializerService seguindo TDD

import { TestBed } from '@angular/core/testing';
import { QuizInitializerService } from './quiz-initializer.service';
import { QuizStorageService } from './quiz-storage.service';

describe('QuizInitializerService - TDD', () => {
    let service: QuizInitializerService;
    let storageService: QuizStorageService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(QuizInitializerService);
        storageService = TestBed.inject(QuizStorageService);
        localStorage.clear();
    });

    afterEach(() => {
        localStorage.clear();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    describe('Feature: Inicializar perguntas padrão', () => {
        it('Given nenhuma pergunta no storage, When inicializar, Then deve adicionar perguntas padrão', () => {
            service.initializeDefaultQuestions();

            const questions = storageService.getQuestions();
            expect(questions.length).toBe(7);
        });

        it('Given perguntas já existentes, When inicializar, Then não deve sobrescrever', () => {
            const customQuestion = {
                id: 'custom1',
                text: 'Pergunta personalizada?',
                answers: []
            };

            storageService.saveQuestions([customQuestion]);
            service.initializeDefaultQuestions();

            const questions = storageService.getQuestions();
            expect(questions.length).toBe(1);
            expect(questions[0].id).toBe('custom1');
        });
    });

    describe('Feature: Reset para perguntas padrão', () => {
        it('Given qualquer estado, When resetar, Then deve substituir por perguntas padrão', () => {
            const customQuestion = {
                id: 'custom1',
                text: 'Pergunta personalizada?',
                answers: []
            };

            storageService.saveQuestions([customQuestion]);
            service.resetToDefault();

            const questions = storageService.getQuestions();
            expect(questions.length).toBe(7);
            expect(questions[0].id).not.toBe('custom1');
        });
    });

    describe('Feature: Obter perguntas padrão', () => {
        it('Given chamada ao método, When obter padrão, Then deve retornar cópia das perguntas', () => {
            const defaultQuestions = service.getDefaultQuestions();

            expect(defaultQuestions.length).toBe(7);
            expect(defaultQuestions[0].text).toContain('sabor');
        });

        it('Given modificação do retorno, When obter novamente, Then não deve afetar original', () => {
            const questions1 = service.getDefaultQuestions();
            questions1.pop();

            const questions2 = service.getDefaultQuestions();
            expect(questions2.length).toBe(7);
        });
    });
});
