// Intersection Observer for scroll animations
document.addEventListener("DOMContentLoaded", () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Select all cards and header to animate
  const elementsToAnimate = document.querySelectorAll(".glass-header, .glass-card");
  
  // Stagger initial animations
  elementsToAnimate.forEach((el, index) => {
    // Adding slight delay based on index
    el.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(el);
  });
});
