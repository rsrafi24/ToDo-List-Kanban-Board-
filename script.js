let taskData = {};

// element selection part

const toDo = document.getElementById("to-do");
const inProgress = document.getElementById("progress");
const done = document.getElementById("done");

const query = document.querySelector(".query");
const queryBox = document.querySelector(".queryBox");

const Addbtn = document.getElementById("addBtn");
const submitBtn = document.getElementById("submitBtn");

let TaskTitle = document.getElementById("title");
let TaskDescription = document.getElementById("description");

const tasks = document.querySelectorAll(".task");
let dragElement = null;

function createTaskElement(title, desc, board) {
    let taskElement = document.createElement("div");
    taskElement.classList.add("task");
    taskElement.setAttribute("draggable", "true");

    taskElement.innerHTML = `
        <h2>${title}</h2>
        <p>${desc}</p>
        <button class="deleteBtn">Delete</button>
    `;

    taskElement.addEventListener("dragstart", (e) => {
        dragElement = taskElement;
    });

    const deleteBtn = taskElement.querySelector(".deleteBtn");
    deleteBtn.addEventListener("click", (e)=> {
        taskElement.remove();
        taskCount();
    })
    
    board.appendChild(taskElement);
    taskCount();
    query.classList.remove("active");
}

if(localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"));

    console.log(data);

    for(const col in data) {
        const column = document.querySelector(`#${col}`);

        data[col].forEach(task => {
            createTaskElement(task.title, task.desc, column)
        })
    }
}

Addbtn.addEventListener("click", function() {
    query.classList.toggle("active");
})

query.addEventListener("click", function() {
    query.classList.remove("active");
})

queryBox.addEventListener("click", (e) => {
    e.stopPropagation();
})


tasks.forEach(task => {
    task.addEventListener("dragstart", (e) => {
        dragElement = task;
    })
})

// dragover animation code....

function addDragOver(column) {
    column.addEventListener("dragenter", function(e) {
        e.preventDefault();
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave", function(e) {
        e.preventDefault();
        column.classList.remove("hover-over");
    })

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })

    column.addEventListener("drop", (e) => {
        e.preventDefault();
        column.appendChild(dragElement);
        column.classList.remove("hover-over");
        taskCount();
    })
}

function taskCount() {
    [toDo, inProgress, done].forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".count");

        taskData[col.id] = Array.from(tasks).map(t => {
            return {
                title: t.querySelector("h2").textContent,
                desc: t.querySelector("p").textContent
            }
        })
        localStorage.setItem("tasks", JSON.stringify(taskData));
        count.textContent = tasks.length;     
    })
}

addDragOver(toDo);
addDragOver(inProgress);
addDragOver(done);

submitBtn.addEventListener("click", (e) => {
    createTaskElement(TaskTitle.value, TaskDescription.value, toDo);
})