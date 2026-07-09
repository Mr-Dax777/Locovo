function initNavbar() {

    const isLoggedIn = false;

    const userArea = document.getElementById("userArea");

    if (!userArea) return;

    if (isLoggedIn) {

        userArea.innerHTML = `
            <button class="profile-btn">
                <i data-lucide="user"></i>
            </button>
        `;

    } else {

        userArea.innerHTML = `
            <button class="login-btn">
                Login / Sign Up
            </button>
        `;

    }

    const trainBtn = document.getElementById("trainBtn");

    if (trainBtn) {

        trainBtn.addEventListener("click", () => {

            alert("🚆 Train Booking Coming Soon!");

        });

    }
    
    lucide.createIcons();

}