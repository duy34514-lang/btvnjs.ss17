// khởi tạo dữ liệu ban đầu cho danh sách công việc 
const jobs = [
    {
        id: 1,
        name: "thiết kế gia diện cho khách hàng",
        status: false
    },
    {
        id: 2,
        name: "chơi game",
        status: true
    }
] ;
const renderDta = (jobs) => {
    let taskList = document.querySelector("#taskList");
    if (Array.isArray(jobs)) {
        let jobMap = jobs.map((p) => {
            return `
        <div
          class="task-item group flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-border-dark/30 rounded-lg transition-all border-b border-slate-50 dark:border-border-dark/20 last:border-0"
        >
          <div class="flex items-center gap-4 flex-1">
            <label class="relative flex items-center cursor-pointer">
              <input
                class="peer h-6 w-6 cursor-pointer appearance-none rounded-full border border-slate-300 dark:border-slate-600 checked:bg-primary checked:border-primary transition-all"
                type="checkbox"
              />
              <span
                class="material-symbols-outlined absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-sm pointer-events-none"
                >check</span
              >
            </label>
            <span class="text-slate-700 dark:text-slate-200 font-medium"
              >${p.name}</span
            >
          </div>
          <div
            class="action-buttons flex items-center gap-1 opacity-0 transition-opacity"
          >
            <button
              class="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
            >
              <span class="material-symbols-outlined text-xl">edit</span>
            </button>
            <button
              class="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all"
            >
              <span class="material-symbols-outlined text-xl">delete</span>
            </button>
          </div>
        </div>
        `;
        });
        taskList.innerHTML = jobMap.join("");
    }
};

renderDta(jobs);