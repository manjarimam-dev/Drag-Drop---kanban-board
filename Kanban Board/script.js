let tasksData = {}


const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
const colums = [todo, progress, done];
let DragElement = null;

function addTask(title, desc, column) {
    const div = document.createElement("div");

    div.classList.add("task");
    div.setAttribute("draggable", "true");

    div.innerHTML = `
    <h2>${title}</h2>
    <p>${desc}</p>
     <button>Delete</button>
    `
    column.appendChild(div);

    div.addEventListener("drag", (e) => {
        DragElement = div;
    })


    const deletebutton = div.querySelector("button");
    deletebutton.addEventListener("click", () => {
        div.remove();
        updatetaskcount();
    })
    return div;


}
function updatetaskcount() {
    colums.forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");

        tasksData[col.id] = Array.from(tasks).map(t => {
            return {
                title: t.querySelector("h2").innerHTML,
                desc: t.querySelector("p").innerHTML
            }
        })
        localStorage.setItem("tasks", JSON.stringify(tasksData));
        // console.log(tasksData);


        count.innerHTML = tasks.length;
    });
}

if (localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"));
    for (const col in data) {
        const colums = document.querySelector(`#${col}`);
        data[col].forEach(task => {
            addTask(task.title, task.desc, colums);
        });
    }
    updatetaskcount();
}


const tasks = document.querySelectorAll('.task');

tasks.forEach(task => {
    task.addEventListener("dragstart", (e) => {
        DragElement = task;
        // console.log('dragging',e);

    })
})

function addDragEventsOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    })
    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })
    column.addEventListener("drop", (e) => {
        e.preventDefault();




        column.appendChild(DragElement);
        column.classList.remove("hover-over");


        updatetaskcount();

    })
}


addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);



// modal related logic
const togglemodalbutton = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const modalbg = document.querySelector(".modal .bg")
const addTaskbtn = document.querySelector("#add-new-task");


togglemodalbutton.addEventListener("click", () => {
    modal.classList.toggle("active");
})

modalbg.addEventListener("click", () => {
    modal.classList.remove("active");
})


addTaskbtn.addEventListener("click", () => {
    const Tasktitle = document.querySelector("#task-title-input").value;
    const Taskdesc = document.querySelector("#task-desc-input").value;
    addTask(Tasktitle, Taskdesc, todo);
    updatetaskcount();
    modal.classList.remove("active");

    

    document.querySelector("#task-title-input").value = "";
    document.querySelector("#task-desc-input").value = "";
const inputField = document.getElementById("#task-title-input");

    inputField.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            // Prevent default form submission if inside a form
            event.preventDefault();

            // Execute your custom function here
            console.log("Enter key was pressed!");
        }
    });
    
})