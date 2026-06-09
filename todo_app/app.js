const form = document.querySelector("#todoForm");
const input = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const itemCount = document.querySelector("#itemCount");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearBtn = document.querySelector("#clearCompleted");

let todos = []; // [{ id, text, completed }]
let currentFilter = "all";

// ── Utils ──────────────────────────────────────────────────
const genId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2);

function save() {
  localStorage.setItem("pbt09_todos", JSON.stringify(todos));
}

function load() {
  const raw = localStorage.getItem("pbt09_todos");
  todos = raw ? JSON.parse(raw) : [];
}

// ── Render ─────────────────────────────────────────────────
function renderTodos() {
  todoList.innerHTML = "";

  const filtered = todos.filter((t) => {
    if (currentFilter === "active") return !t.completed;
    if (currentFilter === "completed") return t.completed;
    return true;
  });

  if (filtered.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent =
      currentFilter === "all"
        ? "No todos yet. Add one above!"
        : `No ${currentFilter} todos.`;
    todoList.appendChild(empty);
  } else {
    // Dùng DocumentFragment để chỉ 1 lần reflow
    const frag = document.createDocumentFragment();
    filtered.forEach((todo) => frag.appendChild(createTodoEl(todo)));
    todoList.appendChild(frag);
  }

  updateCount();
}

function createTodoEl(todo) {
  const li = document.createElement("li");
  li.className = "todo-item" + (todo.completed ? " completed" : "");
  li.dataset.id = todo.id;

  // Checkbox circle
  const check = document.createElement("div");
  check.className = "todo-check";
  check.setAttribute("role", "checkbox");
  check.setAttribute("aria-checked", todo.completed);
  check.setAttribute("aria-label", "Toggle complete");
  check.tabIndex = 0;

  // Text span
  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = todo.text;
  span.title = "Double-click to edit";

  // Delete button
  const del = document.createElement("button");
  del.className = "todo-del";
  del.innerHTML = "✕";
  del.setAttribute("aria-label", "Delete todo");

  li.appendChild(check);
  li.appendChild(span);
  li.appendChild(del);

  return li;
}

function updateCount() {
  const active = todos.filter((t) => !t.completed).length;
  itemCount.textContent = `${active} item${active !== 1 ? "s" : ""} left`;
  clearBtn.style.opacity = todos.some((t) => t.completed) ? "1" : "0.3";
}

// ── CRUD ───────────────────────────────────────────────────
function addTodo(text) {
  todos.unshift({ id: genId(), text: text.trim(), completed: false });
  save();
  renderTodos();
}

function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    save();
    renderTodos();
  }
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  save();
  renderTodos();
}

function editTodo(id, li, spanEl) {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;

  const editInput = document.createElement("input");
  editInput.className = "todo-edit-input";
  editInput.type = "text";
  editInput.value = todo.text;

  li.replaceChild(editInput, spanEl);
  editInput.focus();
  editInput.select();

  function saveEdit() {
    const newText = editInput.value.trim();
    if (newText) todo.text = newText;
    else todos = todos.filter((t) => t.id !== id); // xóa nếu trống
    save();
    renderTodos();
  }

  editInput.addEventListener("blur", saveEdit);
  editInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      editInput.blur();
    }
    if (e.key === "Escape") {
      editInput.value = todo.text;
      editInput.blur();
    }
  });
}

// ── Event Delegation trên #todoList ────────────────────────
todoList.addEventListener("click", (e) => {
  const li = e.target.closest(".todo-item");
  if (!li) return;
  const id = li.dataset.id;

  // Click nút xóa
  if (e.target.closest(".todo-del")) {
    deleteTodo(id);
    return;
  }
  // Click checkbox
  if (e.target.closest(".todo-check")) {
    toggleTodo(id);
    return;
  }
  // Click text → toggle
  if (e.target.classList.contains("todo-text")) {
    toggleTodo(id);
  }
});

// Double-click để edit
todoList.addEventListener("dblclick", (e) => {
  const span = e.target.closest(".todo-text");
  if (!span) return;
  const li = span.closest(".todo-item");
  if (!li) return;
  editTodo(li.dataset.id, li, span);
});

// Keyboard access cho checkbox
todoList.addEventListener("keydown", (e) => {
  if (e.key === " " || e.key === "Enter") {
    const check = e.target.closest(".todo-check");
    if (check) {
      e.preventDefault();
      const li = check.closest(".todo-item");
      if (li) toggleTodo(li.dataset.id);
    }
  }
});

// ── Form submit ────────────────────────────────────────────
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.classList.add("shake");
    setTimeout(() => input.classList.remove("shake"), 400);
    return;
  }
  addTodo(text);
  input.value = "";
  input.focus();
});

// ── Filter buttons ─────────────────────────────────────────
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

// ── Clear completed ────────────────────────────────────────
clearBtn.addEventListener("click", () => {
  todos = todos.filter((t) => !t.completed);
  save();
  renderTodos();
});

// ── Init ───────────────────────────────────────────────────
load();
renderTodos();
