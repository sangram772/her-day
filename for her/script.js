// Glow flicker
const glow = document.getElementById('glowBackground');
setInterval(() => {
    glow.style.opacity = (Math.random() * 0.3 + 0.1).toFixed(2);
}, 300);

// Floating text effect
const welcomeText = "Welcome, Niru! 🌷";
const floatingTextContainer = document.getElementById('floatingText');

for (let char of welcomeText) {
    const span = document.createElement('span');
    span.textContent = char;
    span.classList.add('floating-letter');
    span.style.top = Math.random() * window.innerHeight + 'px';
    span.style.left = Math.random() * window.innerWidth + 'px';
    floatingTextContainer.appendChild(span);

    // Animate letters to center
    setTimeout(() => {
        span.style.transition = 'all 2s ease';
        span.style.top = '40%';
        span.style.left = (40 + welcomeText.indexOf(char) * 2) + '%';
    }, 100);
}

// Welcome button click
document.getElementById('welcomeBtn').addEventListener('click', () => {
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('mainContent').classList.remove('hidden');
    launchBalloonsAndRibbons();
});

// Launch balloons and ribbons
function launchBalloonsAndRibbons() {
    const container = document.getElementById('balloonsContainer');
    const total = 20; // number of balloons/ribbons

    for (let i = 0; i < total; i++) {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        balloon.style.left = Math.random() * window.innerWidth + 'px';
        balloon.style.backgroundColor = randomColor();
        balloon.style.animationDelay = (Math.random() * 3) + 's';

        const ribbon = document.createElement('div');
        ribbon.classList.add('ribbon');
        ribbon.style.left = (parseInt(balloon.style.left) + 20) + 'px';
        ribbon.style.animationDelay = balloon.style.animationDelay;

        container.appendChild(balloon);
        container.appendChild(ribbon);

        setTimeout(() => {
            balloon.remove();
            ribbon.remove();
        }, 6000);
    }

    // Show love note and surprise button
    setTimeout(() => {
        document.getElementById('loveNote').classList.remove('hidden');
        document.getElementById('surpriseBtn').classList.remove('hidden');
    }, 2000);
}

// Surprise button click
document.getElementById('surpriseBtn').addEventListener('click', () => {
    const cakeDiv = document.getElementById('cakeContainer');
    cakeDiv.innerHTML = '<img src="https://media.giphy.com/media/3o7TKtnuHOHHUjR38Y/giphy.gif" alt="Birthday Cake">';
    cakeDiv.classList.remove('hidden');

    document.getElementById('thankYou').classList.remove('hidden');
});

// Random balloon colors
function randomColor() {
    const colors = ['#ff4d6d', '#ff69b4', '#ff1493', '#ff85a2', '#ff3366'];
    return colors[Math.floor(Math.random() * colors.length)];
}
// Surprise button click
document.getElementById('surpriseBtn').addEventListener('click', () => {
    const cakeDiv = document.getElementById('cakeContainer');
    cakeDiv.innerHTML = '<img src="https://media.giphy.com/media/3o7TKtnuHOHHUjR38Y/giphy.gif" alt="Birthday Cake">';
    cakeDiv.classList.remove('hidden');

    document.getElementById('thankYou').classList.remove('hidden');
});
