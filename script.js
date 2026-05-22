window.onload = function () {
    renderTasks();
};

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let text = taskInput.value.trim();

    if (!text) {
        alert("Please enter a task");
        return;
    }

    let tasks = getTasks();

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    saveTasks(tasks);
    taskInput.value = "";

    renderTasks();
}

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let tasks = getTasks();

    tasks.forEach(task => {
        let li = document.createElement("li");

        li.textContent = task.text;

        if (task.done) {
            li.style.textDecoration = "line-through";
            li.style.opacity = "0.6";
        }

        // 👉 TOGGLE ONLY THIS TASK
        li.onclick = function () {
            toggleTask(task.id);
        };

        let delBtn = document.createElement("button");
        delBtn.innerHTML = "❌";

        delBtn.onclick = function (e) {
            e.stopPropagation();
            deleteTask(task.id);
        };

        li.appendChild(delBtn);
        list.appendChild(li);
    });

    updateCounter();
}

function toggleTask(id) {
    let tasks = getTasks();

    tasks = tasks.map(task => {
        if (task.id === id) {
            task.done = !task.done;
        }
        return task;
    });

    saveTasks(tasks);
    renderTasks();
}

function deleteTask(id) {
    let tasks = getTasks();

    tasks = tasks.filter(task => task.id !== id);

    saveTasks(tasks);
    renderTasks();
}

function updateCounter() {
    let tasks = getTasks();

    let total = tasks.length;
    let done = tasks.filter(t => t.done).length;

    document.getElementById("counter").innerText =
        `Total: ${total} | Completed: ${done}`;
}

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}