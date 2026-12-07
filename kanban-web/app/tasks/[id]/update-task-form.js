'use client';

import { useActionState } from 'react';
import { updateTask } from '@/app/actions';

export default function UpdateTaskForm({ task }) {
  const [state, formAction, isPending] = useActionState(updateTask, { error: null });

  return (
    <form action={formAction} className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
      <input type="hidden" name="id" value={task.id} />
      <div>
        <label className="block text-sm text-gray-600 mb-1">タスク名</label>
        <input
          type="text"
          name="title"
          defaultValue={task.title}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />
      </div>
      <div>
        <label className="block text-sm text-gray-600 mb-1">ステータス</label>
        <select
          name="status"
          defaultValue={task.status}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white"
        >
          <option value="todo">todo（やること）</option>
          <option value="doing">doing（進行中）</option>
          <option value="done">done（完了）</option>
        </select>
      </div>
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      <button
        type="submit"
        disabled={isPending}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? '保存中...' : '保存'}
      </button>
    </form>
  );
}
