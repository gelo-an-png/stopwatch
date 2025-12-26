let stopwatchInterval = null;
let stopwatchStartTime = 0;
let stopwatchElapsedTime = 0;
let stopwatchIsRunning = false;
let stopwatchLaps = [];
let stopwatchLastLapTime = 0;

const stopwatchDisplay = document.getElementById('stopwatch-display');
const stopwatchStartBtn = document.getElementById('stopwatch-start');
const stopwatchStopBtn = document.getElementById('stopwatch-stop');
const stopwatchLapBtn = document.getElementById('stopwatch-lap');
const stopwatchResetBtn = document.getElementById('stopwatch-reset');
const stopwatchLapsList = document.getElementById('stopwatch-laps-list');

// Converts milliseconds to formatted time string in HH:MM:SS:MS format
function formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);
    
    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');
    const formattedMs = String(ms).padStart(2, '0');
    
    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}:${formattedMs}`;
}

// Updates the stopwatch display with current elapsed time
function updateDisplay() {
    const currentTime = Date.now();
    const elapsed = stopwatchElapsedTime + (currentTime - stopwatchStartTime);
    stopwatchDisplay.textContent = formatTime(elapsed);
}

// Starts the stopwatch timer and begins counting elapsed time
function startStopwatch() {
    if (stopwatchIsRunning) {
        return;
    }
    
    stopwatchStartBtn.classList.add('loading');
    stopwatchStartBtn.disabled = true;
    
    setTimeout(function() {
        stopwatchIsRunning = true;
        stopwatchStartTime = Date.now();
        
        stopwatchInterval = setInterval(updateDisplay, 10);
        
        stopwatchStartBtn.classList.remove('loading');
        stopwatchStartBtn.disabled = true;
        stopwatchStopBtn.disabled = false;
        stopwatchLapBtn.disabled = false;
    }, 300);
}

// Stops the stopwatch timer and preserves the elapsed time
function stopStopwatch() {
    if (!stopwatchIsRunning) {
        return;
    }
    
    stopwatchStopBtn.classList.add('loading');
    stopwatchStopBtn.disabled = true;
    
    setTimeout(function() {
        clearInterval(stopwatchInterval);
        stopwatchElapsedTime += Date.now() - stopwatchStartTime;
        stopwatchIsRunning = false;
        
        stopwatchStopBtn.classList.remove('loading');
        stopwatchStartBtn.disabled = false;
        stopwatchStopBtn.disabled = true;
        stopwatchLapBtn.disabled = true;
    }, 300);
}

// Records a lap time while the stopwatch continues running
function recordLap() {
    if (!stopwatchIsRunning) {
        return;
    }
    
    stopwatchLapBtn.classList.add('loading');
    stopwatchLapBtn.disabled = true;
    
    setTimeout(function() {
        const currentTime = Date.now();
        const totalElapsed = stopwatchElapsedTime + (currentTime - stopwatchStartTime);
        const lapTime = totalElapsed - stopwatchLastLapTime;
        
        stopwatchLaps.push({
            lapNumber: stopwatchLaps.length + 1,
            lapTime: lapTime,
            totalTime: totalElapsed
        });
        
        stopwatchLastLapTime = totalElapsed;
        displayLaps();
        
        stopwatchLapBtn.classList.remove('loading');
        stopwatchLapBtn.disabled = false;
    }, 300);
}

// Displays all recorded laps in the lap list
function displayLaps() {
    stopwatchLapsList.innerHTML = '';
    
    if (stopwatchLaps.length === 0) {
        return;
    }
    
    for (let i = stopwatchLaps.length - 1; i >= 0; i--) {
        const lap = stopwatchLaps[i];
        const lapItem = document.createElement('div');
        lapItem.className = 'stopwatch-lap-item';
        
        const lapNumber = document.createElement('span');
        lapNumber.className = 'stopwatch-lap-number';
        lapNumber.textContent = 'Lap ' + lap.lapNumber;
        
        const lapTime = document.createElement('span');
        lapTime.className = 'stopwatch-lap-time';
        lapTime.textContent = formatTime(lap.lapTime);
        
        lapItem.appendChild(lapNumber);
        lapItem.appendChild(lapTime);
        stopwatchLapsList.appendChild(lapItem);
    }
}

// Resets the stopwatch to zero and clears all timer values
function resetStopwatch() {
    stopwatchResetBtn.classList.add('loading');
    stopwatchResetBtn.disabled = true;
    
    setTimeout(function() {
        clearInterval(stopwatchInterval);
        stopwatchIsRunning = false;
        stopwatchElapsedTime = 0;
        stopwatchStartTime = 0;
        stopwatchLastLapTime = 0;
        stopwatchLaps = [];
        stopwatchDisplay.textContent = '00:00:00:00';
        displayLaps();
        
        stopwatchResetBtn.classList.remove('loading');
        stopwatchResetBtn.disabled = false;
        stopwatchStartBtn.disabled = false;
        stopwatchStopBtn.disabled = true;
        stopwatchLapBtn.disabled = true;
    }, 300);
}

stopwatchStartBtn.addEventListener('click', startStopwatch);
stopwatchStopBtn.addEventListener('click', stopStopwatch);
stopwatchLapBtn.addEventListener('click', recordLap);
stopwatchResetBtn.addEventListener('click', resetStopwatch);

