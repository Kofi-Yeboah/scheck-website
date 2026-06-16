document.addEventListener("DOMContentLoaded", function () {
  var animEls = document.querySelectorAll("[data-anim]");

  animEls.forEach(function (el) {
    var anim = el.getAttribute("data-anim");
    var delay = parseFloat(el.getAttribute("data-delay")) || 0;

    // Set initial hidden state
    var initial = { opacity: 0 };
    if (anim === "fade-up") initial.transform = "translateY(40px)";
    else if (anim === "fade-down") initial.transform = "translateY(-40px)";
    else if (anim === "fade-left") initial.transform = "translateX(40px)";
    else if (anim === "fade-right") initial.transform = "translateX(-40px)";
    else if (anim === "scale-in") initial.transform = "scale(0.9)";

    Object.assign(el.style, initial);
    el.style.transition = "none";
  });

  function reveal(el) {
    var delay = parseFloat(el.getAttribute("data-delay")) || 0;
    setTimeout(function () {
      el.style.transition = "opacity 0.8s cubic-bezier(0.25,0.1,0.25,1), transform 0.8s cubic-bezier(0.25,0.1,0.25,1)";
      el.style.opacity = "1";
      el.style.transform = "translate(0) scale(1)";
    }, delay * 1000);
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        reveal(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  animEls.forEach(function (el) {
    observer.observe(el);
  });

  // Fallback: reveal everything after 2s in case observer doesn't fire
  setTimeout(function () {
    animEls.forEach(function (el) {
      if (el.style.opacity === "0") reveal(el);
    });
  }, 2000);

  // Navbar scroll effect
  var navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 60) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }
});
