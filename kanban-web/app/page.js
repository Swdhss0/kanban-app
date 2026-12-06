import React, {Suspense} from 'react'
import CreateTaskForm from './create-task-form';

async function TaskList() {
  const res = await fetch('http://localhost:3001/api/tasks');
  if (!res.ok) {
    throw new Error('タスクの取得に失敗しました');
  }

  const tasks = await res.json();

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <li key={task.id} className="border border-gray-200 rounded-lg p-3 bg-white shadow-sm">
          <span className="text-gray-800">{task.title}</span>
          <span className="ml-2 text-xs text-gray-500">[{task.status}]</span>
        </li>
      ))}
    </ul>
  )
}

const page = async () => {
  return (
    <>
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Kanban Board</h1>
      <CreateTaskForm />
      <Suspense fallback={<p className="text-gray-500">読み込み中...</p>}>
        <TaskList />
      </Suspense>
    </main>
    </>
  )
}

export default page
