const draggables = document.querySelectorAll('.draggable');
const lists = document.querySelectorAll('.list');
const todoList = document.getElementById("todo-list");
const inProgressList = document.getElementById("in-progress-list");
const completeList = document.getElementById("done-list");
const addTaskWindow = document.getElementById("add-task-window");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

window.onload = renderList;

function toggleAddTaskWindow() {
    addTaskWindow.classList.toggle('active');
}

function addTask(name, description) {
    tasks.push({
        id: Date.now(),
        name: name,
        description: description,
        status: "todo"
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderList();
    toggleAddTaskWindow();
}


function renderList() {
    todoList.replaceChildren();
    inProgressList.replaceChildren();
    completeList.replaceChildren();

    const createTaskElement = (task) => {
        let li = document.createElement("li");

        li.classList.add("draggable");
        li.draggable = true;
        li.dataset.id = task.id

        li.innerHTML = `<p>${task.name}</p>`

        li.addEventListener('dragstart', () => {
            li.classList.add('dragging');
        });

        li.addEventListener('dragend', () => {
            li.classList.remove('dragging');
        });

        return li;
    }



    if (tasks) {
        tasks.forEach(task => {
            const taskElement = createTaskElement(task);

            if (task.status === "todo") {
                todoList.appendChild(taskElement);
            } else if (task.status === "in-progress") {
                inProgressList.appendChild(taskElement)
            } else {
                completeList.appendChild(taskElement)
            }
        })
    }
}


lists.forEach(list => {
    list.addEventListener('dragover', (e) => {
        e.preventDefault();

        const draggable = document.querySelector('.dragging');

        list.appendChild(draggable);
    });

    list.addEventListener('drop', (e) => {
        e.preventDefault();

        const draggedItem = document.querySelector('.dragging');

        const taskId = Number(draggedItem.dataset.id);

        let newStatus;
        if (list.id === "todo-list") newStatus = "todo";
        else if (list.id === "in-progress-list") newStatus = "in-progress";
        else if (list.id === "done-list") newStatus = "done";

        const taskIndex = tasks.findIndex(task => task.id === taskId);

        if (taskIndex > -1) {
            tasks[taskIndex].status = newStatus;

            localStorage.setItem('tasks', JSON.stringify(tasks));
        }
    })
});