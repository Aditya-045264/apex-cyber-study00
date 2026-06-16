document.addEventListener('DOMContentLoaded', () => {

    // --- HELPER: UPDATE COUNTERS ---
    function updateCounters() {
        const taskCount = document.getElementById('taskCount');
        const queryCount = document.getElementById('queryCount');
        const taskList = document.getElementById('taskList');
        const queriesDisplayList = document.getElementById('queriesDisplayList');

        if (taskCount && taskList) taskCount.textContent = taskList.children.length;
        if (queryCount && queriesDisplayList) queryCount.textContent = queriesDisplayList.children.length;
    }

    // --- 1. CLOCK & DATE ---
    function updateClockAndDate() {
        const now = new Date();
        const clockDisplay = document.getElementById('clockDisplay');
        const dateDisplay = document.getElementById('dateDisplay');
        if (clockDisplay) clockDisplay.textContent = now.toLocaleTimeString();
        if (dateDisplay) {
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            dateDisplay.textContent = now.toLocaleDateString(undefined, options);
        }
    }
    setInterval(updateClockAndDate, 1000);

    // --- 2. TIMER ---
    const timerDisplay = document.getElementById('timerDisplay');
    const timerBtn = document.getElementById('timerBtn');
    let timerInterval = null, minutes = 25, seconds = 0;

    if (timerBtn) {
        timerBtn.addEventListener('click', () => {
            if (timerInterval) {
                clearInterval(timerInterval);
                timerInterval = null;
                timerBtn.textContent = "Start";
            } else {
                timerBtn.textContent = "Stop";
                timerInterval = setInterval(() => {
                    if (seconds === 0) {
                        if (minutes === 0) {
                            clearInterval(timerInterval);
                            alert("Time is up!");
                            return;
                        }
                        minutes--; seconds = 59;
                    } else { seconds--; }
                    if(timerDisplay) timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
                }, 1000);
            }
        });
    }

    // --- 3. TASKS ---
    const addBtn = document.getElementById('addBtn');
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    if (addBtn) {
        addBtn.addEventListener('click', () => {
            if (taskInput.value.trim() === '') return;
            const li = document.createElement('li');
            li.textContent = taskInput.value;
            taskList.appendChild(li);
            taskInput.value = '';
            updateCounters();
        });
    }

   // --- AI BOT ENGINE (Works with your existing IDs) ---
const submitQueryBtn = document.getElementById('submitQueryBtn');
const queryText = document.getElementById('queryText');
const queriesDisplayList = document.getElementById('queriesDisplayList');

submitQueryBtn.addEventListener('click', async () => {
    const question = queryText.value.trim();
    if (!question) return;

    // Show loading
    const aiBox = document.createElement('div');
    aiBox.innerHTML = `<strong>👤 You:</strong> ${question} <br> <strong>🤖 AI:</strong> Thinking...`;
    queriesDisplayList.prepend(aiBox);

    try {
        // 1. Try DuckDuckGo
        const res1 = await fetch(`https://api.duckduckgo.com/?q=${encodeURIComponent(question)}&format=json`);
        const d1 = await res1.json();
        
        if (d1.AbstractText && d1.AbstractText.length > 10) {
            aiBox.innerHTML = `<strong>👤 You:</strong> ${question} <br> <strong>🤖 AI:</strong> ${d1.AbstractText}`;
        } else {
            // 2. Try Wikipedia
            const res2 = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(question)}&format=json&origin=*`);
            const d2 = await res2.json();
            if (d2.query.search.length > 0) {
                aiBox.innerHTML = `<strong>👤 You:</strong> ${question} <br> <strong>🤖 AI:</strong> ${d2.query.search[0].snippet.replace(/<\/?[^>]+(>|$)/g, "")}...`;
            } else {
                // 3. Last Resort: Puter AI
                const aiRes = await puter.ai.chat(question);
                aiBox.innerHTML = `<strong>👤 You:</strong> ${question} <br> <strong>🤖 AI:</strong> ${aiRes}`;
            }
        }
    } catch (e) {
        aiBox.innerHTML = `<strong>AI:</strong> Error. Try searching on WolframAlpha instead.`;
    }
    queryText.value = '';
});
});