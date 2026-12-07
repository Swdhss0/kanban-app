'use server';

import { refresh } from 'next/cache';
import { redirect } from  'next/navigation';

export async function createTask(prevState, formData) {
  const title = String(formData.get('title') ?? '').trim();

  if(title === '') {
    return { error: 'タスク名を入力してください' };
  }

  const res = await fetch('http://localhost:3001/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });

  if(!res.ok) {
    const data = await res.json().catch(() => ({}));
    return { error: data.error ?? 'タスクの取得に失敗しました' }
  }

  refresh();
  return { error: null }
};


// 編集
export async function updateTask(prevState, formData) {
  const id = String(formData.get('id') ?? '');
  const title = String(formData.get('title') ?? '').trimEnd();
  const status = String(formData.get('status') ?? '');

  if(title === ''){
    return { error: 'タスク名を入力してください' };
  }
  if(!['todo', 'doing', 'done'].includes(status)) {
    return { error: 'ステータスが不正です' };
  }

  const res = await fetch(`http://localhost:3001/api/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, status }),
  });

  if(!res.ok) {
    const data = await res.json().catch(() => ({}));
    return { error: data.error ?? '更新に失敗しました' };
  }

  refresh();
  return { error: null };
}

// 削除
export async function deleteTask(formData) {
  const id = String(formData.get('id') ?? '');
  if(!id) return;

  await fetch(`http://localhost:3001/api/tasks/${id}`, {
    method: 'DELETE',
  });

  redirect('/');
};
