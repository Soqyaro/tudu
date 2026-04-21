const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function saveTasks() {
    const tasks = [];
    const listItems = document.querySelectorAll('li');
    
    listItems.forEach(function(li) {
        tasks.push({
            text: li.firstChild.textContent,
            isImportant: li.classList.contains('important')
        });
    });
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}

function createTaskElement(text, isImportant) {
    const li = document.createElement('li');
    li.textContent = text;

    if (isImportant) {
        li.classList.add('important');
    }

    const delBtn = document.createElement('button');
    delBtn.textContent = '×';
    delBtn.className = 'delete-btn';
    
    delBtn.onclick = function() {
        li.remove();
        saveTasks();
    };

    li.onclick = function(event) {
        if (event.target !== delBtn) {
            li.classList.toggle('important');
            saveTasks();
        }
    };

    li.appendChild(delBtn);
    taskList.appendChild(li);
}

addBtn.onclick = function() {
    const text = taskInput.value.trim();
    if (text !== "") {
        createTaskElement(text, false);
        saveTasks();
        taskInput.value = "";
    }
};

function loadTasks() {
    const saved = localStorage.getItem('myTasks');
    if (saved) {
        const tasks = JSON.parse(saved);
        tasks.forEach(function(task) {
            createTaskElement(task.text, task.isImportant);
        });
    }
}

loadTasks();
