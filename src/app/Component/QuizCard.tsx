// components/QuizCard.tsx
import Link from 'next/link';
import { Quiz } from '@/app/types/quiz';

export default function QuizCard({ quiz }: { quiz: Quiz }) {
    const difficultyColor = {
        Easy: 'bg-green-100 text-green-700',
        Medium: 'bg-yellow-100 text-yellow-700',
        Hard: 'bg-red-100 text-red-700',
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${difficultyColor[quiz.difficulty]}`}>
                        {quiz.difficulty}
                    </span>
                    <span className="text-sm text-gray-500">{quiz.timeLimit} min</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">{quiz.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{quiz.description}</p>

                <div className="flex items-center justify-between text-sm">
                    <div>
                        <span className="font-semibold text-indigo-600">{quiz.totalQuestions}</span>
                        <span className="text-gray-500"> questions</span>
                    </div>
                    <div className="text-xs text-gray-500">{quiz.category}</div>
                </div>
            </div>

            <div className="border-t border-gray-100 p-4">
                <Link
                    href={`/quiz/${quiz.slug}`}          // ← Now using slug
                    className="block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-xl transition-colors"
                >
                    Start Quiz
                </Link>
            </div>
        </div>
    );
}