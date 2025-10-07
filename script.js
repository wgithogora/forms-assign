document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const password = document.getElementById("password");
  const confirm = document.getElementById("confirm");
  const range = document.querySelector("input[type='range']");
  const note = document.querySelector(".range-wrap .note");
  const successMessage = document.getElementById("success-message");

  // 🌈 Show slider value live
  if (range && note) {
    note.textContent = `Level: ${range.value}`;
    range.addEventListener("input", () => {
      note.textContent = `Level: ${range.value}`;
    });
  }

  // 🔐 Password confirmation validation
  if (password && confirm) {
    [password, confirm].forEach((input) => {
      input.addEventListener("input", () => {
        confirm.setCustomValidity(
          confirm.value !== password.value ? "Passwords do not match" : ""
        );
      });
    });
  }

  // ✅ Custom popup on successful submission
  if (form && successMessage) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // prevent page reload

      // Show success popup
      successMessage.classList.remove("hidden");
      successMessage.classList.add("show");

      // Hide popup after 3 seconds
      setTimeout(() => {
        successMessage.classList.remove("show");
        setTimeout(() => successMessage.classList.add("hidden"), 400);
      }, 3000);

      // Reset form and slider text
      form.reset();
      if (note) note.textContent = "(slide to set)";
    });
  }
});
