"use strict";

const STORAGE_KEY = "esen_todo_tasks_v1";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const errorMessage = document.querySelector("#error-message");
const taskList = document.querySelector("#task-list");
const remainingCount = document.querySelector("#remaining-count");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.querySelector("#clear-completed-btn");

let tasks = loadTasks();
let currentFilter = "all";
let editingTaskId = null;

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Erreur de lecture localStorage :", error);
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getFilteredTasks() {
  if (currentFilter === "active") {
    return tasks.filter((task) => !task.completed);
  }
  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }
  return tasks;
}

function updateRemainingCount() {
  const remaining = tasks.filter((task) => !task.completed).length;
  remainingCount.textContent =
    remaining <= 1 ? `${remaining} tâche restante` : `${remaining} tâches restantes`;
}

function renderTasks() {
  const visibleTasks = getFilteredTasks();
  taskList.innerHTML = "";

  visibleTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.completed ? "task-item is-completed" : "task-item";
    li.dataset.id = String(task.id);

    const mainDiv = document.createElement("div");
    mainDiv.className = "task-main";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Marquer "${task.text}" comme terminée`);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    mainDiv.appendChild(checkbox);

    if (editingTaskId === task.id) {
      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.className = "task-edit-input";
      editInput.value = task.text;
      editInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          saveEdit(task.id, editInput.value);
        } else if (event.key === "Escape") {
          editingTaskId = null;
          renderTasks();
        }
      });
      mainDiv.appendChild(editInput);

      const actionsDiv = document.createElement("div");
      actionsDiv.className = "task-actions";

      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "action-btn";
      saveBtn.textContent = "Enregistrer";
      saveBtn.addEventListener("click", () => saveEdit(task.id, editInput.value));

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "action-btn";
      cancelBtn.textContent = "Annuler";
      cancelBtn.addEventListener("click", () => {
        editingTaskId = null;
        renderTasks();
      });

      actionsDiv.append(saveBtn, cancelBtn);
      li.append(mainDiv, actionsDiv);

      taskList.appendChild(li);
      editInput.focus();
      return;
    }

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;
    mainDiv.appendChild(span);

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "task-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "action-btn";
    editBtn.textContent = "Modifier";
    editBtn.addEventListener("click", () => {
      editingTaskId = task.id;
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "action-btn delete-btn";
    deleteBtn.textContent = "Supprimer";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    actionsDiv.append(editBtn, deleteBtn);
    li.append(mainDiv, actionsDiv);
    taskList.appendChild(li);
  });

  updateRemainingCount();
}

function addTask(text) {
  const cleaned = text.trim();
  if (cleaned === "") {
    errorMessage.textContent = "Veuillez saisir une tâche non vide.";
    return;
  }

  errorMessage.textContent = "";
  const newTask = {
    id: Date.now(),
    text: cleaned,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  if (editingTaskId === id) {
    editingTaskId = null;
  }
  saveTasks();
  renderTasks();
}

function saveEdit(id, newText) {
  const cleaned = newText.trim();
  if (cleaned === "") {
    errorMessage.textContent = "Le texte de la tâche ne peut pas être vide.";
    return;
  }

  errorMessage.textContent = "";
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, text: cleaned } : task
  );
  editingTaskId = null;
  saveTasks();
  renderTasks();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(taskInput.value);
  if (errorMessage.textContent === "") {
    taskInput.value = "";
    taskInput.focus();
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");
    renderTasks();
  });
});

clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

renderTasks();