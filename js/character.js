class Character {
    constructor() {
        const data = Storage.load("character", null);
        if (data) {
            Object.assign(this, data);
        } else {
            this.name = prompt("Введите имя героя") || "Герой";
            this.level = 1;
            this.xp = 0;
            this.totalXP = 0;
        }
        this.updateUI();
    }

    needXP() {
        return this.level * 100;
    }

    addXP(amount) {
        this.xp += amount;
        this.totalXP += amount;
        if (this.xp >= this.needXP()) {
            this.xp -= this.needXP();
            this.level++;
            alert("🎉 Новый уровень!");
        }
        this.save();
        this.updateUI();
    }

    save() {
        Storage.save("character", this);
    }

    updateUI() {
        document.getElementById("charName").textContent = this.name;
        document.getElementById("charLevel").textContent = this.level;
        document.getElementById("currentXP").textContent = this.xp;
        document.getElementById("needXP").textContent = this.needXP();
        document.getElementById("totalXP").textContent = this.totalXP;
        document.getElementById("xpFill").style.width =
            (this.xp / this.needXP()) * 100 + "%";
    }
}