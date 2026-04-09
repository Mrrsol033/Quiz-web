// app/quiz/[slug]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { quizzes } from '@/app/data/quizzes';
import { Quiz } from '@/app/types/quiz';

export default function TakeQuiz() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug as string;

    const quiz = quizzes.find((q) => q.slug === slug);

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
    const [showResults, setShowResults] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
        if (!quiz) return;
        setTimeLeft(quiz.timeLimit * 60);
    }, [quiz]);

    useEffect(() => {
        if (timeLeft <= 0 || showResults) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, showResults]);

    if (!quiz) {
        return <div className="text-center py-20 text-xl">Quiz not found 😢</div>;
    }

    const currentQuestion = quiz.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

    const handleAnswerSelect = (optionIndex: number) => {
        const newAnswers = [...selectedAnswers];
        newAnswers[currentQuestionIndex] = optionIndex;
        setSelectedAnswers(newAnswers);
    };

    const handleNext = () => {
        if (currentQuestionIndex < quiz.questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setShowResults(true);
        }
    };

    const handlePrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    };

    const calculateScore = () => {
        let score = 0;
        selectedAnswers.forEach((answer, index) => {
            if (answer === quiz.questions[index].correctAnswer) score++;
        });
        return score;
    };

    const score = calculateScore();
    const percentage = Math.round((score / quiz.questions.length) * 100);

    if (showResults) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-2xl mx-auto px-6">
                    <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
                        <h1 className="text-4xl font-bold mb-2">Quiz Complete! 🎉</h1>
                        <p className="text-gray-600 mb-8">{quiz.title}</p>

                        <div className="text-8xl font-bold text-indigo-600 mb-2">{percentage}%</div>
                        <p className="text-xl text-gray-700 mb-8">
                            You scored <span className="font-semibold">{score}</span> out of {quiz.questions.length}
                        </p>

                        <button
                            onClick={() => router.push('/')}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-2xl font-medium text-lg transition-colors"
                        >
                            Back to All Quizzes
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-3xl mx-auto px-6">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold">{quiz.title}</h1>
                        <p className="text-gray-600">
                            Question {currentQuestionIndex + 1} of {quiz.questions.length}
                        </p>
                    </div>
                    <div className="text-right">
                        <div className="text-2xl font-mono font-bold text-red-600">
                            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                        </div>
                        <p className="text-xs text-gray-500">Time Remaining</p>
                    </div>
                </div>

                <div className="w-full bg-gray-200 h-2 rounded-full mb-8 overflow-hidden">
                    <div
                        className="h-full bg-indigo-600 transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <div className="bg-white rounded-3xl shadow-xl p-10 mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-8">
                        {currentQuestion.question}
                    </h2>

                    <div className="space-y-4">
                        {currentQuestion.options.map((option, index) => (
                            <button
                                key={index}
                                onClick={() => handleAnswerSelect(index)}
                                className={`w-full text-left p-5 rounded-2xl border-2 transition-all ${selectedAnswers[currentQuestionIndex] === index
                                        ? 'border-indigo-600 bg-indigo-50'
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex justify-between">
                    <button
                        onClick={handlePrevious}
                        disabled={currentQuestionIndex === 0}
                        className="px-8 py-4 rounded-2xl border border-gray-300 disabled:opacity-50 font-medium"
                    >
                        Previous
                    </button>

                    <button
                        onClick={handleNext}
                        disabled={selectedAnswers[currentQuestionIndex] === undefined}
                        className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium rounded-2xl transition-colors"
                    >
                        {currentQuestionIndex === quiz.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                    </button>
                </div>
            </div>
        </div>
    );
}