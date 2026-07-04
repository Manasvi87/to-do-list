const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
  todoList.innerHTML = "";

  if (todos.length === 0) {
    todoList.innerHTML = `<li class="empty">No tasks yet</li>`;
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item";

    if (todo.isEditing) {
      li.innerHTML = `
        <input class="edit-input" value="${todo.text}" />
        <div class="actions">
          <button class="action-btn save-btn">Save</button>
          <button class="action-btn delete-btn">Delete</button>
        </div>
      `;

      const editInput = li.querySelector(".edit-input");
      const saveBtn = li.querySelector(".save-btn");
      const deleteBtn = li.querySelector(".delete-btn");

      saveBtn.addEventListener("click", () => {
        const updatedText = editInput.value.trim();

        if (updatedText !== "") {
          todo.text = updatedText;
          todo.isEditing = false;
          saveTodos();
          renderTodos();
        }
      });

      deleteBtn.addEventListener("click", () => deleteTodo(todo.id));
    } else {
      li.innerHTML = `
        <span class="todo-text">${todo.text}</span>
        <div class="actions">
          <button class="action-btn edit-btn">Edit</button>
          <button class="action-btn delete-btn">Delete</button>
        </div>
      `;

      const editBtn = li.querySelector(".edit-btn");
      const deleteBtn = li.querySelector(".delete-btn");

      editBtn.addEventListener("click", () => {
        todo.isEditing = true;
        renderTodos();
      });

      deleteBtn.addEventListener("click", () => deleteTodo(todo.id));
    }

    todoList.appendChild(li);
  });
}

function addTodo(text) {
  todos.push({
    id: Date.now(),
    text,
    isEditing: false
  });

  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = todoInput.value.trim();

  if (text !== "") {
    addTodo(text);
    todoInput.value = "";
    todoInput.focus();
  }
});

renderTodos();