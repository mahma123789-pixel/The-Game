const cards = document.querySelectorAll(".mystery-card");
const message = document.getElementById("message");

cards.forEach(card => {

    card.addEventListener("click", () => {

        if(card.dataset.correct === "true"){

            message.innerHTML = `
                ☾<br><br>
                The first seal is broken.
            `;

            message.classList.add("show");

            setTimeout(() => {
                window.location.href = "puzzle.html";
            }, 2500);

        }else{

            message.innerHTML = `
                ✖<br><br>
                Wrong choice...
            `;

            message.classList.add("show");

            setTimeout(() => {
                message.classList.remove("show");
            }, 1500);

        }

    });

});

function checkAnswer() {

    const answer = document
        .getElementById("answer")
        .value
        .trim()
        .toLowerCase();

    const message = document.getElementById("message");

    if (answer === "piano") {

        message.innerHTML = `
            ☾<br><br>
            The second seal is broken.
        `;

        message.style.color = "#FFD700";

        setTimeout(() => {

            window.location.href = "openbox.html";

        }, 2500);

    } else {

        message.innerHTML = "The seal remains closed.";

        message.style.color = "#ff5c5c";

    }

}
document.getElementById("answer").addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        checkAnswer();

    }

});

