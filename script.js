function generateRoutine() {
    const level = document.getElementById("level").value;
    const goal = document.getElementById("goal").value;
    const time = Number(document.getElementById("time").value);

    const exercises = {
        general: ["Walking in place", "Chair Squats", "Wall Push-ups"],
        strength: ["Chair Squats", "Wall Push-ups", "Glute Bridges"],
        flexibility: ["Shoulder Rolls", "Gentle Stretching", "Easy Mobility"]
    };

    const rounds = {
        beginner: 1,
        intermediate: 2,
        advanced: 3
    };

    const routine = exercises[goal].map(
        exercise => `<li>${exercise}</li>`
    ).join("");

    document.getElementById("result").innerHTML = `
        <hr>
        <h2>Your Personalized Routine</h2>
        <p><strong>Fitness Level:</strong> ${level}</p>
        <p><strong>Goal:</strong> ${goal}</p>
        <p><strong>Available Time:</strong> ${time} minutes</p>
        <p><strong>Suggested Rounds:</strong> ${rounds[level]}</p>
        <ul>${routine}</ul>
        <p>Choose a comfortable pace, take breaks when needed and stop if you feel pain.</p>
    `;

    let randomIndex = Math.floor(Math.random() * quotes.length);
    document.querySelector(".motivation span").innerText = quotes[randomIndex];
}

const quotes = [
    "Every effort counts!",
    "Small steps lead to big progress!",
    "Stay active, stay positive!",
    "Believe in yourself!",
    "Progress takes patience!",
    "Keep moving, keep growing!"
];