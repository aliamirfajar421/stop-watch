function toggleTheme() {
    document.body.classList.toggle('dark');
    document.body.classList.toggle('light');
}


function updateClock() {
    const now = new Date();
    let h = String(now.getHours()).padStart(2, '0');
    let m = String(now.getMinutes()).padStart(2, '0');
    let s = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('clock').textContent = `${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);
updateClock();


let startTime = 0;
let elapsedTime = 0;
let timerInterval;

function formatTime(ms) {
    let minutes = Math.floor(ms / 60000);
    let seconds = Math.floor((ms % 60000) / 1000);
    let milliseconds = ms % 1000;

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(milliseconds).padStart(3, '0')}`;
}

function startStopwatch() {
    if (timerInterval) return;
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        document.getElementById('stopwatch').textContent = formatTime(elapsedTime);
    }, 10);
}

function stopStopwatch() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetStopwatch() {
    clearInterval(timerInterval);
    timerInterval = null;
    elapsedTime = 0;
    document.getElementById('stopwatch').textContent = "00:00:000";
    document.getElementById('laps').innerHTML = '';
}

function lapTime() {
    if (!elapsedTime) return;
    const li = document.createElement('li');
    li.textContent = formatTime(elapsedTime);
    document.getElementById('laps').appendChild(li);
}