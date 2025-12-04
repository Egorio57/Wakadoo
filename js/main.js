// бургер меню
//  class="burger-menu--active"
(function () {
  const burgerOpen = document.getElementById("burger");
  const navLinks = document.querySelectorAll(".nav_list a");
  const body = document.body;

  function openBurger(event) {
    event.preventDefault();

    if (body.classList.contains("burger-menu--active")) {
      closeBurger();
    } else {
      body.classList.add("burger-menu--active");
    }
  }

  function closeBurger() {
    body.classList.remove("burger-menu--active");
  }

  // Закрытие меню при клике на ссылку
  navLinks.forEach((link) => {
    link.addEventListener("click", closeBurger);
  });
  burgerOpen.addEventListener("click", openBurger);
})();

// инициализация swiper в hero секции
(function () {
  const swiper = new Swiper(".hero_swiper", {
    autoplay: {
      delay: 2000,
    },
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,

    breakpoints: {
      750: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      // when window width is >= 1600px
      1600: {
        slidesPerView: 3,
        spaceBetween: 50,
      },
    },
  });
})();

// инициализация swiper в testimonials секции
(function () {
  var swiper = new Swiper(".testimonials_swiper", {
    loop: true,
    slidesPerView: 1.5,
    spaceBetween: 20,
    centeredSlides: true,
    initialSlide: 0,

    navigation: {
      nextEl: ".testimonials_arrow-next",
      prevEl: ".testimonials_arrow-prev",
    },

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    breakpoints: {
      768: {
        slidesPerView: 1.2,
        spaceBetween: 20,
      },
      992: {
        slidesPerView: 1.5,
        spaceBetween: 30,
      },
      1200: {
        slidesPerView: 1.8,
        spaceBetween: 30,
      },
    },
  });
})();
