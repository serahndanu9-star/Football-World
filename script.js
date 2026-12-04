// =====================================
// FOOTBALL MANAGER WORLD
// MANCHESTER UNITED
// =====================================


// START MANAGER CAREER
function startCareer() {
    alert(
        "WELCOME TO MANCHESTER UNITED! 🔴\n\n" +
        "You are officially the new club manager.\n" +
        "Your mission: Win trophies and build a dynasty!"
    );
}


// OPEN MANAGER SECTIONS
function openSection(section) {

    const messages = {
        squad: "Squad Management is coming next! 👥",
        tactics: "Team Tactics are coming next! 📋",
        transfers: "Transfer Market is coming next! 🔄",
        league: "Premier League Table is coming next! 🏆"
    };

    alert(messages[section] || "Welcome, Manager!");
}


// NAVIGATION ACTIVE EFFECT
const navigationLinks = document.querySelectorAll(".sidebar nav a");

navigationLinks.forEach(link => {

    link.addEventListener("click", function() {

        navigationLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// MANAGER WELCOME MESSAGE
console.log("⚽ FOOTBALL MANAGER WORLD");
console.log("🔴 Manchester United loaded successfully!");
console.log("🏆 Your managerial career starts now.");