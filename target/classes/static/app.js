const apiPath = '/todos';
const notebookCategories = [
  { key: 'cruciferous', title: 'Cruciferous', items: ['Brussels cabbage', 'Broccoli', 'Cauliflower'] },
  { key: 'greens', title: 'Leafy greens', items: ['Spinach', 'Kale', 'Lettuce'] },
  { key: 'roots', title: 'Roots', items: ['Carrots', 'Beets', 'Turnips'] }
];

const state = {
  todos: [],
  editingId: null,
  notebookOpen: false,
  notebookActiveTab: 'recommended',
  notebookProducts: [],
  notebookSelectedCategory: notebookCategories[0].key
};

const elements = {
  todoForm: document.getElementById('todo-form'),
  todoTitle: document.getElementById('todo-title'),
  todoList: document.getElementById('todo-list'),
  emptyState: document.getElementById('empty-state'),
  statusMessage: document.getElementById('status-message'),
  formError: document.getElementById('form-error'),
  reloadButton: document.getElementById('reload-button'),
  notebookModal: document.getElementById('notebook-modal'),
  notebookClose: document.getElementById('notebook-close'),
  notebookTabs: Array.from(document.querySelectorAll('.notebook-tab')),
  notebookPanels: Array.from(document.querySelectorAll('.notebook-panel')),
  notebookProductForm: document.getElementById('notebook-product-form'),
  notebookProductInput: document.getElementById('notebook-product-input'),
  notebookProductList: document.getElementById('notebook-product-list'),
  notebookProductEmpty: document.getElementById('notebook-product-empty'),
  categoryList: document.getElementById('category-list'),
  recommendationDetails: document.getElementById('recommendation-details')
};

function isShoppingTodoTitle(title) {
  const normalized = title.trim().toLowerCase();
  return normalized === 'shopping' || normalized === 'cumparaturi';
}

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

function openNotebook() {
  if (state.notebookOpen) {
    return;
  }

  state.notebookOpen = true;
  elements.notebookModal.classList.remove('hidden');
  renderNotebook();
}

function closeNotebook() {
  state.notebookOpen = false;
  elements.notebookModal.classList.add('hidden');
}

function setNotebookTab(tabName) {
  state.notebookActiveTab = tabName;
  renderNotebook();
}

function renderNotebook() {
  elements.notebookTabs.forEach((tab) => {
    const isActive = tab.dataset.tab === state.notebookActiveTab;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  elements.notebookPanels.forEach((panel) => {
    const isActive = panel.id === `${state.notebookActiveTab === 'blank-page' ? 'blank-page' : 'recommended'}-panel`;
    panel.classList.toggle('active', isActive);
  });

  renderRecommendations();
  renderNotebookProducts();
}

function renderRecommendations() {
  elements.categoryList.innerHTML = '';
  elements.recommendationDetails.innerHTML = '';

  notebookCategories.forEach((category) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `category-chip${category.key === state.notebookSelectedCategory ? ' active' : ''}`;
    button.textContent = category.title;
    button.addEventListener('click', () => {
      state.notebookSelectedCategory = category.key;
      renderRecommendations();
    });
    elements.categoryList.appendChild(button);
  });

  const selectedCategory = notebookCategories.find((category) => category.key === state.notebookSelectedCategory) || notebookCategories[0];
  const heading = document.createElement('h3');
  heading.textContent = selectedCategory.title;
  const list = document.createElement('ul');
  list.className = 'recommendation-list';

  selectedCategory.items.forEach((item) => {
    const listItem = document.createElement('li');
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'recommendation-item';
    action.textContent = item;
    action.addEventListener('click', () => {
      addNotebookProduct(item);
      setNotebookTab('blank-page');
    });
    listItem.appendChild(action);
    list.appendChild(listItem);
  });

  elements.recommendationDetails.append(heading, list);
}

function addNotebookProduct(value) {
  const trimmedValue = value.trim();
  if (!trimmedValue) {
    return;
  }

  const alreadyAdded = state.notebookProducts.some((product) => product.toLowerCase() === trimmedValue.toLowerCase());
  if (alreadyAdded) {
    setStatus('That product is already on your list.');
    return;
  }

  state.notebookProducts.push(trimmedValue);
  renderNotebookProducts();
}

function renderNotebookProducts() {
  elements.notebookProductList.innerHTML = '';

  if (state.notebookProducts.length === 0) {
    elements.notebookProductEmpty.classList.remove('hidden');
    return;
  }

  elements.notebookProductEmpty.classList.add('hidden');

  const list = document.createElement('ul');
  list.className = 'notebook-product-items';

  state.notebookProducts.forEach((product) => {
    const item = document.createElement('li');
    item.textContent = product;
    list.appendChild(item);
  });

  elements.notebookProductList.appendChild(list);
}

function handleNotebookProductSubmit(event) {
  event.preventDefault();
  addNotebookProduct(elements.notebookProductInput.value);
  elements.notebookProductInput.value = '';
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
    .catch(() => {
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
      if (isShoppingTodoTitle(payload.title) && !state.notebookOpen) {
        openNotebook();
      }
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

    const openButton = document.createElement('button');
    openButton.type = 'button';
    openButton.className = 'button primary-button rounded-button';
    openButton.textContent = 'Open';
    openButton.addEventListener('click', () => openNotebook());

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'button secondary-button rounded-button';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => deleteTodo(todo.id));

    controls.append(toggleButton, editButton);
    if (isShoppingTodoTitle(todo.title)) {
      controls.append(openButton);
    }
    controls.append(deleteButton);
    header.append(title, badge);
    item.append(header, controls);
    elements.todoList.appendChild(item);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  elements.todoForm.addEventListener('submit', handleFormSubmit);
  elements.reloadButton.addEventListener('click', fetchTodos);
  elements.notebookClose.addEventListener('click', closeNotebook);
  elements.notebookTabs.forEach((tab) => {
    tab.addEventListener('click', () => setNotebookTab(tab.dataset.tab));
  });
  elements.notebookProductForm.addEventListener('submit', handleNotebookProductSubmit);
  elements.notebookModal.addEventListener('click', (event) => {
    if (event.target === elements.notebookModal) {
      closeNotebook();
    }
  });
  renderNotebook();
  fetchTodos();
});
