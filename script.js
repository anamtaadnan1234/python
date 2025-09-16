// Scroll animations
const sections = document.querySelectorAll(".fade-in, .slide-up");
const options = { threshold: 0.2 };

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = "running";
      observer.unobserve(entry.target);
    }
  });
}, options);

sections.forEach(sec => {
  sec.style.animationPlayState = "paused";
  observer.observe(sec);
});

// Contact form simple action
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! We will contact you soon.");
});
