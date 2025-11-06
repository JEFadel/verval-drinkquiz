// Testes unitários para QuizStorageService seguindo TDD

import { TestBed } from '@angular/core/testing';
import { QuizStorageService } from './quiz-storage.service';
import { Question, UserAnswer } from '../models/question.model';

describe('QuizStorageService - TDD', () => {
    let service: QuizStorageService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(QuizStorageService);
        localStorage.clear();
    });

    afterEach(() => {
        localStorage.clear();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    describe('Question Management', () => {
        it('should save questions to localStorage', () => {
            const questions: Question[] = [
                {
                    id: '1',
                    text: 'Test question?',
                    answers: [
                        { id: '1a', text: 'Answer 1', drinkCategory: 'sweet' },
                        { id: '1b', text: 'Answer 2', drinkCategory: 'bitter' }
                    ]
                }
            ];

            service.saveQuestions(questions);
            const saved = service.getQuestions();

            expect(saved.length).toBe(1);
            expect(saved[0].text).toBe('Test question?');
        });

        it('should return empty array when no questions exist', () => {
            const questions = service.getQuestions();
            expect(questions).toEqual([]);
        });

        it('should add a new question to existing questions', () => {
            const question1: Question = {
                id: '1',
                text: 'Question 1?',
                answers: [{ id: '1a', text: 'Answer', drinkCategory: 'sweet' }]
            };

            const question2: Question = {
                id: '2',
                text: 'Question 2?',
                answers: [{ id: '2a', text: 'Answer', drinkCategory: 'bitter' }]
            };

            service.addQuestion(question1);
            service.addQuestion(question2);

            const questions = service.getQuestions();
            expect(questions.length).toBe(2);
        });

        it('should delete a question by id', () => {
            const questions: Question[] = [
                { id: '1', text: 'Q1', answers: [] },
                { id: '2', text: 'Q2', answers: [] }
            ];

            service.saveQuestions(questions);
            service.deleteQuestion('1');

            const remaining = service.getQuestions();
            expect(remaining.length).toBe(1);
            expect(remaining[0].id).toBe('2');
        });
    });

    describe('User Answers Management', () => {
        it('should save user answers to localStorage', () => {
            const answers: UserAnswer[] = [
                { questionId: '1', answerId: '1a', drinkCategory: 'sweet' }
            ];

            service.saveUserAnswers(answers);
            const saved = service.getUserAnswers();

            expect(saved.length).toBe(1);
            expect(saved[0].drinkCategory).toBe('sweet');
        });

        it('should return empty array when no answers exist', () => {
            const answers = service.getUserAnswers();
            expect(answers).toEqual([]);
        });

        it('should clear user answers', () => {
            const answers: UserAnswer[] = [
                { questionId: '1', answerId: '1a', drinkCategory: 'sweet' }
            ];

            service.saveUserAnswers(answers);
            service.clearUserAnswers();

            const remaining = service.getUserAnswers();
            expect(remaining).toEqual([]);
        });
    });

    describe('Data Clearing', () => {
        it('should clear all data from localStorage', () => {
            const questions: Question[] = [{ id: '1', text: 'Q1', answers: [] }];
            const answers: UserAnswer[] = [{ questionId: '1', answerId: '1a', drinkCategory: 'sweet' }];

            service.saveQuestions(questions);
            service.saveUserAnswers(answers);
            service.clearAllData();

            expect(service.getQuestions()).toEqual([]);
            expect(service.getUserAnswers()).toEqual([]);
        });
    });
});
