 document.querySelectorAll(".navbar ul li").forEach(li => {
      li.addEventListener("click", e => {
        if (li.querySelector("ul")) {
          e.preventDefault();
          li.classList.toggle("show");
        }
      });
    });

    // Hamburger Toggle
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.querySelector(".navbar ul");
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });

    // Hero Slideshow
    const slides = document.querySelectorAll(".hero-bg");
    let currentSlide = 0;
    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.style.opacity = i === index ? "1" : "0";
      });
    }
    function nextSlide() {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }
    setInterval(nextSlide, 4000); // change every 4s
 

  document.addEventListener('DOMContentLoaded', function () {
    const openButtons = document.querySelectorAll('#form');
    const formWrapper = document.getElementById('booking-form-wrapper');
    const closeForm = document.getElementById('close-form');
    const overlay = document.getElementById('form-overlay');

    openButtons.forEach(button => {
      button.addEventListener('click', () => {
        formWrapper.classList.remove('hidden');
      });
    });

    closeForm.addEventListener('click', () => {
      formWrapper.classList.add('hidden');
    });

    overlay.addEventListener('click', () => {
      formWrapper.classList.add('hidden');
    });
  });

