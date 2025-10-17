console.log(123);

const formElement = document.getElementById("form");
const inputElement: HTMLFormElement = document.getElementById(
  "newTask"
) as HTMLFormElement;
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

  tasksList?.replaceChildren();

  tasksJSON.forEach((task: any) => {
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
    tasksList?.appendChild(li);
  });
};

const deleteTask = async (id: number) => {
  try {
    const response = await fetch(`/delete-task/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete task");
    }
  } catch (error) {
    console.error("Error deleting task" + error);
  }
};

formElement?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const inputValue: string = inputElement.value;

  if (inputValue.trim() !== "") {
    try {
      const response = await fetch("/add-task", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ task: inputValue, done: false }),
      });
      if (response.ok) await showTasks();
    } catch (error) {
      console.log("Error" + error);
    }
  }

  inputElement.value = "";
});

showTasks();
