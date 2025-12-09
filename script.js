// MOBILE NAV TOGGLE
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// AUTO SLIDER
let slideIndex = 0;
function showSlides() {
    let slides = document.getElementsByClassName("slides");
    for(let i=0; i<slides.length; i++){
        slides[i].style.display = "none";
    }
    slideIndex++;
    if(slideIndex > slides.length){slideIndex = 1;}
    slides[slideIndex-1].style.display = "block";
    setTimeout(showSlides, 3000);
}
showSlides();



// COUNTER ANIMATION
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;

    // speed
    const increment = Math.ceil(target / 200); // adjust for faster/slower

    if(count < target){
      counter.innerText = count + increment;
      setTimeout(updateCount, 10); // smaller = faster
    } else {
      counter.innerText = target;
    }
  };
  updateCount();
});


const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(drop => {
    let timer;
    const menu = drop.querySelector('.dropdown-menu');

    drop.addEventListener('mouseenter', () => {
        clearTimeout(timer);
        menu.style.display = 'block';
    });

    drop.addEventListener('mouseleave', () => {
        timer = setTimeout(() => {
            menu.style.display = 'none';
        }, 200); // 200ms delay
    });
});
