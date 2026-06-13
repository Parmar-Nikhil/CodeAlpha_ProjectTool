let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    const list = document.getElementById('taskList');
    list.innerHTML = '';

    tasks.forEach((task, index) => {
        list.innerHTML += `
        <div class="task">
            <div>
                <strong>${task.title}</strong><br>
                Status: ${task.status}
            </div>
            <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
        </div>`;
    });

    document.getElementById('total').textContent = tasks.length;
    document.getElementById('pending').textContent =
        tasks.filter(t => t.status !== 'Completed').length;
    document.getElementById('completed').textContent =
        tasks.filter(t => t.status === 'Completed').length;
}

function addTask() {
    const title = document.getElementById('taskTitle').value;
    const status = document.getElementById('taskStatus').value;

    if (!title.trim()) {
        alert('Please enter task title');
        return;
    }

    tasks.push({ title, status });
    saveTasks();
    renderTasks();

    document.getElementById('taskTitle').value = '';
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

renderTasks();
