document.addEventListener("DOMContentLoaded", function () {
  // Get the form element
  const contactForm = document.querySelector(".contact-form form");

  if (!contactForm) return;

  contactForm.addEventListener("submit", function (e) {
    // Prevent page reload on submit
    e.preventDefault();

    // Get the required fields (you can adjust names or rules based on your HTML)
    const inputs = contactForm.querySelectorAll("input, select, textarea");
    let isValid = true;
    let emailInput = null;

    // Check that all filled fields are not empty
    inputs.forEach((input) => {
      // Remove old error borders if any
      input.style.borderColor = "rgba(255, 255, 255, 0.1)";

      if (input.type === "email") {
        emailInput = input;
      }

      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = "var(--crb-red, #e30613)";
      }
    });

    // Validate email format
    if (emailInput && emailInput.value.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        isValid = false;
        emailInput.style.borderColor = "var(--crb-red, #e30613)";
      }
    }

    // If there are errors
    if (!isValid) {
      alert("Please fill in all required fields and ensure the email address is valid.");
      return;
    }

    // If data is valid - simulate sending process
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;

    // Change button state during submission
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    setTimeout(() => {
      // Show success alert or message
      alert("Thank you! Your message has been successfully received and we will contact you as soon as possible.");

      // Reset the form
      contactForm.reset();

      // Return the button to its normal state
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }, 1200);
  });
});