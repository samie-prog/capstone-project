// ===== 1. DARK MODE =====
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  // toggle = add the class "dark" if missing, remove it if present
  document.body.classList.toggle("dark");
});


// ===== 2. TO-DO LIST =====
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

// Each task looks like: { text: "Study", done: false }
let tasks = [];

// Load saved tasks when the page opens
const saved = localStorage.getItem("tasks");
if (saved) {
  tasks = JSON.parse(saved);
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Draw the whole list on the page
function showTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    const li = document.createElement("li");
    if (task.done) {
      li.classList.add("done");
    }

    const span = document.createElement("span");
    span.textContent = task.text;
    // Clicking the text marks the task done / not done
    span.addEventListener("click", function () {
      tasks[index].done = !tasks[index].done;
      saveTasks();
      showTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      saveTasks();
      showTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  const left = tasks.filter(function (t) {
    return !t.done;
  }).length;
  taskCount.textContent = left + " task(s) left";
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") {
    return;
  }
  tasks.push({ text: text, done: false });
  taskInput.value = "";
  saveTasks();
  showTasks();
}

addBtn.addEventListener("click", addTask);

// Pressing Enter in the box also adds the task
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

showTasks();


// ===== 3. CONTACT FORM VALIDATION =====
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMsg.textContent = "Please fill in all the fields.";
    formMsg.className = "error";
  } else if (!email.includes("@") || !email.includes(".")) {
    formMsg.textContent = "Please enter a valid email address.";
    formMsg.className = "error";
  } else {
    formMsg.textContent = "Thanks, " + name + "! Your message was sent.";
    formMsg.className = "success";
    form.reset();
  }
});
