const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, i) => {
        const li = document.createElement('li');
        li.className = 'task-item';

        const details = document.createElement('div');
        details.className = 'task-details';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => {
            tasks[i].completed = !tasks[i].completed;
            saveTasks();
            renderTasks();
        });

        const text = document.createElement('span');
        text.className = 'task-text';
        if (task.completed) text.classList.add('completed');
        text.textContent = task.text;

        details.appendChild(checkbox);
        details.appendChild(text);

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => {
            const newText = prompt('Edit task:', task.text);
            if (newText && newText.trim() !== '') {
                tasks[i].text = newText.trim();
                saveTasks();
                renderTasks();
            }
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => {
            tasks.splice(i, 1);
            saveTasks();
            renderTasks();
        });

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(details);
        li.appendChild(actions);

        taskList.appendChild(li);
    });
}

taskForm.addEventListener('submit', e => {
    e.preventDefault();
    const value = taskInput.value.trim();
    if (value === '') return;
    tasks.push({ text: value, completed: false });
    saveTasks();
    renderTasks();
    taskInput.value = '';
});

renderTasks();
