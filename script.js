// prezrenie pamate že či neičo tam je
let todos = JSON.parse(localStorage.getItem("taskflow_todos")) || [];
let categories = JSON.parse(localStorage.getItem("taskflow_categories")) || [];

// funkcie pre ukladanie do pamäti
function saveTodos() {
  localStorage.setItem("taskflow_todos", JSON.stringify(todos));
}
function saveCategories() {
  localStorage.setItem("taskflow_categories", JSON.stringify(categories));
}

// --- DOM elementy ---
const todoInput = document.getElementById("todo-input");
const todoCategorySelect = document.getElementById("todo-category");
const addTodoBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const emptyStateTodos = document.getElementById("empty-state-todos");
const searchInput = document.getElementById("search-input");

const categoryInput = document.getElementById("category-input");
const addCategoryBtn = document.getElementById("add-category-btn");
const categoryList = document.getElementById("category-list");
const emptyStateCategories = document.getElementById("empty-state-categories");

// --- kategorie ---
if (categoryList) {
  renderCategories();

  // Pridanie kategórie
  addCategoryBtn.addEventListener("click", () => {
    const text = categoryInput.value.trim();
    if (text) {
      categories.push(text);
      saveCategories();
      renderCategories();
      categoryInput.value = ""; // Vyčistiť input
    }
  });

  // spustenie tej istej funkcie len enterom
  categoryInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
      addCategoryBtn.click();
    }
  });
}

function renderCategories() {
  categoryList.innerHTML = "";
  // Zobraz/Skry empty state
  if (categories.length === 0) {
    emptyStateCategories.style.display = "flex";
  } else {
    emptyStateCategories.style.display = "none";

    // Vykreslenie kategórií
    categories.forEach((categoria, index) => {
      const li = document.createElement("li");
      li.innerHTML =
        "<span>" +
        categoria +
        "</span>" +
        '<button class="delete-btn" onclick="deleteCategory(' +
        index +
        ')">&times;</button>';
      categoryList.appendChild(li);
    });
  }
}

window.deleteCategory = function (index) {
  categories.splice(index, 1);
  saveCategories();
  renderCategories();
};

// --- ulohy ---
if (todoList) {
  renderTodos(todos); // Vykresliť všetky
  populateCategorySelect();

  // Pridanie úlohy
  addTodoBtn.addEventListener("click", () => {
    const text = todoInput.value.trim();
    const category = todoCategorySelect.value;

    if (text) {
      const newTodo = {
        id: Date.now(),
        text: text,
        category: category,
        completed: false,
      };
      todos.push(newTodo);
      saveTodos();
      renderTodos(todos);
      todoInput.value = "";
    }
  });

  todoInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
      addTodoBtn.click();
    }
  });

  // Vyhľadávanie
  searchInput.addEventListener("input", (event) => {
    const searchText = event.target.value.toLowerCase();
    const filteredTodos = todos.filter((todo) =>
      todo.text.toLowerCase().includes(searchText)
    );
    renderTodos(filteredTodos);
  });
}

function populateCategorySelect() {
  if (!todoCategorySelect) return;
  // Zachováme prvú možnosť "No Category" a pridáme zvyšok
  todoCategorySelect.innerHTML = '<option value="">No Category</option>';

  categories.forEach((categoria) => {
    const option = document.createElement("option");
    option.value = categoria;
    option.textContent = categoria;
    todoCategorySelect.appendChild(option);
  });
}

function renderTodos(todosToRender) {
  todoList.innerHTML = "";

  if (todos.length === 0) {
    // Ak nie su vobec žiadne ulohy
    emptyStateTodos.style.display = "flex";
    emptyStateTodos.querySelector("p").textContent = "No todos found";
  } else if (todosToRender.length === 0) {
    // Ak sú ulohy ale vyhľadávanie nič nenašlo
    emptyStateTodos.style.display = "flex";
    emptyStateTodos.querySelector("p").textContent = "No match found";
  } else {
    emptyStateTodos.style.display = "none";

    todosToRender.forEach((todo) => {
      const li = document.createElement("li");
      // Pridanie triedy ak je splnena
      if (todo.completed) li.classList.add("completed");

      // Ak má kategoriu zobrazíme ju
      const categoryBadge = todo.category
        ? '<span class="task-category">' + todo.category + "</span>"
        : "";

      li.innerHTML =
        '<div class="task-info" onclick="toggleTodo(' +
        todo.id +
        ')" style="cursor: pointer; flex: 1;">' +
        categoryBadge +
        "<span>" +
        todo.text +
        "</span>" +
        "</div>" +
        '<button class="delete-btn" onclick="deleteTodo(' +
        todo.id +
        ')">&times;</button>';
      todoList.appendChild(li);
    });
  }
}

// Odškrtnutie úlohy
window.toggleTodo = function (id) {
  const todo = todos.find((todoItem) => todoItem.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos();

    const searchText = searchInput.value.toLowerCase();
    const filtered = todos.filter((todoItem) =>
      todoItem.text.toLowerCase().includes(searchText)
    );
    renderTodos(filtered);
  }
};

// Zmazanie úlohy
window.deleteTodo = function (id) {
  todos = todos.filter((todoItem) => todoItem.id !== id);
  saveTodos();

  const searchText = searchInput.value.toLowerCase();
  const filtered = todos.filter((todoItem) =>
    todoItem.text.toLowerCase().includes(searchText)
  );
  renderTodos(filtered);
};
