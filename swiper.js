var swiper = new Swiper(".slide_swp", {
  pagination: {
    el: ".swiper-pagination",
    dynamicaBulletsts: true,
    clickable: true,
  },
  autoplay: { delay: 2000 },
  loop: true,
});

var swiper = new Swiper(".sale_sec", {
  slidesPerView: 5,
  spaceBetween: 25,
  autoplay: { delay: 2000 },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  },
  loop: true,

  breakpoints: {
    1600: {
      slidesPerView: 5,
    },
    1200: {
      slidesPerView: 4,
      spaceBetween: 30,
    },
    700: {
      slidesPerView: 3,
      spaceBetween: 15,
    },
    0: {
      slidesPerView: 2,
      spaceBetween: 10,
    }
  }

});

var swiper = new Swiper(".product_Swip", {
  slidesPerView: 4,
  spaceBetween: 25,
  autoplay: { delay: 2000 },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  },
  loop: true,

  breakpoints: {
    1500: {
      slidesPerView: 5,
    },
    1200: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
    900: {
      slidesPerView: 2,

    },
    700: {
      slidesPerView: 3,
      spaceBetween: 15,
    },
    0: {
      slidesPerView: 2,
      spaceBetween: 10,
    }
  }

});