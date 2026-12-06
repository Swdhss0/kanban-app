'use server';

import {refresh } from 'next/cache';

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
