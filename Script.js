const question = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

let step = 1;

function moveButton(btn) {
    const x = Math.random() * 220;
    const y = Math.random() * 120;

    btn.style.left = x + "px";
    btn.style.top = y + "px";
}

yesBtn.addEventListener("click", () => {

    if (step === 1) {
        moveButton(yesBtn);
    }

    else if (step === 2) {
        moveButton(yesBtn);
    }

    else if (step === 3) {
        moveButton(yesBtn);
    }

});

noBtn.addEventListener("click", () => {

    if (step === 1) {
        step = 2;

        question.innerHTML = "To call q ni a rai? ❤️";

        yesBtn.innerHTML = "Ghar ja k karta hu";
        noBtn.innerHTML = "Abhi kar lete janab";

    }

    else if (step === 2) {
        step = 3;

        question.innerHTML = "To karo phr jaldi ❤️";

        yesBtn.innerHTML = "2 min ruk jao";
        noBtn.innerHTML = "Chalo uthao phr phone";

    }

    else if (step === 3) {

        document.querySelector(".container").innerHTML = `
            <h1 class="final">
            ❤️ Ok Baby ❤️<br><br>
            Love You 🥹<br><br>
            I'm Waiting... 💕
            </h1>
        `;

    }

});