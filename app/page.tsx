import TodoApp from "@/components/TodoApp";

export default function Home() {
  return (
    <main className="min-h-screen flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">My TODOs</h1>
          <p className="text-slate-500 text-sm">タスクを整理して生産性を上げよう</p>
        </div>
        <TodoApp />
      </div>
    </main>
  );
}
