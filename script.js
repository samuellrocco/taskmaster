const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('.filter-btn');

let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
let currentFilter = 'all';

function updateApp() {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    renderTasks();
}

// Adicionar tarefa ao apertar ENTER
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = '';
    updateApp();
});

// Mudar status (marcar caixinha e riscar)
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) return { ...task, completed: !task.completed };
        return task;
    });
    updateApp();
}

// FUNÇÃO PARA EXCLUIR A TAREFA
function deleteTask(id) {
    // Mantém na lista apenas as tarefas que têm o ID diferente do que foi clicado
    tasks = tasks.filter(task => task.id !== id);
    updateApp();
}

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        renderTasks();
    });
});

// Renderizar tarefas na tela
function renderTasks() {
    taskList.innerHTML = '';

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'pending') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'done' : ''}`;

        // Lado esquerdo: Caixinha + Texto
        const divLeft = document.createElement('div');
        divLeft.className = 'task-left';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTask(task.id));

        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        divLeft.appendChild(checkbox);
        divLeft.appendChild(span);

        // Lado direito: Botão de Excluir da tarefa
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'X'; // Um "X" simples para excluir
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        li.appendChild(divLeft);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

renderTasks();
