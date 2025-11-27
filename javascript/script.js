const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMsg = document.getElementById("emptyMsg");
const taskCount = document.getElementById("taskCount");
const clearBtn = document.getElementById("clearBtn");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filterBtn");

// 🩷 نحمل المهام القديمة (لو فيه)
const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
let tasks = savedTasks;

//  إضافة مهمة جديدة
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text !== "") {
    tasks.push({ text, completed: false });
    taskInput.value = "";
    renderTasks();
  }
});

//  لما اضغط Enter
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addBtn.click();
});

// عرض المهام
function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  if (filteredTasks.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const span = document.createElement("span");
    span.textContent = task.text;

    const doneBtn = document.createElement("button");
    doneBtn.textContent = task.completed ? "Undo" : "Done";

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";

    doneBtn.addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      renderTasks(filter);
    });

    delBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks(filter);
    });

    li.append(span, doneBtn, delBtn);
    taskList.appendChild(li);
  });

  taskCount.textContent = tasks.length;

  // نحفظ التغييرات في localStorage
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

//مسح كل المهام
clearBtn.addEventListener("click", () => {
  tasks = [];
  localStorage.removeItem("tasks"); // 🩷 نحذفها من التخزين
  renderTasks();
});

// البحث
searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();
  const filtered = tasks.filter((t) => t.text.toLowerCase().includes(searchText));
  displaySearch(filtered);
});

function displaySearch(filteredTasks) {
  taskList.innerHTML = "";
  if (filteredTasks.length === 0) {
    emptyMsg.textContent = "No matching tasks 😅";
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
    filteredTasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = task.completed ? "completed" : "";
      li.textContent = task.text;
      taskList.appendChild(li);
    });
  }
}

// ✅ الفلاتر
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderTasks(btn.dataset.filter);
  });
});

// ✅ أول تحميل
renderTasks();