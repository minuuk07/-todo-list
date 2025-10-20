// Function to add a task
function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText !== "") {
        const taskList = document.getElementById('taskList');
        
        // Create a new list item (task)
        const li = document.createElement('li');
        
        // Add the task text
        const span = document.createElement('span');
        span.textContent = taskText;
        li.appendChild(span);

        // Add a delete button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => li.remove();
        li.appendChild(deleteButton);

        // Append the new task to the task list
        taskList.appendChild(li);

        // Clear the input field
        taskInput.value = '';
    } else {
        alert("Please enter a task!");
    }
}
