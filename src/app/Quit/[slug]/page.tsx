// app/quiz/[slug]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, Clock, Trophy } from 'lucide-react';
import { quizzes } from '@/data/quizzes';

export default function TakeQuiz() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug as string;

    const quiz = quizzes.find((q) => q.slug === slug);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
    const [showResults, setShowResults] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);
    const [isMounted, setIsMounted] = useState(false);   // ← Added to fix hydration

    // Run only after client mount
    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Initialize quiz data after mount
    useEffect(() => {
        if (quiz && isMounted) {
            setTimeLeft(quiz.timeLimit * 60);
            setCurrentIndex(0);
            setSelectedAnswers([]);
            setShowResults(false);
        }
    }, [quiz, isMounted]);

    // Timer
    useEffect(() => {
        if (!isMounted || timeLeft <= 0 || showResults || !quiz) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => Math.max(0, prev - 1));
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, showResults, quiz, isMounted]);

    if (!quiz) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950">
                <div className="text-center">
                    <h2 className="text-3xl font-bold mb-4">Quiz Not Found</h2>
                    <Button onClick={() => router.push('/')}>Back to Home</Button>
                </div>
            </div>
        );
    }

    // Show loading until client is ready (prevents hydration mismatch)
    if (!isMounted) {
        return (
            <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center">
                <p className="text-xl">Loading quiz...</p>
            </div>
        );
    }

    const currentQuestion = quiz.questions[currentIndex];
    const progress = ((currentIndex + 1) / quiz.questions.length) * 100;

    const handleSelect = (index: number) => {
        const newAnswers = [...selectedAnswers];
        newAnswers[currentIndex] = index;
        setSelectedAnswers(newAnswers);
    };

    const handleNext = () => {
        if (currentIndex < quiz.questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            setShowResults(true);
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
    };

    const score = selectedAnswers.reduce((acc, ans, i) =>
        ans === quiz.questions[i].correctAnswer ? acc + 1 : acc, 0
    );

    if (showResults) {
        const percentage = Math.round((score / quiz.questions.length) * 100);
        return (
            <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-12">
                <div className="max-w-md mx-auto px-6 text-center">
                    <Trophy className="h-20 w-20 mx-auto text-yellow-500 mb-6" />
                    <h1 className="text-4xl font-bold mb-2">Quiz Complete!</h1>
                    <p className="text-2xl mb-8">{percentage}% — {score}/{quiz.questions.length}</p>
                    <Button onClick={() => router.push('/')} size="lg" className="w-full">
                        Back to All Quizzes
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-12">
            <div className="max-w-3xl mx-auto px-6">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold">{quiz.title}</h1>
                        <p className="text-muted-foreground">
                            Question {currentIndex + 1} of {quiz.questions.length}
                        </p>
                    </div>
                    <Badge variant="outline" className="font-mono px-4 py-2">
                        <Clock className="inline mr-2 h-4 w-4" />
                        {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                    </Badge>
                </div>

                <Progress value={progress} className="h-3 mb-10" />

                <Card className="mb-10">
                    <CardHeader>
                        <CardTitle className="text-xl">{currentQuestion.question}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {currentQuestion.options.map((option, i) => (
                            <Button
                                key={i}
                                variant={selectedAnswers[currentIndex] === i ? "default" : "outline"}
                                className="w-full text-left justify-start h-auto py-4"
                                onClick={() => handleSelect(i)}
                            >
                                {option}
                            </Button>
                        ))}
                    </CardContent>
                </Card>

                <div className="flex gap-4">
                    <Button
                        variant="outline"
                        onClick={handlePrevious}
                        disabled={currentIndex === 0}
                        className="flex-1"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" /> Previous
                    </Button>
                    <Button
                        onClick={handleNext}
                        disabled={selectedAnswers[currentIndex] === undefined}
                        className="flex-1"
                    >
                        {currentIndex === quiz.questions.length - 1 ? "Finish Quiz" : "Next"}
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}