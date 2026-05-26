let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

displayTasks();

function addTask(){

  let input = document.getElementById("taskInput");

  let taskText = input.value.trim();

  if(taskText === ""){
    alert("Please enter a task");
    return;
  }

  tasks.push({
    text: taskText,
    completed:false
  });

  input.value = "";

  saveTasks();

  displayTasks();
}

function displayTasks(){

  let taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {

    if(currentFilter === "active"){
      return !task.completed;
    }

    if(currentFilter === "completed"){
      return task.completed;
    }

    return true;
  });

  filteredTasks.forEach((task,index)=>{

    let li = document.createElement("li");

    li.innerHTML = `

      <span
      class="task-text ${task.completed ? 'completed' : ''}"
      onclick="toggleTask(${index})">

      ${task.text}

      </span>

      <div class="actions">

        <button
        class="edit-btn"
        onclick="editTask(${index})">

        Edit

        </button>

        <button
        class="delete-btn"
        onclick="deleteTask(${index})">

        Delete

        </button>

      </div>
    `;

    taskList.appendChild(li);

  });

  updateTaskCount();
}

function toggleTask(index){

  tasks[index].completed = !tasks[index].completed;

  saveTasks();

  displayTasks();
}

function deleteTask(index){

  tasks.splice(index,1);

  saveTasks();

  displayTasks();
}

function editTask(index){

  let newTask = prompt("Edit Task", tasks[index].text);

  if(newTask !== null && newTask.trim() !== ""){

    tasks[index].text = newTask;

    saveTasks();

    displayTasks();
  }
}

function saveTasks(){

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function filterTasks(filter){

  currentFilter = filter;

  displayTasks();
}

function updateTaskCount(){

  let count = tasks.length;

  document.getElementById("taskCount").innerText =
  count + " Tasks";
}

let darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", ()=>{

  document.body.classList.toggle("dark");
});