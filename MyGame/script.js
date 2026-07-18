const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
canvas.width = 800; canvas.height = 600;

const beepSound = new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg');
const bgMusic = new Audio('music.mp3');
bgMusic.loop = true;

let score = 0, timeLeft = 20, gameActive = false, currentLevel = 1, isPaused = false;
let player = { x: 350, y: 520, w: 100, h: 20, color: 'cyan' };
let enemies = [], bonus = { x: -100, y: -100, active: false };

function startGame(lvl) {
    currentLevel = lvl; score = 0; timeLeft = 20;
    document.getElementById('menu').style.display = 'none';
    bgMusic.play();
    player.color = (lvl === 1) ? 'cyan' : (lvl === 2) ? 'lime' : 'orange';
    gameActive = true; isPaused = false;
    gameLoop();
}

function togglePause() {
    isPaused = !isPaused;
    if (isPaused) {
        bgMusic.pause(); 
    } else {
        bgMusic.play();  
        gameLoop();
    }
}

function gameLoop() {
    if (!gameActive || isPaused) return;
    
    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(0, 0, 800, 600);
    
    // Player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.w, player.h);
    
    // Enemies
    if (Math.random() < 0.03) enemies.push({ x: Math.random() * 760, y: -50, color: '#FF5733' });
    
    for (let i = 0; i < enemies.length; i++) {
        let e = enemies[i];
        ctx.fillStyle = e.color;
        ctx.fillRect(e.x, e.y, 40, 40);
        e.y += (3 + (currentLevel * 2));
        
        if (e.y + 40 >= player.y && e.x + 40 >= player.x && e.x <= player.x + 100) {
            score += 10; beepSound.play();
            // Red Flash Effect
            ctx.fillStyle = "rgba(255, 0, 0, 0.5)";
            ctx.fillRect(0, 0, 800, 600);
            enemies.splice(i, 1);
        } else if (e.y > 600) enemies.splice(i, 1);
    }

    // Bonus Item
    if (Math.random() < 0.005) bonus = { x: Math.random() * 750, y: 0, active: true };
    if (bonus.active) {
        ctx.fillStyle = "gold";
        ctx.fillRect(bonus.x, bonus.y, 30, 30);
        bonus.y += 5;
        if (bonus.y + 30 >= player.y && bonus.x + 30 >= player.x && bonus.x <= player.x + 100) {
            score += 50; bonus.active = false; 
        }
    }

    ctx.fillStyle = "yellow";
    ctx.font = "bold 30px Arial";
    ctx.fillText("SCORE: " + score + " | TIME: " + timeLeft + "s", 20, 50);
    requestAnimationFrame(gameLoop);
}

setInterval(() => {
    if (gameActive && !isPaused && timeLeft > 0) timeLeft--;
    if (timeLeft === 0 && gameActive) {
        gameActive = false;
        document.getElementById('menu').style.display = 'block';
    }
}, 1000);

window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && player.x > 0) player.x -= 50;
    if (e.key === "ArrowRight" && player.x < 700) player.x += 50;
});