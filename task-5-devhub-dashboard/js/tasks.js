// Get saved tasks
let tasks = JSON.parse(localStorage.getItem("devhub_tasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("devhub_tasks", JSON.stringify(tasks));
}

// Render Task Manager
export function renderTasks() {

    const pageContent = document.getElementById("page-content");

    pageContent.innerHTML = `

        <div class="task-section">

            <h2>My Task Manager</h2>

            <form id="task-form">

                <input
                    type="text"
                    id="task-input"
                    placeholder="Enter a new task..."
                    required
                >

                <button type="submit" id="add-btn">
                    Add Task
                </button>

            </form>

            <ul id="task-list"></ul>

            <p id="task-empty">No tasks yet. Add your first task!</p>

        </div>

    `;

    displayTasks();

    // Add new task
    document.getElementById("task-form").addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const input = document.getElementById("task-input");
            const taskText = input.value.trim();

            if (taskText === "") return;

            tasks.push({
                id: Date.now(),
                text: taskText,
                completed: false
            });

            saveTasks();
            displayTasks();

            input.value = "";
        }
    );
}

// Display tasks
function displayTasks() {

    const taskList = document.getElementById("task-list");
    const emptyMessage = document.getElementById("task-empty");

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
        }

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            editTask(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        li.style.display = "flex";
        li.style.gap = "12px";
        li.style.padding = "15px";
        li.style.borderBottom = "1px solid var(--border)";
        li.style.alignItems = "center";

        taskList.appendChild(li);

    });

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";
}

// Complete task
function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;

    });

    saveTasks();
    displayTasks();
}

// Edit task
function editTask(id) {

    const task = tasks.find(task => task.id === id);

    const updatedText = prompt("Edit your task:", task.text);

    if (updatedText === null || updatedText.trim() === "") {
        return;
    }

    task.text = updatedText.trim();

    saveTasks();
    displayTasks();
}

// Delete task
function deleteTask(id) {

    if (confirm("Are you sure you want to delete this task?")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        displayTasks();

    }
}