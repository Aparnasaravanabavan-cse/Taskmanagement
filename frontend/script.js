// Select elements
const taskList = document.getElementById('taskList');
const addTaskButton = document.getElementById('addTaskButton');
const taskModal = document.getElementById('taskModal');
const closeModal = document.getElementById('closeModal');
const taskForm = document.getElementById('taskForm');
const taskSearch = document.getElementById('taskSearch');
const priorityFilter = document.getElementById('priorityFilter');

// Task array
let tasks = [];

// Show modal for adding a task
addTaskButton.addEventListener('click', () => {
    taskModal.style.display = 'flex';
});

// Close the modal
closeModal.addEventListener('click', () => {
    taskModal.style.display = 'none';
});

// Add task to the list
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const taskTitle = document.getElementById('taskTitle').value;
    const taskDescription = document.getElementById('taskDescription').value;
    const taskDueDate = document.getElementById('taskDueDate').value;
    const taskPriority = document.getElementById('taskPriority').value;
    // Select elements for the back button
const backButton = document.getElementById('backButton');

// Add event listener for back button
backButton.addEventListener('click', () => {
    taskModal.style.display = 'none';
});

// Show modal for adding a task
addTaskButton.addEventListener('click', () => {
    taskModal.style.display = 'flex';
});


    const newTask = {
        id: tasks.length + 1,
        title: taskTitle,
        description: taskDescription,
        dueDate: taskDueDate,
        priority: taskPriority,
        completed: false
    };

    tasks.push(newTask);
    renderTasks();
    taskModal.style.display = 'none';
    taskForm.reset();
});

// Render tasks to the screen
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const taskItem = document.createElement('li');
        taskItem.className = task.completed ? 'completed' : '';
        taskItem.innerHTML = `
            <div>
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <small>Due: ${task.dueDate}</small><br>
                <small>Priority: ${task.priority}</small>
            </div>
            <div>
                <button onclick="toggleTaskCompletion(${task.id})">Complete</button>
            </div>
        `;
        taskList.appendChild(taskItem);
    });
}

// Toggle task completion
function toggleTaskCompletion(taskId) {
    const task = tasks.find(t => t.id === taskId);
    task.completed = !task.completed;
    renderTasks();
}

// Filter tasks by search and priority
taskSearch.addEventListener('input', filterTasks);
priorityFilter.addEventListener('change', filterTasks);

function filterTasks() {
    const searchTerm = taskSearch.value.toLowerCase();
    const selectedPriority = priorityFilter.value;

    const filteredTasks = tasks.filter(task => {
        return (
            task.title.toLowerCase().includes(searchTerm) &&
            (selectedPriority === '' || task.priority === selectedPriority)
        );
    });

    renderFilteredTasks(filteredTasks);
}

// Render filtered tasks
function renderFilteredTasks(filteredTasks) {
    taskList.innerHTML = '';
    filteredTasks.forEach(task => {
        const taskItem = document.createElement('li');
        taskItem.className = task.completed ? 'completed' : '';
        taskItem.innerHTML = `
            <div>
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <small>Due: ${task.dueDate}</small><br>
                <small>Priority: ${task.priority}</small>
            </div>
            <div>
                <button onclick="toggleTaskCompletion(${task.id})">Complete</button>
            </div>
        `;
        taskList.appendChild(taskItem);
    });
}

renderTasks();
