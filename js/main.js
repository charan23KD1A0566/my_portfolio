new Typed("#typed-text", {
  strings: [
    "Full Stack Developer",
    "Java Developer",
    "Spring Boot Enthusiast",
    "AI Explorer"
  ],
  typeSpeed: 60,
  backSpeed: 40,
  backDelay: 1500,
  loop: true
});

const cursor = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
});
gsap.registerPlugin(ScrollTrigger);

gsap.from(".section-header", {
  opacity: 0,
  y: 50,
  duration: 1,
  scrollTrigger: {
    trigger: ".section-header",
    start: "top 80%"
  }
});

gsap.from(".about-card", {
  opacity: 0,
  y: 80,
  duration: 1,
  scrollTrigger: {
    trigger: ".about-card",
    start: "top 80%"
  }
});

gsap.from(".skill-card", {
  opacity: 0,
  y: 40,
  duration: 0.7,
  stagger: 0.12,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".skills",
    start: "top 80%",
    toggleActions: "play none none reverse",
    once: true
  }
});
VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
  max: 8,
  speed: 400,
  glare: true,
  "max-glare": 0.2
});

gsap.from(".project-card", {
  opacity: 0,
  y: 60,
  duration: 0.8,
  stagger: 0.2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".projects-grid",
    start: "top 85%",
    toggleActions: "play none none reverse",
    once: true
  }
});
gsap.from(".timeline-item", {
  opacity: 0,
  x: -100,
  duration: 1,
  scrollTrigger: {
    trigger: ".timeline",
    start: "top 80%"
  }
});

gsap.from(".achievement-card", {
  opacity: 0,
  y: 80,
  duration: 1,
  scrollTrigger: {
    trigger: ".achievement-card",
    start: "top 80%"
  }
});
// Lenis Smooth Scroll
const lenis = new Lenis({
  duration: 1.2,
  smoothWheel: true
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Loader Animation
window.addEventListener("load", () => {
  gsap.to("#loader", {
    opacity: 0,
    duration: 1,
    delay: 0.5,
    onComplete: () => {
      document.getElementById("loader").style.display = "none";
    }
  });
});

// Hero Entrance
gsap.from(".hero-content > *", {
  opacity: 0,
  y: 50,
  duration: 1,
  stagger: 0.15
});

gsap.from(".hero-image", {
  opacity: 0,
  scale: 0.8,
  duration: 1.2
});

// Scroll Progress Bar
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;

  const height =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const progress = (scrollTop / height) * 100;

  document.querySelector(".progress-bar").style.width =
    `${progress}%`;
});

// Active Navbar Links
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const top = section.offsetTop - 150;

    if (window.scrollY >= top) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.dataset.section === current) {
      link.classList.add("active");
    }
  });
});