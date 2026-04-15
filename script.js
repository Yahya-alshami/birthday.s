// نافذة التاريخ مع ألعاب نارية
window.addEventListener('load', function() {
    const popup = document.getElementById('birthdayPopup');

    // إنشاء canvas للألعاب النارية
    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    popup.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    // إنشاء النجوم / الألعاب النارية
    const fireworks = [];
    for (let i = 0; i < 100; i++) {
        fireworks.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 3 + 1,
            color: `hsl(${Math.random()*360}, 100%, 50%)`,
            dy: Math.random() * 3 + 2
        });
    }

    function animate() {
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.fillRect(0,0,canvas.width,canvas.height);
        fireworks.forEach(f => {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.radius, 0, Math.PI*2);
            ctx.fillStyle = f.color;
            ctx.fill();
            f.y -= f.dy;
            if (f.y < 0) f.y = canvas.height;
        });
        requestAnimationFrame(animate);
    }

    animate();

    // بعد 3 ثانية نخفي نافذة التاريخ
    setTimeout(() => {
        popup.style.display = 'none';
    }, 1500);
});

// عبارات متغيرة في آخر الصفحة
const messages = [
    "أتمنى لك عاماً مليئاً بالنجاح 🌟",
    "كل عام وأنتِ بخير 💖",
    "سعادة وفرح لا ينتهيان لكِ 🎉",
];

const msgDiv = document.getElementById('messages');
let index = 0;

function showNextMessage() {
    msgDiv.textContent = messages[index];
    index = (index + 1) % messages.length;
}

// تغيير الرسالة كل 2.5 ثانية
setInterval(showNextMessage, 2500);
showNextMessage();