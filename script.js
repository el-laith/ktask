document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");

  function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText !== "") {
      const taskDiv = document.createElement("div");
      taskDiv.className = "task-list-item";

      const textSpan = document.createElement("span");
      textSpan.textContent = taskText;

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "delete-btn";
      deleteBtn.textContent = "x";

      deleteBtn.onclick = function () {
        taskDiv.remove();
      };

      taskDiv.appendChild(textSpan);
      taskDiv.appendChild(deleteBtn);

      taskList.appendChild(taskDiv);

      taskInput.value = "";
    }
  }

  addTaskBtn.addEventListener("click", addTask);

  taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addTask();
    }
  });

  const existingDeleteBtns = document.querySelectorAll(".delete-btn");
  existingDeleteBtns.forEach((btn) => {
    btn.onclick = function () {
      this.parentElement.remove();
    };
  });
});
