type Quiz = {
  id: number;
  title: string;
  description: string;
};

export default function QuizCard({ quiz }: { quiz: Quiz }) {
  return (
    <div className="p-4 border rounded-xl shadow hover:shadow-lg transition">
      <h2 className="text-xl font-bold">{quiz.title}</h2>
      <p className="text-gray-500">{quiz.description}</p>

      <button className="mt-3 bg-blue-500 text-white px-4 py-2 rounded">
        Start Quiz
      </button>
    </div>
  );
}