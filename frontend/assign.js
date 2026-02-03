document.addEventListener("DOMContentLoaded", function () {
    // Set today's date as the allocation date
    let today = new Date().toISOString().split('T')[0];
    document.getElementById("allocationDate").value = today;

    document.getElementById("assignTaskForm").addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent form submission

        let taskAssignTo = document.getElementById("taskAssignTo").value;
        let companyName = document.getElementById("companyName").value;
        let taskName = document.getElementById("taskName").value;
        let deadlineDate = document.getElementById("deadlineDate").value;

        if (!taskAssignTo || !companyName || !taskName || !deadlineDate) {
            alert("Please fill out all required fields.");
            return;
        }

        // Simulating success message
        alert("Task Successfully Assigned!");

        // Close Modal
        let modal = bootstrap.Modal.getInstance(document.getElementById("assignTaskModal"));
        modal.hide();

        // Reset form
        document.getElementById("assignTaskForm").reset();
        document.getElementById("allocationDate").value = today;
    });
});
document.addEventListener("DOMContentLoaded", function () {
    const taskForm = document.getElementById("assignTaskForm");
    const taskList = document.getElementById("taskList");

    // Load existing tasks from local storage
    function loadTasks() {
        taskList.innerHTML = ""; // Clear old tasks
        const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        
        tasks.forEach(task => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${task.assignedTo}</td>
                <td>${task.company}</td>
                <td>${task.taskName}</td>
                <td>${task.allocationDate}</td>
                <td>${task.deadline}</td>
            `;
            taskList.appendChild(row);
        });
    }

    // Save task on form submit
    taskForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const assignedTo = document.getElementById("taskAssignTo").value;
        const company = document.getElementById("companyName").value;
        const taskName = document.getElementById("taskName").value;
        const allocationDate = document.getElementById("allocationDate").value;
        const deadline = document.getElementById("deadlineDate").value;

        const newTask = { assignedTo, company, taskName, allocationDate, deadline };

        // Save to local storage
        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        tasks.push(newTask);
        localStorage.setItem("tasks", JSON.stringify(tasks));

        // Reload the task list
        loadTasks();

        // Clear form
        taskForm.reset();
    });

    // Load tasks on page load
    loadTasks();
});
document.addEventListener("DOMContentLoaded", function () {
    const taskForm = document.getElementById("assignTaskForm");
    const taskList = document.getElementById("taskList");
    const editIndex = document.getElementById("editIndex");

    function loadTasks() {
        taskList.innerHTML = ""; // Clear previous tasks
        const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

        tasks.forEach((task, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${task.assignedTo}</td>
                <td>${task.company}</td>
                <td>${task.taskName}</td>
                <td>${task.allocationDate}</td>
                <td>${task.deadline}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editTask(${index})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteTask(${index})">Delete</button>
                </td>
            `;
            taskList.appendChild(row);
        });
    }

    taskForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const assignedTo = document.getElementById("taskAssignTo").value;
        const company = document.getElementById("companyName").value;
        const taskName = document.getElementById("taskName").value;
        const allocationDate = document.getElementById("allocationDate").value;
        const deadline = document.getElementById("deadlineDate").value;

        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

        if (editIndex.value === "") {
            // Add new task
            tasks.push({ assignedTo, company, taskName, allocationDate, deadline });
        } else {
            // Update existing task
            tasks[editIndex.value] = { assignedTo, company, taskName, allocationDate, deadline };
            editIndex.value = ""; // Reset after editing
        }

        localStorage.setItem("tasks", JSON.stringify(tasks));
        loadTasks();
        taskForm.reset();
    });

    // Edit Task Function
    window.editTask = function (index) {
        const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        const task = tasks[index];

        document.getElementById("taskAssignTo").value = task.assignedTo;
        document.getElementById("companyName").value = task.company;
        document.getElementById("taskName").value = task.taskName;
        document.getElementById("allocationDate").value = task.allocationDate;
        document.getElementById("deadlineDate").value = task.deadline;

        editIndex.value = index; // Store index for update
    };

    // Delete Task Function
    window.deleteTask = function (index) {
        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        tasks.splice(index, 1); // Remove task at index
        localStorage.setItem("tasks", JSON.stringify(tasks));
        loadTasks();
    };

    loadTasks();
});

