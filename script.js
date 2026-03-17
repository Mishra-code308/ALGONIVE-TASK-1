let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const assignedTo = document.getElementById("assignedTo").value;
    const status = document.getElementById("status").value;
    const dueDate = document.getElementById("dueDate").value;

    if (!title || !dueDate) {
        alert("Title and Due Date are required!");
        return;
    }

    const task = {
        id: Date.now(),
        title,
        description,
        assignedTo,
        status,
        dueDate
    };

    tasks.push(task);
    saveTasks();
    displayTasks();

    alert("Task Added Successfully!");

    checkReminders();
}

function deleteTask(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        displayTasks();
    }
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);

    document.getElementById("title").value = task.title;
    document.getElementById("description").value = task.description;
    document.getElementById("assignedTo").value = task.assignedTo;
    document.getElementById("status").value = task.status;
    document.getElementById("dueDate").value = task.dueDate;

    deleteTask(id);
}

function updateStatus(id, newStatus) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, status: newStatus } : task
    );

    saveTasks();
    displayTasks();
}

function filterTasks(filter) {
    currentFilter = filter;
    displayTasks();
}

function displayTasks() {

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.status === "Completed");
    } else if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => task.status !== "Completed");
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        if (task.status === "Completed") {
            li.className = "completed";
        }

        const today = new Date().toISOString().split("T")[0];

        if (task.status !== "Completed" && task.dueDate < today) {
            li.style.borderLeft = "5px solid red";
        }

        li.innerHTML = `
            <strong>${task.title}</strong><br>
            ${task.description}<br>
            Assigned To: <b>${task.assignedTo}</b><br>
            Status: <b>${task.status}</b><br>
            Due: ${task.dueDate}<br><br>

            <button onclick="updateStatus(${task.id}, 'Pending')">Pending</button>
            <button onclick="updateStatus(${task.id}, 'In Progress')">In Progress</button>
            <button onclick="updateStatus(${task.id}, 'Completed')">Completed</button>
            <br><br>

            <button onclick="editTask(${task.id})">Edit</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;

        taskList.appendChild(li);
    });

}

function checkReminders() {

    const today = new Date().toISOString().split("T")[0];

    tasks.forEach(task => {

        if (task.status !== "Completed" && task.dueDate === today) {
            alert(`Reminder: "${task.title}" is due today!`);
        }

    });

}

displayTasks();
checkReminders();