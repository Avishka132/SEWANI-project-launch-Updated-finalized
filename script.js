
const comingSoonScreen = document.getElementById('comingSoonScreen');
const comingSoonButton = document.getElementById('comingSoonButton');
const hiddenLaunchButton = document.getElementById('hiddenLaunchButton');
const launchScreen = document.getElementById('launchScreen');

const launchButton = document.getElementById('launchButton');
const welcomeContent = document.getElementById('welcomeContent');
const grandReveal = document.getElementById('grandReveal');
const countdownNumber = document.getElementById('revealCountdownNumber');
const countdownStatus = document.getElementById('revealCountdownStatus');
const progressBar = document.getElementById('revealProgressBar');
const launchShade = document.getElementById('launchShade');

let launchStarted = false;

const countdownDuration = 10;
const destinationUrl = 'https://sewani.lk/';

// Open Launch SEWANI.lk page
function openLaunchScreen() {
    if (!comingSoonScreen || !launchScreen) return;

    comingSoonScreen.hidden = true;
    launchScreen.hidden = false;
}

// Click anywhere on Coming Soon page
comingSoonScreen?.addEventListener('click', () => {
    openLaunchScreen();
});

// Hidden admin launch access
hiddenLaunchButton?.addEventListener('click', openLaunchScreen);

// Launch SEWANI.lk button - Mouse click
launchButton?.addEventListener('click', () => {
    if (launchStarted) return;

    launchStarted = true;
    launchButton.disabled = true;

    launchShade?.classList.add('flash');

    window.setTimeout(() => {
        welcomeContent.hidden = true;
        grandReveal.hidden = false;

        startCountdown();
    }, 300);
});

// Countdown function
function startCountdown() {
    let remaining = countdownDuration;

    countdownNumber.style.display = 'block';
    countdownNumber.textContent = remaining;

    progressBar.parentElement.style.display = 'block';
    progressBar.style.width = '0%';

    const timer = window.setInterval(() => {
        remaining--;

        if (remaining > 0) {
            countdownNumber.textContent = remaining;

            progressBar.style.width =
                `${((countdownDuration - remaining) / countdownDuration) * 100}%`;

        } else {
            window.clearInterval(timer);

            // Hide countdown number
            countdownNumber.style.display = 'none';

            // Complete progress bar
            progressBar.style.width = '100%';

            // Update welcome message
            countdownStatus.textContent = 'WELCOME TO SEWANI.LK';

            const countdownOrbit = document.querySelector('.countdown-orbit');

            // Blink circle for 3 seconds
            countdownOrbit?.classList.add('circle-blink');

            window.setTimeout(() => {

                // Fade out the entire launch screen
                launchScreen.classList.add('final-fade-out');

                // Wait until fade animation finishes
                window.setTimeout(() => {

                    // Hide the complete launch screen
                    launchScreen.hidden = true;

                    // Redirect to SEWANI website
                    window.location.replace(destinationUrl);

                }, 1200);

            }, 3000);
        }

    }, 1000);
}

// Keyboard shortcuts
document.addEventListener('keydown', (event) => {

    // Enter: Coming Soon -> Launch SEWANI.lk
    if (
        event.key === 'Enter' &&
        comingSoonScreen &&
        !comingSoonScreen.hidden
    ) {
        event.preventDefault();
        openLaunchScreen();
        return;
    }

    // Space: Activate Launch SEWANI.lk button
    if (
        event.code === 'Space' &&
        launchScreen &&
        !launchScreen.hidden &&
        welcomeContent &&
        !welcomeContent.hidden &&
        launchButton &&
        !launchStarted
    ) {
        event.preventDefault();
        launchButton.click();
        return;
    }

    // Hidden admin access: Ctrl + Shift + L or F9
    if (
        (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'l') ||
        event.key === 'F9'
    ) {
        event.preventDefault();
        hiddenLaunchButton?.click();
    }
});
