const apiPath = '/todos';
const state = {
  todos: [],
  editingId: null
};

const elements = {
  todoForm: document.getElementById('todo-form'),
  todoTitle: document.getElementById('todo-title'),
  todoList: document.getElementById('todo-list'),
  emptyState: document.getElementById('empty-state'),
  statusMessage: document.getElementById('status-message'),
  formError: document.getElementById('form-error'),
  reloadButton: document.getElementById('reload-button')
};

function setStatus(message, isError = false) {
  elements.statusMessage.textContent = message;
  elements.statusMessage.style.color = isError ? 'var(--accent)' : 'var(--text)';
}

function clearStatus() {
  setStatus('');
  elements.formError.textContent = '';
}

function setLoading(isLoading) {
  elements.reloadButton.disabled = isLoading;
  elements.todoForm.querySelector('button').disabled = isLoading;
}

function fetchTodos() {
  setLoading(true);
  clearStatus();

  fetch(apiPath)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Unable to load tasks.');
      }
      return response.json();
    })
    .then((todos) => {
      state.todos = Array.isArray(todos) ? todos : [];
      renderTodos();
      if (state.todos.length === 0) {
        setStatus('No tasks found. Add one to get started.');
      }
    })
    .catch((error) => {
      showError('Unable to load tasks. Please refresh or try again later.');
      state.todos = [];
      renderTodos();
    })
    .finally(() => setLoading(false));
}

function showError(message) {
  setStatus(message, true);
}

function handleFormSubmit(event) {
  event.preventDefault();
  elements.formError.textContent = '';
  const title = elements.todoTitle.value.trim();

  if (!title) {
    elements.formError.textContent = 'Task title is required.';
    return;
  }

  const payload = { title };
  if (state.editingId) {
    updateTodo(state.editingId, payload);
    return;
  }

  createTodo(payload);
}

function createTodo(payload) {
  setLoading(true);
  fetch(apiPath, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Unable to create task.');
      }
      return response.json();
    })
    .then(() => {
      elements.todoTitle.value = '';
      setStatus('Task added successfully.');
      fetchTodos();
    })
    .catch(() => {
      showError('Unable to create task. Please try again.');
    })
    .finally(() => setLoading(false));
}

function updateTodo(id, payload) {
  setLoading(true);
  fetch(`${apiPath}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Unable to update task.');
      }
      return response.json();
    })
    .then(() => {
      state.editingId = null;
      elements.todoForm.querySelector('button').textContent = 'Add Task';
      elements.todoTitle.value = '';
      setStatus('Task updated successfully.');
      fetchTodos();
    })
    .catch(() => {
      showError('Unable to update task. Please try again.');
    })
    .finally(() => setLoading(false));
}

function deleteTodo(id) {
  setLoading(true);
  fetch(`${apiPath}/${id}`, { method: 'DELETE' })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Unable to delete task.');
      }
      setStatus('Task deleted successfully.');
      fetchTodos();
    })
    .catch(() => {
      showError('Unable to delete task. Please try again.');
    })
    .finally(() => setLoading(false));
}

function editTodo(todo) {
  state.editingId = todo.id;
  elements.todoTitle.value = todo.title || '';
  elements.todoForm.querySelector('button').textContent = 'Save Task';
  elements.todoTitle.focus();
}

function toggleComplete(todo) {
  const payload = { title: todo.title, completed: !todo.completed };
  updateTodo(todo.id, payload);
}

function renderTodos() {
  elements.todoList.innerHTML = '';

  if (state.todos.length === 0) {
    elements.emptyState.classList.remove('hidden');
    return;
  }

  elements.emptyState.classList.add('hidden');

  state.todos.forEach((todo) => {
    const item = document.createElement('article');
    item.className = 'todo-item';

    const header = document.createElement('div');
    header.className = 'todo-item-header';

    const title = document.createElement('h3');
    title.className = 'todo-item-title';
    title.textContent = todo.title;

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = todo.completed ? 'Done' : 'Open';

    const controls = document.createElement('div');
    controls.className = 'todo-item-controls';

    const toggleButton = document.createElement('button');
    toggleButton.type = 'button';
    toggleButton.className = 'button secondary-button rounded-button';
    toggleButton.textContent = todo.completed ? 'Mark Open' : 'Mark Done';
    toggleButton.addEventListener('click', () => toggleComplete(todo));

    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.className = 'button secondary-button rounded-button';
    editButton.textContent = 'Edit';
    editButton.addEventListener('click', () => editTodo(todo));

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'button secondary-button rounded-button';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => deleteTodo(todo.id));

    controls.append(toggleButton, editButton, deleteButton);
    header.append(title, badge);
    item.append(header, controls);
    elements.todoList.appendChild(item);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  elements.todoForm.addEventListener('submit', handleFormSubmit);
  elements.reloadButton.addEventListener('click', fetchTodos);
  fetchTodos();
});
