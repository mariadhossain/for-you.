// DOM Elements
const noBtn = document.getElementById('no-btn');
const bgMusic = document.getElementById('bg-music');

// Variables to store choices
let chosenFood = "";
let chosenActivity = "";

// --- 1. RUNAWAY NO BUTTON LOGIC ---
function teleportButton(e) {
    if(e) e.preventDefault(); // Prevents touch scrolling issues on mobile
    
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // Screen boundaries setup
    const maxX = window.innerWidth - btnWidth - 40;
    const maxY = window.innerHeight - btnHeight - 40;

    // Random position generation
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// Event listeners for runaway button
noBtn.addEventListener('mouseover', teleportButton);
noBtn.addEventListener('touchstart', teleportButton);


// --- 2. STEP 2: FOOD SELECTION MENU ---
function goToFoodMenu() {
    // Play background music (A Thousand Years)
    bgMusic.play().catch(error => console.log("Audio autoplay protected."));

    // Confetti explosion effect
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });

    const card = document.getElementById('main-card');
    card.innerHTML = `
        <div id="step-2">
            <div class="gif-container">
                <img src="https://media1.giphy.com/media/iIfD71D1S93Kv6BrJV/giphy.gif" alt="Food Cat">
            </div>
            <h1>Yayyy! ❤️ Ebar bolo ki khaite chao?</h1>
            <div class="menu-layout">
                <button class="primary-btn" onclick="saveFood('Ice Cream 🍦')">Ice Cream 🍦</button>
                <button class="primary-btn" onclick="saveFood('White Pasta 🍝')">White Pasta 🍝</button>
            </div>
        </div>
    `;
}


// --- 3. STEP 3: ACTIVITY SELECTION MENU ---
function saveFood(foodChoice) {
    chosenFood = foodChoice;

    const card = document.getElementById('main-card');
    card.innerHTML = `
        <div id="step-3">
            <div class="gif-container">
                <img src="https://media0.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif" alt="Cute Walk">
            </div>
            <h1>Amar sathe kivhabe ghurba?✨</h1>
            <div class="menu-layout">
                <button class="primary-btn" onclick="saveActivity('Rickshaw Ride 🛺')">Rickshaw Ride 🛺</button>
                <button class="primary-btn" onclick="saveActivity('Long Walk 🚶‍♂️')">Long Walk 🚶‍♂️</button>
            </div>
        </div>
    `;
}


// --- 4. STEP 4: FINAL CELEBRATION SCREEN ---
function saveActivity(activityChoice) {
    chosenActivity = activityChoice;

    // Final continuous confetti effect
    let duration = 3 * 1000;
    let end = Date.now() + duration;

    (function frame() {
        confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 } });
        confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 } });
        if (Date.now() < end) { requestAnimationFrame(frame); }
    }());

    // Render the final confirmation screen
    const card = document.getElementById('main-card');
    card.innerHTML = `
        <div id="step-4">
            <div class="gif-container">
                <img src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-hugs.gif" alt="Love Hug">
            </div>
            <h1>Everything Done! 💖</h1>
            <p>Amader prothom date perfect hote choleche.😉</p>
            
            <div class="summary-box">
                <div class="summary-item">🍔 <b>Food:</b> ${chosenFood}</div>
                <div class="summary-item">🗺️ <b>Activity:</b> ${chosenActivity}</div>
                <div class="summary-item">🎵 <b>Music:</b> A Thousand Years 🤍</div>
            </div>
            <p style="margin-top: 20px; font-size: 14px; color: #ff758f; font-weight: bold;">Can't wait to see you! 🥰</p>
        </div>
    `;
}