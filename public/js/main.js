console.log(123);
const formElement = document.getElementById("form");
const inputElement = document.getElementById("newTask");
const tasksList = document.getElementById("tasks-list");
const showTasks = async () => {
    const response = await fetch("/tasks", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
    });
    const tasksJSON = await response.json();
    tasksList === null || tasksList === void 0 ? void 0 : tasksList.replaceChildren();
    tasksJSON.forEach((task) => {
        const li = document.createElement("div");
        li.className = "flex justify-between";
        const div = document.createElement("div");
        div.textContent = task.task;
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";
        deleteBtn.addEventListener("click", async () => {
            await deleteTask(task.id);
            await showTasks();
        });
        li.append(div, deleteBtn);
        tasksList === null || tasksList === void 0 ? void 0 : tasksList.appendChild(li);
    });
};
const deleteTask = async (id) => {
    try {
        const response = await fetch(`/delete-task/${id}`, {
            method: "DELETE",
        });
        if (!response.ok) {
            throw new Error("Failed to delete task");
        }
    }
    catch (error) {
        console.error("Error deleting task" + error);
    }
};
formElement === null || formElement === void 0 ? void 0 : formElement.addEventListener("submit", async (e) => {
    e.preventDefault();
    const inputValue = inputElement.value;
    if (inputValue.trim() !== "") {
        try {
            const response = await fetch("/add-task", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ task: inputValue, done: false }),
            });
            if (response.ok)
                await showTasks();
        }
        catch (error) {
            console.log("Error" + error);
        }
    }
    inputElement.value = "";
});
showTasks();
export {};
