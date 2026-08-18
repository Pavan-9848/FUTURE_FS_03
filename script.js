// ================================
// BOOKING FORM
// ================================

const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;
        const guests = document.getElementById("guests").value;

        bookingMessage.textContent =
            `Thank you ${name}! Your table for ${guests} guest(s) has been requested for ${date} at ${time}.`;

        bookingMessage.style.color = "#3b1f0f";

        bookingForm.reset();
    });
}