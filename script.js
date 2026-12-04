function addTask() {
    const input = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    const newTask = document.createElement("li");
    newTask.textContent = taskText;

    taskList.appendChild(newTask);

    input.value = "";
}
