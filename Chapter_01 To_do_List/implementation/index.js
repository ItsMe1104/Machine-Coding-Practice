document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.querySelector(".todo-form");
  const todoInput = document.querySelector(".todo-input");
  const todoList = document.querySelector(".todo-list");
  const todoSubmit = document.querySelector(".todo-submit");

  let editMode = false;
  let editItem = null;

  // Event delegation :-
  todoList.addEventListener("click", (e) => {
    const target = e.target;
    if (target.tagName === "BUTTON") {
      const parent_list_item = target.parentNode;

      if (target.innerText === "❌") {
        parent_list_item.remove();    // Delete Todo
      }
      else if (target.innerText === "✏️") {

        editMode = true;              // Edit Todo
        editItem = parent_list_item;

        todoSubmit.innerText = "Edit Task";
        todoInput.value = parent_list_item.firstChild.innerText;
        todoInput.focus();
      }
    }
  })

  todoForm.addEventListener("submit", (e) => {
    // preventing default behavior
    e.preventDefault();

    const newTask = todoInput.value.trim();

    // Error Handling
    if (newTask != "") {

      if (editMode === true) {   // edit task
        editItem.firstChild.innerText = todoInput.value;

        todoInput.value = "";
        todoSubmit.innerText = "Add Task"

        editMode = false;
        editItem = null;
      }
      else {  // add task
        addTodo(newTask)
      }
    }
    else {
      alert("EMpty Task cannot be created");
    }
  })

  function addTodo(newTask) {
    const listItem = document.createElement("li")
    const editButton = document.createElement("button")
    const removeButton = document.createElement("button")

    listItem.innerHTML = `<span>${newTask}</span>`
    editButton.innerText = "✏️"
    removeButton.innerText = "❌"

    // adding button to list item
    listItem.appendChild(editButton)
    listItem.appendChild(removeButton)

    // adding list item to <ul>
    todoList.appendChild(listItem)

    // clearing the input field
    todoInput.value = "";

  }
})

