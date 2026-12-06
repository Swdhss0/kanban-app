'use client';

import React from 'react'
import { useActionState } from 'react';
import { createTask } from './actions';


const CreateTaskForm = () => {
  const [ state, formAction, isPending ] = useActionState(createTask, { error: null });

  return (
    <div className="mb-6">
      <form action={formAction} className="flex gap-2">
        <input
          type="text"
          name="title"
          placeholder="新しいタスク"
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 bg-white"
        />
        <button
          type="submit"
          disabled={isPending}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isPending ? '追加中...' : '追加'}
        </button>
      </form>
      {state.error && <p className="mt-2 text-sm text-red-600">{state.error}</p>}
    </div>
  )
}

export default CreateTaskForm
