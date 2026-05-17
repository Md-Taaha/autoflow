// Booking interactions are grouped here to keep the form section easy to maintain.
window.AutoFlowBooking = {
  init() {
    const dayButtons = document.querySelectorAll("[data-day]");
    const timeButtons = document.querySelectorAll("[data-time]");
    const bookButton = document.querySelector("[data-book-call]");
    const statusMessage = document.querySelector("[data-booking-status]");
    const form = document.querySelector("[data-booking-form]");
    const nameInput = document.querySelector("[data-input-name]");
    const emailInput = document.querySelector("[data-input-email]");

    dayButtons.forEach((button) => {
      button.setAttribute("aria-pressed", button.classList.contains("sel") ? "true" : "false");
      button.addEventListener("click", () => {
        dayButtons.forEach((day) => {
          day.classList.remove("sel");
          day.setAttribute("aria-pressed", "false");
        });
        button.classList.add("sel");
        button.setAttribute("aria-pressed", "true");
      });
    });

    timeButtons.forEach((button) => {
      button.setAttribute("aria-pressed", button.classList.contains("sel") ? "true" : "false");
      button.addEventListener("click", () => {
        timeButtons.forEach((time) => {
          time.classList.remove("sel");
          time.setAttribute("aria-pressed", "false");
        });
        button.classList.add("sel");
        button.setAttribute("aria-pressed", "true");
      });
    });

    if (form && bookButton) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const selectedDay = document.querySelector(".cal-day.sel");
        const selectedTime = document.querySelector(".cal-time.sel");

        if (!nameInput?.value.trim() || !emailInput?.value.trim() || !selectedDay || !selectedTime) {
          if (statusMessage) {
            statusMessage.textContent = "Please enter your name, email, and choose a day and time.";
            statusMessage.classList.remove("is-success");
            statusMessage.classList.add("is-error");
          }
          return;
        }

        bookButton.textContent = "Request sent";
        bookButton.style.background = "linear-gradient(135deg,#22c55e,#16a34a)";
        bookButton.disabled = true;

        if (statusMessage) {
          statusMessage.textContent = "Thanks. Your request is captured in this demo UI and is ready to be connected to your real calendar workflow.";
          statusMessage.classList.remove("is-error");
          statusMessage.classList.add("is-success");
        }
      });
    }
  }
};
