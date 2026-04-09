// types/quiz.ts
export type Question = {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number; // index of correct option
};

export type Quiz = {
    slug: string;           // ← Changed from id
    title: string;
    description: string;
    category: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    timeLimit: number; // in minutes
    questions: Question[];
    totalQuestions: number;
};