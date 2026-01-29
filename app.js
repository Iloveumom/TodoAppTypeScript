// DOM ready hone ke baad code run ho
document.addEventListener("DOMContentLoaded", () => {
    const todoForm = document.getElementById("todo-form");
    const taskList = document.getElementById("taskList");
    const tasks = [];
    // ---------- Storage Helpers ----------
    function saveTasksToLocal() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
    function loadTasksFromLocal() {
        const data = localStorage.getItem("tasks");
        if (data)
            tasks.push(...JSON.parse(data));
    }
    // ---------- Render Tasks ----------
    function renderTaskList() {
        taskList.innerHTML = "";
        for (const task of tasks) {
            const li = document.createElement("li");
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.isDone;
            checkbox.addEventListener("change", () => {
                task.isDone = checkbox.checked;
                saveTasksToLocal();
                renderTaskList();
            });
            const text = document.createElement("span");
            text.textContent = `${task.title} (${task.dueDate})`;
            if (task.isDone)
                text.classList.add("completed");
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.addEventListener("click", () => {
                const index = tasks.findIndex(t => t.id === task.id);
                if (index > -1)
                    tasks.splice(index, 1);
                saveTasksToLocal();
                renderTaskList();
            });
            li.append(checkbox, text, deleteBtn);
            taskList.appendChild(li);
        }
    }
    // ---------- Handle Add Task ----------
    function handleAddTask(event) {
        event.preventDefault();
        alert();
        const titleInput = todoForm.querySelector("#taskName");
        const dateInput = todoForm.querySelector("#dueDate");
        const title = titleInput.value.trim();
        const dueDate = dateInput.value;
        if (!title)
            return;
        const newTask = {
            id: Date.now(),
            title,
            dueDate,
            isDone: false
        };
        tasks.push(newTask);
        saveTasksToLocal();
        renderTaskList();
        todoForm.reset();
    }
    // ---------- Init App ----------
    loadTasksFromLocal();
    renderTaskList();
    todoForm.addEventListener("submit", handleAddTask);
});
