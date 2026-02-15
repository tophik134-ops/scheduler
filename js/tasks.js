class TaskManager {
    constructor(character) {
        this.character = character;
        this.tasks = Storage.load("tasks", []);
        this.render();
    }

    addTask(title, desc, xp) {
        this.tasks.push({
            id: Date.now(),
            title,
            desc,
            xp,
            done: false
        });
        this.save();
        this.render();
    }

    completeTask(id) {
        const t = this.tasks.find(t => t.id === id);
        if (t && !t.done) {
            t.done = true;
            this.character.addXP(t.xp);
        }
        this.save();
        this.render();
    }

    save() {
        Storage.save("tasks", this.tasks);
    }

    render() {
        const ul = document.getElementById("taskList");
        ul.innerHTML = "";
        let done = 0;
        this.tasks.forEach(t => {
            const li = document.createElement("li");
            li.innerHTML = `<input type="checkbox" ${t.done?"checked":""}> 
            ${t.title} (+${t.xp} XP)`;
            li.querySelector("input").onchange = () => this.completeTask(t.id);
            ul.appendChild(li);
            if (t.done) done++;
        });
        document.getElementById("doneCount").textContent = done;
    }
}