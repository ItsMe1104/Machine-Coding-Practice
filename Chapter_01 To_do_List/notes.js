// NOTE :- Get the Edge cases at the last

//?? 1) Problem Statement :-
// --> Design a Todo list using vanilla JS


//? Requirements :-
// a) Functionality :- Adding, editing and deleting task
// b) User Interface :- Intuitive and easy to use
// c) Error Handling :- Errors should me handled effectively
// d) Code Quality :- Well-structured, readable, organized


//*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************** */

//?? 2) Points for index.html

// --> Get the boiler plate code
// --> Attach the js and css files

//?? Inside body :-
// --> Get a heading tag as "Todo-List"
// --> Get a form containing input and a submit button
// --> After the form get a <ul> to dynamically add or delete the list items

//? NOTE :-
// --> Give Proper classes & placeholders

{
  <>
    <form >
      <input type="text" name="" id="" placeholder="Enter Your Task" />
      <button type="submit">Add Task</button>
    </form>

    <ul></ul>
  </>
}



//*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************** */


//?? 3) Points for JS :-

//?? Point 1 :-
// --> Whenever our DOM Content is loaded on the webpage, we should add all our eventListeners and logics

// --> To implement this, add an event listener on the document with the event "DOMContentLoaded"
// --> Include all our event listeners and logics inside the above event listener

document.addEventListener("DOMContentLoaded", () => {
  // All the event Listeners, variable declarations, Logics
})


//******************************** */


//?? Point 2 :-
// --> First capture all the DOM elements inside the variables
// --> Add an event Listener on the form and prevent its default behavior
// --> Add the event listeners for the <input> inside it to get the input value

//?? NOTE :-
// --> Add a trim() to the input value
// --> So that it can trim the preceding & trailing spaces if any

const todoForm = document.querySelector(".todo-form");
const todoInput = document.querySelector(".todo-input");
const todoList = document.querySelector(".todo-list");
const todoSubmit = document.querySelector(".todo-submit");

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newTask = todoInput.value.trim();
})



//******************************** */


//?? Point 3 :-
// iii) Error handling,  if on submitting the input value is empty
// --> throw an alert, saying Input is empty

if (newTask != "") {
  // further proceed
}
else {
  alert("Empty task cannot be created")
}


//******************************** */


//?? Point 4 :-
// iv) If the input value is not empty, we have to check if we are adding a task or editing a task
// --> Make a function to add a todo and pass the input Value

if (newTask != "") {
  // edit item

  // add item 
  addTodo(newTask);
}
else {
  alert("Empty task cannot be created")
}


//******************************** */


//?? Point 5 :-
// v) Create the addTodo function inside the event Handler for DOMContentLoaded :-
// --> Create a list item with a span tag, edit button and delete button

function addTodo(newTask) {
  const listItem = document.createElement("li")
  const deleteButton = document.createElement("button")
  const removeButton = document.createElement("button")
}


//******************************** */


//?? Point 6 :-
// --> In the addTodo fn(), add the span tag, edit & remove button inside list item 
// a) For span tag, we can add it using innerHTML of list item (we can also do it like buttons)

// b) For buttons, we can use innerText to add text in them
// --> Then add them inside the list item using appendChild()

// c) Finally add the list item inside <ul> tag

//?? Edge Case :-
// d) Once the list item is added, clear the input field

function addTodo(newTask) {
  const listItem = document.createElement("li")
  const editButton = document.createElement("button")
  const removeButton = document.createElement("button")

  listItem.innerHTML = `<span>${newTask}</span>`
  editButton.innerText("✏️")
  editButton.innerText("❌")

  // adding button to list item
  listItem.appendChild(editButton)
  listItem.appendChild(removeButton)

  // adding list item to <ul>
  todoList.appendChild(listItem)

  // clearing the input field
  todoInput.value = ""
}


//******************************** */


//?? Point 7 :-
// Adding eventListeners on the edit & remove button

//? choice 1 :-
// --> Add individual Event Listeners for both the buttons at the time of creation
// --> Means 2n eventListeners for "n" List items

//?? choice 2 (Better version) :-
// --> Use Event Delegation
// --> Add it to the <ul>
// --> Check if the click happened on a button using "tagName" property on target element (check in caps)
// --> Check the click happened on which button and based on that do implement the functionality

// --> Add the eventListener on <ul> just as we store them inside

todoList.addEventListener("click", (e) => {
  const target = e.target;
  if (target.tagName === "BUTTON") {
    const parent_list_item = target.parentNode;

    if (target.innerText === "✏️") {
      // edit 
    }
    else if (target.innerText === "❌") {
      // remove
    }
  }
})


//******************************** */

//?? Point 8 :-
// --> Removing the task (list item) for the specific "remove" button for which click happened
// --> For removing, we must select the entire list item from the target
// --> It is the parentNode of target button

todoList.addEventListener("click", (e) => {
  const target = e.target;

  // extracting parentNode
  const parent_list_item = target.parentNode;

  if (target.tagName === "BUTTON") {
    const parent_list_item = target.parentNode;

    if (target.innerText === "✏️") { }

    else if (target.innerText === "❌") {
      // remove the list item
      parent_list_item.remove();
    }
  }
})


//******************************** */


//?? Point 9 :-
// --> Editing the task using Edit button

//?? To set the edit mode
// --> Create two variables editMode & edit item on the place we created other variables
// --> Set them initially to false and null


//? On clicking the edit button,
// --> set the edit mode to true and edit item to that specific list item (parentNode of edit button)
// --> We will use the same input tag, that we used for adding items, hence :-
// a) Get the text of the task to be updated in the input field using the <span> through firstChild
// b) focus on it


const editMode = false;
const editItem = null;

//...

todoList.addEventListener("click", (e) => {
  const target = e.target;

  // extracting parentNode
  const parent_list_item = target.parentNode;

  if (target.tagName === "BUTTON") {
    const parent_list_item = target.parentNode;

    if (target.innerText === "✏️") {
      editMode = true;               // Edit Todo
      editItem = parent_list_item;

      todoSubmit.innerText = "Edit Task";
      todoInput.value = editItem.firstChild.innerText;
      todoInput.focus()
    }

    else if (target.innerText === "❌") {
      // remove the list item
      parent_list_item.remove();     // Delete Todo
    }
  }
})


//******************************** */


//?? Point 10 :-
// --> Updating the older task with the edited task when edit Task button is clicked
// --> Since we are using the same input field and the same submit button
// --> We can specify the functionality within the form's submit event Listener only
// --> When the edit mode is true, we will specify the functionality for edit task
// --> When false, then we will use the functionality of add task


todoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newTask = todoInput.value.trim();

  if (newTask != "") {
    if (editMode === true) {
      // EDIT TASK
    }
    else {
      // ADD TASK
      addTodo(newTask)
    }
  }
})




//******************************** */


//?? Point 11 :-
// --> Implementing Edit Task functionality

// ==> Whenever the submit button gets clicked in edit mode :-
// a) Get the updated trimmed text from the input field 
// b) Update that text in the span tag (first child) of that list item to be updated
// c) Update the text of submit button back to "Add Task"
// d) Make the input field empty

// e) Set the edit Mode to false and edit element to null again

if (newTask != "") {
  if (editMode === true) {
    editItem.firstChild.innerText = todoInput.value.trim();
    todoSubmit.innerText = "Add Text"

    todoInput.value = ""

    editMode = false;
    editItem = null;
  }
  else {
    // ADD TASK
    addTodo(newTask)
  }
}


//************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************** */


//?? Edge Cases :-

// i) Make a DOMContentLoaded event Listener on the document at the starting
// --> put all the logics, event Listeners, variables inside it
//? (Point 1 of JS)


// ii) On submitting use the trim() on the input value to ignore the preceding and trailing spaces if any.
//?? (Point 2 of JS)


// iii) Error handling if on submitting the input value is empty
//?? (Point 3 of JS)


// iv) innerHTML vs innerText
//?? (Point 6 of JS)


// v) Clearing the input field once the list item is added to the <ul> DOM
//?? (Point 6 of JS)


// vi) Event Delegation :-
// --> Instead of adding event listeners for both buttons on all list items
// --> Add it in the <ul> and check using tagName, if the target is those buttons
//?? (Point 7 of JS)


// viii) Using parentNode :-
// --> To get the list item to be deleted by clicking its delete button, use the "parentNode" property
// --> To delete the element use .remove() on that element
//?? (Point 8 of JS)


// ix) Using firstChild :-
// --> To get the first child of any element use firstChild
//?? (Point 9 of JS)


// x) Once we click on the edit button, the input field should have the text from the list item
// --> It should also be automatically focused
//?? (Point 10 of JS)


// xi) While getting the updated text from input field again use the trim()
//?? (Point 11 of JS)

// xii) When the edit part is over, make the edit mode back to off and edit Element back to null (VVI)
//?? (Point 11 of JS)