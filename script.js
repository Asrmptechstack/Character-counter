// Select Elements
const textarea = document.getElementById("message");
const counter = document.getElementById("counter");
const warning = document.getElementById("warning");

// Maximum Characters
const maxLength = 200;

// Input Event
textarea.addEventListener("input", function () {

    let currentLength = textarea.value.length;
    let remaining = maxLength - currentLength;

    // Update Counter
    counter.textContent = `${currentLength}/${maxLength} characters`;

    // Warning Message
    if (remaining === 0) {
        warning.textContent = "Character limit reached!";
    } else {
        warning.textContent = "";
    }
});