const initialTodos = [
  { id: 1, task: "Mua bánh chưng", done: true },
  { id: 2, task: "Dọn nhà đón Tết", done: true },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
  { id: 5, task: "Mua phong bao lì xì", done: false },
  { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];

const taskListElement = document.querySelector("#taskList");
const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");

const render = () => {
  if (Array.isArray(initialTodos)) {
    const todoMaps = initialTodos.map((t) => {
      return `<div class="task ${t.done ? "done" : ""}">
                        <span class="circle">${t.done ? "✓" : ""}</span>
                        <span class="text">🌸 ${t.task}</span>
                    </div>`;
    });
    const html = todoMaps.join("");
    taskListElement.innerHTML = html;
  }
};

taskListElement.addEventListener("click", function (e) {
  const task = e.target.closest(".task");
  if (!task) return;

  const allTasks = Array.from(document.querySelectorAll(".task"));
  const index = allTasks.indexOf(task);

  initialTodos[index].done = !initialTodos[index].done;
  localStorage.setItem("myTodos", JSON.stringify(initialTodos));
  render();
});

const addTask = () => {
  const task = taskInput.value.trim();
  if (task === "") {
    alert("Vui lòng nhập công việc mới!");
    return;
  }

  const newTask = {
    id: initialTodos.length + 1,
    task,
    done: false,
  };
  initialTodos.push(newTask);

  localStorage.setItem("myTodos", JSON.stringify(initialTodos));

  taskInput.value = "";
  taskInput.focus();
  render();
};

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

render();
