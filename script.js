
// ===============================
// SLIDE NAVIGATION
// ===============================

let currentSlide = 1;
const totalSlides = 5;

function showSlide(number) {
    currentSlide = number;

    document.querySelectorAll(".slide").forEach(slide => {
        slide.classList.remove("active");
    });

    document.getElementById("slide" + number).classList.add("active");

    document.querySelectorAll(".dot").forEach((dot, index) => {
        dot.classList.toggle("active-dot", index === number - 1);
    });

    document.getElementById("prev-btn").disabled = number === 1;
    document.getElementById("next-btn").disabled = number === totalSlides;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function goToSlide(number) {
    if (number >= 1 && number <= totalSlides) {
        showSlide(number);
    }
}

function changeSlide(direction) {
    goToSlide(currentSlide + direction);
}

// Set correct navigation state on opening
showSlide(1);


// ===============================
// BACKGROUND MUSIC
// ===============================

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

function toggleMusic() {
    if (music.paused) {
        music.play()
            .then(() => {
                musicButton.textContent = "⏸ Pause Our Song";
            })
            .catch(() => {
                musicButton.textContent = "⚠️ Try Playing Again";
                alert("The song could not play. Please check that audio/our-song.mp3 exists.");
            });
    } else {
        music.pause();
        musicButton.textContent = "🎵 Play Our Song";
    }
}

music.addEventListener("ended", () => {
    musicButton.textContent = "🎵 Play Our Song";
});


// ===============================
// RANDOM URDU SHAYARI
// ===============================

const shayariList = [
    "تم مسکراؤ تو دن روشن ہو جاتا ہے، ❤️",
    "تمہاری خوشی ہی میری خوشی ہے۔",
    "میری دنیا کا سب سے خوبصورت حصہ تم ہو۔",
    "فاصلے دلوں کو کبھی جدا نہیں کر سکتے۔",
    "ہر دعا میں بس تمہارا نام آتا ہے۔",
    "تم ہو تو زندگی حسین لگتی ہے۔"
];

function showRandomShayari() {
    const randomIndex = Math.floor(Math.random() * shayariList.length);

    document.getElementById("shayariMessage").textContent =
        shayariList[randomIndex];
}


// ===============================
// LOVE METER
// ===============================

const loveSlider = document.getElementById("love-slider");
const loveNumber = document.getElementById("love-number");
const loveMessage = document.getElementById("love-message");

loveSlider.addEventListener("input", function() {
    const value = Number(this.value);

    loveNumber.textContent = value + "%";

    if (value < 25) {
        loveMessage.textContent = "Only this much? Give me more love! 🥺";
    } else if (value < 50) {
        loveMessage.textContent = "A little more, my love! ❤️";
    } else if (value < 75) {
        loveMessage.textContent = "That's beautiful! I love you too! 💕";
    } else if (value < 100) {
        loveMessage.textContent = "So much love! You're making me smile! 😍";
    } else {
        loveMessage.textContent = "Infinite love! My heart belongs to you! ❤️";
    }
});


// ===============================
// DREAM DATE
// ===============================

function chooseDate() {
    const selectedDate = document.getElementById("datePicker").value;
    const dateMessage = document.getElementById("date-message");

    if (!selectedDate) {
        dateMessage.textContent = "First choose our special date! 🌹";
        return;
    }

    const formattedDate = new Date(selectedDate + "T00:00:00")
        .toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    dateMessage.textContent =
        "It's a date! ❤️ " + formattedDate +
        " One day, let's make this memory together! 💕";
}


// ===============================
// SEND A HUG
// ===============================

function sendHug() {
    const hugMessage = document.getElementById("hug-message");

    hugMessage.innerHTML =
        "🤗 Sending you the warmest hug! " +
        "Imagine I'm holding you close. ❤️ " +
        "You are never far from my heart! 💋";

    createHearts();
}


// ===============================
// SEND A KISS
// ===============================

function sendKiss() {
    const kissMessage = document.getElementById("kiss-message");

    kissMessage.innerHTML =
        "Muaaaah! 😘💋 " +
        "A thousand kisses for my favourite person! ❤️";

    createHearts();
}


// ===============================
// FLOATING HEART ANIMATION
// ===============================

function createHearts() {
    const container = document.getElementById("floatingHearts");

    for (let i = 0; i < 15; i++) {
        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.textContent = ["❤️", "💕", "💗", "💖", "💘"][
            Math.floor(Math.random() * 5)
        ];

        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.animationDuration = (3 + Math.random() * 4) + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7500);
    }
}


// Create a few floating hearts automatically
setInterval(() => {
    const container = document.getElementById("floatingHearts");
    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent = "♥";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (14 + Math.random() * 16) + "px";
    heart.style.animationDuration = (6 + Math.random() * 5) + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);

}, 900);
