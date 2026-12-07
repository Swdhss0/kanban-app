import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import UpdateTaskForm from './update-task-form';
import { deleteTask } from '@/app/actions';

// 動的な部分（params取得 + API取得）はここに集約し、Suspenseの中でだけ実行される
async function TaskDetail({ params }) {
  const { id } = await params;

  const res = await fetch(`http://localhost:3001/api/tasks/${id}`);
  if (!res.ok) {
    notFound();
  }
  const task = await res.json();

  return (
    <div>
      <UpdateTaskForm task={task} />
      <div className="mt-4">
        <form action={deleteTask}>
          <input type="hidden" name="id" value={task.id} />
          <button
            type="submit"
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            削除
          </button>
        </form>
      </div>
    </div>
  );
}

// ページ本体は「静的なshell」だけを担当。async にしない
export default function TaskDetailPage({ params }) {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">タスク詳細</h1>
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← 一覧に戻る
      </Link>
      <div className="mt-4 max-w-md">
        <Suspense fallback={<p className="text-gray-500">読み込み中...</p>}>
          <TaskDetail params={params} />
        </Suspense>
      </div>
    </main>
  );
}
