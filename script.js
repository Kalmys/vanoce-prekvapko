
// NAJDEME JEDNOTLIVÉ ČÁSTI WEBU

const hero = document.getElementById("hero");
const letter = document.getElementById("letter");
const voucher = document.getElementById("voucher");

const openGift = document.getElementById("openGift");
const showVoucher = document.getElementById("showVoucher");
const restart = document.getElementById("restart");

const envelopeScreen = document.getElementById("envelopeScreen");
const openEnvelope = document.getElementById("openEnvelope");


// OTEVŘENÍ ÚVODNÍ OBÁLKY – BEZ HESLA

if (openEnvelope && envelopeScreen && hero) {
    openEnvelope.addEventListener("click", function () {

        openEnvelope.classList.add("opened");
        openEnvelope.disabled = true;

        setTimeout(function () {
            envelopeScreen.style.transition = "opacity 0.8s ease";
            envelopeScreen.style.opacity = "0";

            setTimeout(function () {
                envelopeScreen.classList.add("hidden");
                envelopeScreen.style.opacity = "";

                hero.classList.remove("hidden");
                hero.style.animation = "elegantAppear 1.5s ease both";

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }, 800);

        }, 500);
    });
}


// OTEVŘENÍ DÁRKU – ZOBRAZENÍ DOPISU

if (openGift && hero && letter) {
    openGift.addEventListener("click", function () {
        hero.classList.add("hidden");
        letter.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// ZOBRAZENÍ POUKAZU

if (showVoucher && letter && voucher) {
    showVoucher.addEventListener("click", function () {
        letter.classList.add("hidden");
        voucher.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        createConfetti();
    });
}


// NÁVRAT NA ZAČÁTEK

if (restart && voucher && hero) {
    restart.addEventListener("click", function () {
        voucher.classList.add("hidden");
        hero.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// VYTVOŘENÍ SNĚHOVÝCH VLOČEK

const snow = document.getElementById("snow");

if (snow) {
    for (let i = 0; i < 45; i++) {
        const flake = document.createElement("span");

        flake.className = "flake";
        flake.textContent = "❄";
        flake.style.left = Math.random() * 100 + "%";
        flake.style.fontSize = (Math.random() * 10 + 8) + "px";
        flake.style.animationDuration = (Math.random() * 10 + 8) + "s";
        flake.style.animationDelay = (Math.random() * 10) + "s";

        snow.appendChild(flake);
    }
}


// JEMNÉ KONFETY

function createConfetti() {
    const symbols = ["✦", "✧", "♥", "✨"];

    for (let i = 0; i < 45; i++) {
        const item = document.createElement("span");

        item.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        item.style.position = "fixed";
        item.style.left = Math.random() * 100 + "vw";
        item.style.top = "-20px";
        item.style.color = "#d8bd83";
        item.style.textShadow = "0 0 12px #e8c879";
        item.style.fontSize = (Math.random() * 12 + 12) + "px";
        item.style.pointerEvents = "none";
        item.style.zIndex = "10";
        item.style.transition = "transform 3s ease-in, opacity 3s ease";

        document.body.appendChild(item);

        requestAnimationFrame(function () {
            item.style.transform =
                `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 720}deg)`;

            item.style.opacity = "0";
        });

        setTimeout(function () {
            item.remove();
        }, 3200);
    }
}
