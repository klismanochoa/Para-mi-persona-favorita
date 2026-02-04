const lines = [
    "> initialize love_module.exe...",
    "> loading core_memories...",
    "> status: deeply_in_love",
    "> checking_pride_levels... [100%]",
    "> compiling_message...",
    "> Ready."
];

const terminalContent = document.getElementById('terminal-content');
const mainContent = document.getElementById('main-content');
const terminal = document.getElementById('terminal');

async function typeTerminal() {
    for (let line of lines) {
        let p = document.createElement('p');
        terminalContent.appendChild(p);
        for (let char of line) {
            p.textContent += char;
            await new Promise(r => setTimeout(r, 40));
        }
    }
    await new Promise(r => setTimeout(r, 800));
    terminal.classList.add('hidden');
    mainContent.classList.remove('hidden');
    startCounter();
    initParticles();
}

function startCounter() {
    const startDate = new Date('2025-02-26T00:00:00'); // AJUSTA TU FECHA AQUÍ
    setInterval(() => {
        const now = new Date();
        const diff = now - startDate;
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / 1000 / 60) % 60);
        const s = Math.floor((diff / 1000) % 60);
        document.getElementById('timer').innerText = `${d}d ${h}h ${m}m ${s}s`;
    }, 1000);
}

// CORAZONES POR DOQUIER
const canvas = document.getElementById('canvas-hearts');
const ctx = canvas.getContext('2d');
let particles = [];

function initParticles() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // Creamos 50 corazones para que se vea lleno
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 20 + 10,
            speedY: Math.random() * 1.5 + 0.5,
            speedX: Math.sin(Math.random()) * 1,
            opacity: Math.random() * 0.8 + 0.2
        });
    }
    animate();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        ctx.globalAlpha = p.opacity;
        ctx.font = `${p.size}px Arial`;
        ctx.fillText('❤️', p.x, p.y);

        p.y -= p.speedY;
        p.x += p.speedX;

        // Si el corazón sale de la pantalla, vuelve abajo
        if (p.y < -30) {
            p.y = canvas.height + 30;
            p.x = Math.random() * canvas.width;
        }
    });
    requestAnimationFrame(animate);
}

// Lógica de apertura/cierre
const showBtn = document.getElementById('showLetterBtn');
const closeBtn = document.getElementById('closeLetter');
const modal = document.getElementById('letter-modal');

showBtn.onclick = () => modal.classList.remove('hidden');
closeBtn.onclick = () => modal.classList.add('hidden');

typeTerminal();