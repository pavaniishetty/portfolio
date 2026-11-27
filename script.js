document.addEventListener("DOMContentLoaded", () => {
    const welcomeMessage = document.getElementById("welcome-message");
    const changeMessageButton = document.getElementById("change-message");

    if (!welcomeMessage || !changeMessageButton) {
        return;
    }

    const initialGreeting = welcomeMessage.textContent.trim();
    const greetings = [
        initialGreeting,
        "Welcome to my portfolio! 👋",
        "Thanks for visiting my portfolio! 😊"
    ];

    let currentGreetingIndex = 0;

    changeMessageButton.addEventListener("click", () => {
        currentGreetingIndex = (currentGreetingIndex + 1) % greetings.length;
        welcomeMessage.textContent = greetings[currentGreetingIndex];
    });
});
