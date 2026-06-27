let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function display() {
  let output = "";
  tasks.forEach((task, index) => {
    output += `
<div class="task">

<div class="${task.done ? "completed" : ""}">
<h3>${task.idea}</h3>
<p>${task.platform}</p>
<p>${task.type}</p>
<p>${task.date}</p>
</div>

<div>
<button onclick="completeTask(${index})">✔️</button>
<button onclick="deleteTask(${index})">🗑️</button>
</div>

</div>
`;
  });

  document.getElementById("taskList").innerHTML = output;
}

function addTask() {
  let idea = document.getElementById("idea").value;

  if (idea == "") {
    alert("Enter idea");
    return;
  }

  tasks.push({
    idea: idea,
    platform: document.getElementById("platform").value,
    type: document.getElementById("type").value,
    date: document.getElementById("date").value,
    done: false,
  });

  save();
  display();

  document.getElementById("idea").value = "";
}

function deleteTask(index) {
  tasks.splice(index, 1);
  save();
  display();
}

function completeTask(index) {
  tasks[index].done = !tasks[index].done;
  save();
  display();
}

function searchTask() {
  let search = document.getElementById("search").value.toLowerCase();

  let cards = document.querySelectorAll(".task");

  tasks.forEach((task, index) => {
    cards[index].style.display = task.idea.toLowerCase().includes(search)
      ? "flex"
      : "none";
  });
}

display();
