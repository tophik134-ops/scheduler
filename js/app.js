const hero = new Character();
const tasks = new TaskManager(hero);

document.getElementById("addTask").onclick = () => {
    const title = taskTitle.value.trim();
    if (!title) return alert("Введите название задачи");
    tasks.addTask(title, taskDesc.value, +taskDiff.value);
    taskTitle.value = "";
    taskDesc.value = "";
};