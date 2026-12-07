import express from "express";

const app = express();
const PORT = 3001;

app.use(express.json());

const tasks = [
  { id: 1, title: 'Next.jsのチュートリアルを見る', status: 'todo' },
  { id: 2, title: '買い物に行く', status: 'doing' },
  { id: 3, title: 'レポートを提出する', status: 'done' },
];
let nextId = 4;

app.get('/api/health', (req, res) => {
  res.json({status: 'ok'});
});

// タスク取得
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});


// タスク作成
app.post('/api/tasks', async (req, res) => {
  const { title } = req.body ?? {};

  if(!title || typeof title !== 'string' || title.trim() == '') {
    const error = new Error('titleは必須です');
    error.status = 400;
    throw error;
  }

  const task = {id: nextId++, title: title.trim(), status: 'todo'};
  tasks.push(task);
  res.status(201).json(task);
});

//タスク1件取得
app.get('/api/tasks/:id', async (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if(!task) {
    const error = new Error('タスクが見つかりません');
    error.status = 404;
    throw error;
  }
  res.json(task);
});

// タスク更新
app.put('/api/tasks/:id', async (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if(!task) {
    const error = new Error('タスクが見つかりません');
    error.status = 404;
    throw error;
  }

  const { title, status } = req.body ?? {};

  if(typeof title !== 'string' || title.trim() == '') {
    const error = new Error('titleが不正です');
    error.status = 404;
    throw error;
  }

  if(!['todo', 'doing', 'done'].includes(status)) {
    const error = new Error('statusは todo / doing / done のいずれかです');
    error.status = 400;
    throw error;
  }

  task.title = title.trim();
  task.status = status;
  res.json(task);
});

// タスク削除
app.delete('/api/tasks/:id', async (req, res) => {
  const index = tasks.findIndex((t) => t.id === Number(req.params.id));

  if(index === -1) {
    const error = new Error('タスクが見つかりません');
    error.status = 404;
    throw error;
  }

  tasks.splice(index, 1);
  res.status(204).end();
});

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  console.error(`[Error] ${err.message}`);
  res.status(status).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`API Server is running on : http://localhost:${PORT}`);
});
