emailjs.init({
  publicKey: "u67HdepRnVf0AcPUE"
});

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const button = form.querySelector("button");

  button.textContent = "Sending...";
  button.disabled = true;

  emailjs.sendForm(
    "service_99903a9",
    "template_v3ht3xm",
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