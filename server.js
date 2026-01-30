const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let tasks = [];

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const task = {
    id: Date.now(),
    text: req.body.text,
    done: false,
    priority: 1
  };
  tasks.push(task);
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  res.json({ ok: true });
});

app.patch("/api/tasks/:id", (req, res) => {
  tasks = tasks.map(t =>
    t.id == req.params.id ? { ...t, ...req.body } : t
  );
  res.json({ ok: true });
});

app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
