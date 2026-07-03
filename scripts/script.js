// Find the dark mode button so we can edit it
const darkModeButton = document.getElementById('darkModeButton');
// Declare document body
const body = document.body;

// Hook up a listener that watches for when the button is clicked.
darkModeButton.addEventListener('click', () => {
    // Toggle the dark mode class so CSS changes the website
    body.classList.toggle('dark-mode');

    /* If the body has the class "dark-mode", it will change the text to Light Mode,
    otherwise it will change to Dark Mode because we're in dark mode. */
    if (body.classList.contains('dark-mode')) {
        darkModeButton.textContent = 'Light Mode';
    } else {
        darkModeButton.textContent = 'Dark Mode';
    }
});