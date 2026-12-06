import express from "express";

const app = express();
const PORT = 3001;

const tasks = [
  { id: 1, title: 'Next.jsのチュートリアルを見る', status: 'todo' },
  { id: 2, title: '買い物に行く', status: 'doing' },
  { id: 3, title: 'レポートを提出する', status: 'done' },
];


app.get('/api/health', (req, res) => {
  res.json({status: 'ok'});
});

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.listen(PORT, () => {
  console.log(`API Server is running on : http://localhost:${PORT}`);
});
