// Example task data (replace with dynamic tasks if needed)
const tasks = [
    { id: 1, task: "Complete project report", priority: "High" },
    { id: 2, task: "Team meeting prep", priority: "Medium" },
    { id: 3, task: "Organize files", priority: "Low" }
  ];
  // Function to add a new task
  function addTask() {
    const taskName = document.getElementById("taskName").value;
    const taskPriority = document.getElementById("taskPriority").value;
  
    if (taskName.trim() === "") {
      alert("Please enter a task name.");
      return;
    }
  
    // Add the new task to the tasks array
    tasks.push({
      id: tasks.length + 1,
      task: taskName,
      priority: taskPriority
    });
  
    // Clear the input fields after adding
    document.getElementById("taskName").value = "";
    document.getElementById("taskPriority").value = "Low";
  
    loadTasks(); // Reload the task list
  }
  
  // Attach event listener to "Add Task" button
  document.getElementById("addTaskButton").addEventListener("click", addTask);
  
  
  // Function to load tasks into the table
  function loadTasks() {
    const taskTable = document.querySelector("#taskTable tbody");
    taskTable.innerHTML = ""; // Clear existing rows
  
    tasks.forEach((task, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${task.task}</td>
        <td>${task.priority}</td>
        <td>
          <button onclick="editTask(${index})">Edit</button>
          <button onclick="deleteTask(${index})">Delete</button>
        </td>
      `;
      taskTable.appendChild(row);
    });
  }
  
  // Function to edit a task
  function editTask(index) {
    const newTask = prompt("Edit task:", tasks[index].task);
    if (newTask) {
      tasks[index].task = newTask;
      loadTasks(); // Reload tasks
    }
  }
  
  // Function to delete a task
  function deleteTask(index) {
    if (confirm("Are you sure you want to delete this task?")) {
      tasks.splice(index, 1); // Remove task from array
      loadTasks(); // Reload tasks
    }
  }
  
  // Back to Dashboard Function
  function goBack() {
    window.location.href = "dashboard.html"; // Redirect to dashboard
  }
  
  // Load tasks when the page loads
  document.addEventListener("DOMContentLoaded", loadTasks);
  