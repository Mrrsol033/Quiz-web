// data/quizzes.ts
import { Quiz } from '../types/quiz';

export const quizzes: Quiz[] = [
    {
        slug: 'javascript-fundamentals',           // ← using slug instead of id
        title: 'JavaScript Fundamentals',
        description: 'Test your knowledge of modern JavaScript',
        category: 'Programming',
        difficulty: 'Medium',
        timeLimit: 15,
        totalQuestions: 5,
        questions: [
            {
                id: 1,
                question: 'What does the `let` keyword do?',
                options: [
                    'Declares a constant',
                    'Declares a block-scoped variable',
                    'Declares a global variable',
                    'Declares a function',
                ],
                correctAnswer: 1,
            },
            {
                id: 2,
                question: 'Which method is used to add an element to the end of an array?',
                options: ['push()', 'pop()', 'shift()', 'unshift()'],
                correctAnswer: 0,
            },
            {
                id: 3,
                question: 'What is the output of `console.log(typeof null)`?',
                options: ['null', 'object', 'undefined', 'boolean'],
                correctAnswer: 1,
            },
        ],
    },
    {
        slug: 'general-knowledge',
        title: 'General Knowledge',
        description: 'Test your general knowledge across various topics',
        category: 'Knowledge',
        difficulty: 'Easy',
        timeLimit: 10,
        totalQuestions: 5,
        questions: [
            {
                id: 1,
                question: 'What is the capital of France?',
                options: ['London', 'Berlin', 'Paris', 'Madrid'],
                correctAnswer: 2,
            },
            {
                id: 2,
                question: 'Which planet is known as the Red Planet?',
                options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
                correctAnswer: 1,
            },
        ],
    },
];