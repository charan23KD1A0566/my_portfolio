emailjs.init({
  publicKey: "YOUR_PUBLIC_KEY"
});

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const button = form.querySelector("button");

  button.textContent = "Sending...";
  button.disabled = true;

  emailjs.sendForm(
    "service_99903a9",
    "YOUR_TEMPLATE_ID",
    "#contact-form"
  )
  .then(() => {
    alert("Message sent successfully!");

    form.reset();

    button.textContent = "Send Message";
    button.disabled = false;
  })
  .catch(() => {
    alert("Failed to send message.");

    button.textContent = "Send Message";
    button.disabled = false;
  });
});