let tasks = [];

async function loadTasks() {
  const res = await fetch("/api/tasks");
  tasks = await res.json();
  render();
}

async function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value.trim()) return;

  await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: input.value })
  });

  input.value = "";
  loadTasks();
}

async function removeTask(id) {
  await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  loadTasks();
}

async function toggleDone(id) {
  const task = tasks.find(t => t.id === id);

  await fetch(`/api/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done: !task.done })
  });

  loadTasks();
}

async function updatePriority(id, value) {
  await fetch(`/api/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ priority: Number(value) })
  });

  loadTasks();
}

function render() {
  const list = document.getElementById("list");
  const search = document.getElementById("search").value.toLowerCase();
  const status = document.getElementById("statusFilter").value;
  const sort = document.getElementById("sortDir").value;

  list.innerHTML = "";

  let filtered = tasks
    .filter(t => t.text.toLowerCase().includes(search))
    .filter(t => {
      if (status === "all") return true;
      if (status === "done") return t.done === true;
      if (status === "undone") return t.done === false;
    })
    .sort((a, b) => {
      return sort === "asc"
        ? Number(a.priority) - Number(b.priority)
        : Number(b.priority) - Number(a.priority);
    });

  filtered.forEach(t => {
    const el = document.createElement("div");
    el.className = "task";

    el.innerHTML = `
      <div>
        <input type="checkbox" ${t.done ? "checked" : ""} onclick="toggleDone(${t.id})">
        <span class="${t.done ? "done" : ""}">${t.text}</span>
      </div>

      <div>
        <input type="number" min="1" max="10" value="${t.priority}"
               onchange="updatePriority(${t.id}, this.value)" style="width: 50px;">
        <button onclick="removeTask(${t.id})">X</button>
      </div>
    `;

    list.appendChild(el);
  });
}

loadTasks();
