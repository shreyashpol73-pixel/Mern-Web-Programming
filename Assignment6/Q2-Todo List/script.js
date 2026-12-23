
// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

// Add Task Function
function addTask() {

    const taskValue = taskInput.value.trim();

    // Prevent empty tasks
    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    const li = document.createElement("li");

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskValue;
    span.className = "task-text";

    // Mark task as completed
    checkbox.addEventListener("change", function() {
        span.classList.toggle("completed");
        updateCount();
    });

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    // Delete task
    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCount();
    });

    // Add elements to list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add task to list
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";

    updateCount();
}

// Update task counters
function updateCount() {

    const allTasks = taskList.querySelectorAll("li");
    const completed = taskList.querySelectorAll("input[type='checkbox']:checked");

    totalTasks.textContent = allTasks.length;
    completedTasks.textContent = completed.length;
}

// Add button event
addTaskBtn.addEventListener("click", addTask);

// Allow Enter key to add task
taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
