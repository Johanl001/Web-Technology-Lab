document.addEventListener('DOMContentLoaded', () => {
    // Get references to HTML elements
    const newTaskInput = document.getElementById('newTaskInput');
    const addTaskButton = document.getElementById('addTaskButton');
    const taskList = document.getElementById('taskList');
    const triggerAlertButton = document.getElementById('triggerAlertButton'); // Reference to the new button

    // Load tasks from Local Storage, or start with an empty array
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Function to save current tasks to Local Storage
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Function to display all tasks in the list
    function renderTasks() {
        taskList.innerHTML = ''; // Clear existing tasks in the display

        tasks.forEach(task => {
            const li = document.createElement('li'); // Create a new list item

            // Add 'completed' class if the task is marked as such
            if (task.completed) {
                li.classList.add('completed');
            }

            // Create span for task text, make it clickable to toggle completion
            const taskTextSpan = document.createElement('span');
            taskTextSpan.classList.add('task-text');
            taskTextSpan.textContent = task.text;
            taskTextSpan.addEventListener('click', () => toggleTaskComplete(task.id));

            // Create div for action buttons (complete and delete)
            const taskActionsDiv = document.createElement('div');
            taskActionsDiv.classList.add('task-actions');

            // Complete button
            const completeButton = document.createElement('button');
            completeButton.classList.add('complete-btn');
            completeButton.innerHTML = '<i class="fas fa-check"></i>';
            completeButton.title = 'Mark Complete';
            completeButton.addEventListener('click', () => toggleTaskComplete(task.id));

            // Delete button
            const deleteButton = document.createElement('button');
            deleteButton.classList.add('delete-btn');
            deleteButton.innerHTML = '<i class="fas fa-trash"></i>';
            deleteButton.title = 'Delete Task';
            deleteButton.addEventListener('click', () => deleteTask(task.id));

            // Append buttons to actions div
            taskActionsDiv.appendChild(completeButton);
            taskActionsDiv.appendChild(deleteButton);

            // Append text and actions to the list item
            li.appendChild(taskTextSpan);
            li.appendChild(taskActionsDiv);

            // Append the list item to the main task list
            taskList.appendChild(li);
        });
    }

    // Function to add a new task
    function addTask() {
        const taskText = newTaskInput.value.trim(); // Get text and remove whitespace
        if (taskText !== '') { // Only add if text is not empty
            const newTask = {
                id: Date.now(), // Unique ID (timestamp)
                text: taskText,
                completed: false
            };
            tasks.push(newTask); // Add new task to the array
            saveTasks();        // Save updated tasks to Local Storage
            renderTasks();      // Re-display tasks
            newTaskInput.value = ''; // Clear input field
            alert('Task "' + taskText + '" added successfully!'); // Pop-up alert
        }
    }

    // Function to toggle a task's completion status
    function toggleTaskComplete(id) {
        tasks = tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task // Toggle 'completed'
        );
        saveTasks();   // Save updated tasks
        renderTasks(); // Re-display tasks
    }

    // Function to delete a task
    function deleteTask(id) {
        // Find the task's text before deleting for the alert message
        const taskToDelete = tasks.find(task => task.id === id);
        tasks = tasks.filter(task => task.id !== id); // Remove task from array
        saveTasks();   // Save updated tasks
        renderTasks(); // Re-display tasks
        if (taskToDelete) { // Ensure task was found before alerting
            alert('Task "' + taskToDelete.text + '" deleted successfully!'); // Pop-up alert
        }
    }

    // --- NEW ASYNC FUNCTION INTEGRATION ---
    async function showAlertWithOne() {
        console.log("Starting async operation from button click...");

        const result = await new Promise(resolve => {
            setTimeout(() => {
                resolve(1); // Resolve the promise with the number 1
            }, 500); // Simulate 500 milliseconds delay
        });

        alert(result);
        console.log("Alert displayed with output:", result);
    }
    // --- END NEW ASYNC FUNCTION INTEGRATION ---


    // Event Listeners for adding tasks
    addTaskButton.addEventListener('click', addTask);
    newTaskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Event listener for the new button
    triggerAlertButton.addEventListener('click', showAlertWithOne);


    // Initial render when the page loads
    renderTasks();
});