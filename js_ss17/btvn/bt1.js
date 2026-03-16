const todos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: true },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa", done: false },
];
localStorage.setItem("todoList", JSON.stringify(todos));
const renderTodoList = () => {
    let todoList = document.querySelector("#todoList");
    let dataRenderList = JSON.parse(localStorage.getItem("todoList")) || [];
    let render = dataRenderList.map((p) => {
        return `
        <div class="todo-item">
            <span class="icon">🌸</span>
            <span class="task-text">${p.task}</span>
            <span class="status">Chưa làm</span>
        </div>`;
    });
    todoList.innerHTML = render.join("") ;
}
renderTodoList() ;