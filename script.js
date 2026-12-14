
/* =================================
   WILDCARE - SHARED JAVASCRIPT
   ================================= */

// Member B: Wildlife quiz functions

const correctAnswers = {
    q1: "b",
    q2: "c",
    q3: "a",
    q4: "a",
    q5: "c"
};

let score = 0;
let answeredQuestions = [];

function checkAnswer(question) {

    // Prevent answering the same question twice
    if (answeredQuestions.includes(question)) {
        return;
    }

    const selected = document.querySelector(
        `input[name="${question}"]:checked`
    );

    const feedback = document.getElementById(
        `feedback-${question}`
    );

    const button = document.getElementById(
        `btn-${question}`
    );

    // Check whether an answer was selected
    if (!selected) {
        feedback.textContent = "Please select an answer first.";
        return;
    }

    // Record the question as answered
    answeredQuestions.push(question);

    if (selected.value === correctAnswers[question]) {
        score++;
        feedback.textContent = "Correct! Well done.";
    } else {
        feedback.textContent = "Incorrect. Try the next question.";
    }

    // Update score
    document.getElementById("score").textContent =
        `Score: ${score} / 5`;

    // Disable this question after answering
    button.disabled = true;

    document.querySelectorAll(
        `input[name="${question}"]`
    ).forEach(input => {
        input.disabled = true;
    });

    // Display final result after all questions
    if (answeredQuestions.length === 5) {
        document.getElementById("final-message").textContent =
            `Quiz completed! Your final score is ${score} / 5.`;
    }
}


// Reset quiz
function resetQuiz() {

    score = 0;
    answeredQuestions = [];

    document.getElementById("score").textContent =
        "Score: 0 / 5";

    document.getElementById("final-message").textContent = "";

    for (let i = 1; i <= 5; i++) {

        const question = `q${i}`;

        document.querySelectorAll(
            `input[name="${question}"]`
        ).forEach(input => {
            input.checked = false;
            input.disabled = false;
        });

        document.getElementById(
            `feedback-${question}`
        ).textContent = "";

        document.getElementById(
            `btn-${question}`
        ).disabled = false;
    }
}


// Member C: Donation calculator
// To be added after receiving Member C's code.


// Member C: Volunteer form validation
// To be added after receiving Member C's code.


// Member A: Final integration and testing


/* =================================
   MEMBER C: DONATION CALCULATOR
   ================================= */

const donationButton = document.getElementById("donation-button");

if (donationButton) {
    donationButton.addEventListener("click", function () {

        const amountSelect = document.getElementById("donation-amount");
        const result = document.getElementById("donation-result");

        const selectedOption = amountSelect.options[amountSelect.selectedIndex];

        if (amountSelect.value === "") {
            result.textContent = "Please select a donation amount first.";
            return;
        }

        const amount = amountSelect.value;
        const tier = selectedOption.dataset.tier;

        result.textContent =
            `Thank you! You selected the ${tier} donation of KSh ${Number(amount).toLocaleString("en-KE")}.`;
    });
}


/* =================================
   MEMBER C: VOLUNTEER FORM VALIDATION
   ================================= */

const volunteerForm = document.getElementById("volunteer-form");

if (volunteerForm) {
    volunteerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName = document.getElementById("full-name").value.trim();
        const email = document.getElementById("email").value.trim();
        const interest = document.getElementById("interest").value;
        const message = document.getElementById("form-message");

        // Check required fields
        if (fullName === "" || email === "" || interest === "") {
            message.textContent =
                "Please fill in your full name, email address and area of interest.";
            message.style.color = "red";
            return;
        }

        // Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            message.textContent = "Please enter a valid email address.";
            message.style.color = "red";
            return;
        }

        // Successful front-end validation
        message.textContent =
            "Thank you for your interest in volunteering! Your form has passed validation. This is a demonstration and your details have not been submitted or stored.";

        message.style.color = "darkgreen";

        volunteerForm.reset();
    });
}
