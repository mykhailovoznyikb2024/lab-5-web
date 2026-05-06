
function getSysInfo() {
    const ua = navigator.userAgent;
    let os = "Невідома ОС";
    let browser = "Невідомий браузер";

    if (ua.includes("Windows")) os = "Windows";
    else if (ua.includes("Mac")) os = "MacOS";
    else if (ua.includes("Linux")) os = "Linux";
    else if (ua.includes("Android")) os = "Android";
    else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";

    if (ua.includes("Chrome")) browser = "Chrome";
    else if (ua.includes("Firefox")) browser = "Firefox";
    else if (ua.includes("Safari") && !ua.includes("Chrome")) browser = "Safari";
    else if (ua.includes("Edge")) browser = "Edge";

    return `ОС: ${os} | Браузер: ${browser}`;
}

const sysInfoString = getSysInfo();
localStorage.setItem('userSystemInfo', sysInfoString); 
document.getElementById('sys-info').textContent = localStorage.getItem('userSystemInfo'); 

fetch('https://jsonplaceholder.typicode.com/posts/6/comments')
    .then(response => response.json())
    .then(comments => {
        const container = document.getElementById('comments-list');
        comments.forEach(comment => {
            const div = document.createElement('div');
            div.className = 'comment';
            div.innerHTML = `<strong>${comment.email}</strong><p>${comment.body}</p>`;
            container.appendChild(div); 
        });
    })
    .catch(error => console.error('Помилка завантаження коментарів:', error));

setTimeout(() => {
    document.getElementById('feedback-modal').style.display = 'block';
}, 10000); 

function closeModal() {
    document.getElementById('feedback-modal').style.display = 'none';
}

const body = document.body;
const themeToggleBtn = document.getElementById('theme-toggle');

function setAutoTheme() {
    const hour = new Date().getHours();
    if (hour >= 7 && hour < 21) {
        body.classList.add('day-theme');
    } else {
        body.classList.remove('day-theme');
    }
}

setAutoTheme(); 

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('day-theme');
});