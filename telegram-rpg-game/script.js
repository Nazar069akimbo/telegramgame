// Состояние игрока
let player = {
    health: 100,
    attack: 10,
    level: 1,
    exp: 0,
    maxHealth: 100
};

// Монстры
const monsters = [
    { 
        name: "Скелет", 
        health: 30, 
        attack: 5, 
        exp: 20, 
        img: "monster_1.png" 
    },
    { 
        name: "Гоблин", 
        health: 25, 
        attack: 7, 
        exp: 25, 
        img: "monster_2.png"
    },
    { 
        name: "Тролль", 
        health: 50, 
        attack: 12, 
        exp: 40, 
        img: "monster_3.png"
    },
    { 
        name: "Демон", 
        health: 70, 
        attack: 15, 
        exp: 60, 
        img: "monster_4.png"
    }
];

let currentMonster = null;

// Логирование действий
function log(text) {
    const logEl = document.getElementById("game-log");
    const entry = document.createElement("div");
    entry.textContent = text;
    logEl.appendChild(entry);
    logEl.scrollTop = logEl.scrollHeight; // Автопрокрутка к последнему сообщению
}

// Обновление отображения статистики игрока
function updateStats() {
    document.getElementById("health").textContent = player.health;
    document.getElementById("attack").textContent = player.attack;
    document.getElementById("level").textContent = player.level;
    document.getElementById("exp").textContent = ${player.exp}/100;
}

// Встреча с монстром
function encounterMonster() {
    currentMonster = monsters[Math.floor(Math.random() * monsters.length)];
    document.getElementById("monster-view").innerHTML = 
        <h3>Встречен: ${currentMonster.name}</h3>
        <img src="assets/images/${currentMonster.img}" alt="${currentMonster.name}" style="max-width: 150px;">
        <p>Здоровье: ${currentMonster.health}</p>
    ;
    document.getElementById("attack-btn").disabled = false;
    log(Вы встретили ${currentMonster.name}!);
}

// Движение вперёд по лабиринту
function moveForward() {
    const eventRoll = Math.random();
    if (eventRoll < 0.7) {
        encounterMonster();
    } else {
        log("Вы прошли по коридору без происшествий.");
    }
}

// Атака на монстра
function attack() {
    if (!currentMonster) return;

    // Игрок атакует
    const playerDamage = Math.floor(Math.random() * player.attack) + 1;
    currentMonster.health -= playerDamage;
    log(Вы нанесли ${playerDamage} урона.);

    // Проверка гибели монстра
    if (currentMonster.health <= 0) {
        log(Вы победили ${currentMonster.name}!);
        player.exp += currentMonster.exp;
        checkLevelUp();
        currentMonster = null;
        document.getElementById("monster-view").innerHTML = "";
        document.getElementById("attack-btn").disabled = true;
        return;
    }

    // Монстр атакует в ответ
    const monsterDamage = Math.floor(Math.random() * currentMonster.attack) + 1;
    player.health -= monsterDamage;
    log(${currentMonster.name} нанес вам ${monsterDamage} урона.);

    // Проверка гибели игрока
    if (player.health <= 0) {
        gameOver();
        return;
    }

    updateStats();
}

// Лечение игрока
function heal() {
    const healAmount = Math.floor(player.maxHealth * 0.3);
    player.health = Math.min(player.health + healAmount, player.maxHealth);
    log(Вы восстановили ${healAmount} здоровья.);
    updateStats();
}

// Проверка повышения уровня
function checkLevelUp() {
    if (player.exp >= 100) {
        player.level++;
        player.exp -= 100;
        player.attack += 3;
        player.maxHealth += 15;
        player.health = player.maxHealth;
        log(🎉 Вы повысили уровень! Теперь вы ${player.level}-го уровня.);
        updateStats();
    }
}

// Игра окончена
function gameOver() {
    log("💀 Вы погибли! Игра окончена.");
    document.getElementById("actions").innerHTML = 
        <button onclick="resetGame()">Начать заново</button>;
    document.getElementById("attack-btn").disabled = true;
}
// Сброс игры (начало новой игры)
function resetGame() {
    player = {
        health: 100,
        attack: 10,
        level: 1,
        exp: 0,
        maxHealth: 100
    };
    currentMonster = null;
    
    document.getElementById("game-log").innerHTML = "";
    document.getElementById("monster-view").innerHTML = "";
    document.getElementById("actions").innerHTML = 
        <button onclick="moveForward()">Вперёд</button>
        <button onclick="attack()" disabled id="attack-btn">Атаковать</button>
        <button onclick="heal()">Лечиться</button>
    ;
    
    log("Новая игра начата!");
    updateStats();
}

// Инициализация при загрузке
window.onload = function() {
    log("Добро пожаловать в Лабиринт Тьмы!");
    log("Используйте кнопки ниже, чтобы исследовать лабиринт.");
    updateStats();
};