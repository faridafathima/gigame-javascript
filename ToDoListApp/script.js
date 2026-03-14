let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks(){

  let list = document.getElementById("taskList");

  list.innerHTML = "";

  tasks.forEach((task,index)=>{

    list.innerHTML += `
      <li>
        ${task}
        <button onclick="deleteTask(${index})">Delete</button>
      </li>
    `;

  });

}

function addTask(){

  let input = document.getElementById("taskInput");

  let task = input.value;

  if(task === "") return;

  tasks.push(task);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  input.value = "";

  displayTasks();

}

function deleteTask(index){

  tasks.splice(index,1);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTasks();

}

displayTasks();