/*===SHOW MENU===*/
const navMenu = document.getElementById('nav-menu'),
  navToggle = document.getElementById('nav-toggle'),
  navClose = document.getElementById('nav-close')

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu')
  })
}

if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu')
  })
}
/*===REMOVE MENU MOBILE===*/
const navLink = document.querySelectorAll('.nav__link')
const linkAction = () => {
  const navMenu = document.getElementById('nav-menu')
  navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))
/*=============== SHOW SCROLL UP ===============*/ 
const scrollUp = () => {
    const scrollUp = document.getElementById('scroll-up')
    // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scroll-up class
    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
                        : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== GSAP ANIMATION ===============*/
gsap.from('.home__panel-1', {y: -1000, duration: 2})
gsap.from('.home__panel-2', {y: 1000, duration: 2})
gsap.from('.home__image', {x: 1000, duration: 2})
gsap.from('.home__titles', {y: 100, opacity: 0, delay: 2})
gsap.from('.home__title', {y: 100, opacity: 0, delay: 2.1})
/*gsap.from('.home__description', {y: 100,opacity: 0, delay: 2})*/
/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    distance: '60px',
    duration: 2500,
    delay: 400,
    //reset: true
})

sr.reveal('.hizmetlerimiz__data',  {origin: 'left', interval: 100})
sr.reveal('.hizmetlerimiz__img', {origin: 'right', interval: 100})
sr.reveal('.video-container', {origin: 'bottom', delay: 600})
sr.reveal('.video-section h2', {origin: 'top', delay: 600})
sr.reveal('.video-section p', {origin: 'top', delay: 800})
sr.reveal('.hizmetlerimiz__maintitle', {origin: 'top', delay: 600})
sr.reveal('.section__title', {origin: 'top', delay: 600})
sr.reveal('.slider', {origin: 'bottom', delay: 900})
sr.reveal('.hakkimizda__main-title', {origin: 'top', delay: 600})
sr.reveal('.hakkimizda__description', {origin: 'top', delay: 800})
sr.reveal('.hakkimizda__description br', {origin: 'top', delay: 600})

const sr2 = ScrollReveal({

    distance: '60px',
    duration: 2000,
    delay: 300,
    //reset: true, //animation repeat
})

sr2.reveal('.hakkimizda__data', {origin: 'left'})
sr2.reveal('.hakkimizda__images', {origin: 'right'})
sr2.reveal('.hakkimizda__onlylogo', {delay:1000})
/* =================== GALERİ SWIPER =================== */

const sliderWrapper = document.querySelector(".slider-wrapper");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const videos = document.querySelectorAll(".gallery-video");
const pagination = document.querySelector(".pagination");

let index = 0;
let startX = 0;
let endX = 0;
// Créer les points de pagination
slides.forEach((_, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("active");
  pagination.appendChild(dot);
});

const dots = document.querySelectorAll(".pagination span");

// Fonction pour changer de slide
function showSlide(i) {
  if (i < 0) index = slides.length - 1;
  else if (i >= slides.length) index = 0;
  else index = i;

  sliderWrapper.style.transform = `translateX(-${index * 100}%)`;

  // Pause toutes les vidéos sauf celle affichée
  videos.forEach((vid, idx) => {
    if (idx === index) {
      vid.play();
    } else {
      vid.pause();
    }
  });
    // Maj pagination
  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

// Boutons
prevBtn.addEventListener("click", () => showSlide(index - 1));
nextBtn.addEventListener("click", () => showSlide(index + 1));

// Swipe tactile
sliderWrapper.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});
sliderWrapper.addEventListener("touchend", (e) => {
  endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) {
    showSlide(index + 1);
  } else if (endX - startX > 50) {
    showSlide(index - 1);
  }
});
// Pagination click
dots.forEach((dot, idx) => {
  dot.addEventListener("click", () => showSlide(idx));
});

// Lecture uniquement quand section visible
const galerieSection = document.querySelector("#galerie");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        videos[index].play();
      } else {
        videos.forEach((vid) => vid.pause());
      }
    });
  },
  { threshold: 0.5 }
);

observer.observe(galerieSection);

// Initialisation
showSlide(0);

