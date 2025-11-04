'use strict';
import $ from 'jquery';
import 'jquery.easing';
import Typed from 'typed.js';
import "slick-carousel";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import emailjs from '@emailjs/browser';

emailjs.init({
  publicKey: "5wkA3hmxhmY1y4--5",
});
const form = document.getElementById("contact-form");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  emailjs.sendForm("service_z22tixa", "template_rpk8rsq", this)
    .then(() => {
      console.log("Сообщение отправлено!");
    }, (error) => {
      console.error("Ошибка:", error);
    });
});

// scrollMenu

$('.fixedHeader').hide();
window.addEventListener("scroll", function() {
if (this.window.pageYOffset < '300') {
$('.fixedHeader').slideUp(500);
}
if (this.window.pageYOffset > '300') {
  $('.fixedHeader').slideDown(500);
}
})

// menuOpen 
$.fn.fadeInEasing = function(duration, easing, callback) {
  return this.each(function() {
    $(this).css({ opacity: 0, display: "block" }).animate({ opacity: 1 }, duration, easing, callback);
  });
};
(function openMenu() {
  let menuBtns = document.querySelectorAll('#menuBtn');
  for (let elem of menuBtns) {
    openMenuFunction(elem);
  }
  $('.modalMenu').hide();

  function openMenuFunction(button) {
    button.addEventListener("click", function () {
      $('.mainHeader').hide();
      document.querySelector('html').style = 'overflow: hidden';
      $('.modalMenu').fadeInEasing(1000, "easeOutQuad");
      $('.modal li').each(function (index, elem) {
        $(elem).hide();
        $(elem).slideDown(900);
      });
      $('.modal img').each(function (index, elem) {
        $(elem).hide();
        $(elem).fadeInEasing(1000, "easeOutQuad");
      });
      $('.modalMenu header > img').hide();
      $('.modalMenu header > img').slideDown(900);
      $('.modalMenu menu').hide();
      $('.modalMenu menu').slideDown(900);
    });
  }

  // menuClose
  function closeMenu() {
    $('.modalMenu').fadeOut(500, function () {
      $('.mainHeader').show();
      document.querySelector('html').style = 'overflow: auto';
    });
  }

  document.querySelectorAll('.closeBtn').forEach(btn => {
    btn.addEventListener('click', closeMenu);
  });

  $(document).on('click', function (e) {
    if ($(e.target).closest('.modalMenu .content').length === 0 && $(e.target).closest('#menuBtn').length === 0) {
      if ($('.modalMenu').is(':visible')) {
        closeMenu();
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === "Escape" && $('.modalMenu').is(':visible')) {
      closeMenu();
    }
  });

})();

// typed animation

let typed = new Typed('#typed', { // Тут id того блока, в которм будет анимация
    stringsElement: '#typed-strings', // Тут id блока из которого берем строки для анимации
    typeSpeed: 100, // Скорость печати
    startDelay: 500, // Задержка перед стартом анимации
    backSpeed: 50, // Скорость удаления
    loop: true // Указываем, повторять ли анимацию
});

// слайдер
const clientW = document.documentElement.clientWidth;
if (clientW <= 991) {
  $(document).ready(function () {
  $('.slider').slick({
      slidesToShow: 2,
      slidesToScroll: 1,
      swipeToSlide: true,
      autoplay: true,
      autoplaySpeed: 1500,
      centerMode: true,     
      arrows: false,
      dots: true
  });
});
}
else if (clientW >= 992 && clientW <= 1279) {
  $(document).ready(function () {
  $('.slider').slick({
      slidesToShow: 4,
      slidesToScroll: 2,
      swipeToSlide: true,
      autoplay: true,
      autoplaySpeed: 1500,
      centerMode: true,     
      arrows: false,
      dots: true
  });
});
}
else {
$(document).ready(function () {
  $('.slider').slick({
      slidesToShow: 6,
      slidesToScroll: 3,
      swipeToSlide: true,
      autoplay: true,
      autoplaySpeed: 1500,
      centerMode: true,     
      arrows: false,
      dots: true
  });
});
}


const map = L.map('map').setView([52.0905, 23.7046], 16);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
}).addTo(map);

const customIcon = L.icon({
  iconUrl: 'images/marker.svg',   
  iconSize: [38, 38],         // размер иконки [ширина, высота]
  iconAnchor: [19, 38],       // точка "якоря" (куда указывает координата)
  popupAnchor: [0, -38]       // смещение попапа относительно иконки
});

L.marker([52.0905, 23.7046, -0.09], { icon: customIcon }).addTo(map)
  .bindPopup('<img src="images/5469967183527409733.jpg" width="100" />Konstantin Cyberzone 🖥️')

// анимации появления

  const header = document.querySelector(".mainHeader");
  const gameText = document.querySelector('.gameText');
  const slider = document.querySelector('.slider');
  const orderGame = document.querySelector('.gameSection .order');
  const aboutCompany = document.querySelector('.aboutCompany');
  const cybersportPlace = document.querySelector('.cybersportPlace');
  const address = document.querySelector('.address');
  const greatDevices = document.querySelector('.greatDevices');
  const devices = document.querySelector('.devices');
  const PS5 = document.querySelector('.ps5Section');
  const news = [document.querySelector('.newsDescription')];
  for(let elem of document.querySelector('.news').children) {
    news.push(elem);
  }

console.log(news);
  // изначально скрываем
  header.classList.add("hidden");
  gameText.classList.add("hidden");
  slider.classList.add("hidden");
  orderGame.classList.add('hidden');
  aboutCompany.classList.add('hidden');
  cybersportPlace.classList.add('hidden');
  address.classList.add('hidden');
  greatDevices.classList.add('hidden');
  devices.classList.add('hidden');
  PS5.classList.add('hidden');
  $('.ourAdvantages').hide();
  $('.barContainer').hide();
  for(let elem of news) {
    elem.classList.add('hidden');
  }
  $('.formBlock').hide();

  setTimeout(() => {
    header.classList.remove("hidden");
    header.classList.add("visible");
  }, 300);

  let hasFadedInGame = false;
  let hasFadedInOrganization = false;
  let hasFadedInPS5 = false;
  let hasFadedInAdvantages = false;
  let hasFadedInBar = false;
  let hasFadedInNews = false;
  let hasFadedInForm = false;

  window.addEventListener("scroll", () => {
    console.log(window.scrollY);
    if (window.scrollY > 600 && !hasFadedInGame) {
      hasFadedInGame = true;
      let primise1 = new Promise(function(resolve) {
        gameText.classList.remove("hidden");
        gameText.classList.add("visible");
        setTimeout(function() {
          resolve()
        }, 250)
      }).then(function() {
        return new Promise(function(resolve) {
          slider.classList.remove("hidden");
          slider.classList.add("visible");
          setTimeout(function() {
            resolve()
          }, 500)
        })
      }).then(function() {
        return new Promise(function(resolve) {
          orderGame.classList.remove("hidden");
        orderGame.classList.add("visible");
        resolve()
        })
      })
    }
    else if (window.scrollY > 1200 && !hasFadedInOrganization) {
      hasFadedInOrganization = true;
      let promise2 = new Promise(function(resolve) {
        aboutCompany.classList.remove("hidden");
        aboutCompany.classList.add("visible");
        cybersportPlace.classList.remove("hidden");
        cybersportPlace.classList.add("visible");
        address.classList.remove("hidden");
        address.classList.add("visible");
        setTimeout(function() {
          resolve()
        }, 500)
      }).then(function() {
        return new Promise(function(resolve) {
          greatDevices.classList.remove("hidden");
          greatDevices.classList.add("visible");
          devices.classList.remove("hidden");
          devices.classList.add("visible");
        })
      })
    }
    else if (window.scrollY > 2300 && !hasFadedInPS5) {
      hasFadedInPS5 = true;
      let promise3 = new Promise(function(resolve) {
          PS5.classList.remove("hidden");
          PS5.classList.add("visible");
      })
    }
    else if (window.scrollY > 3000 && !hasFadedInAdvantages) {
      hasFadedInAdvantages = true;
      $('.ourAdvantages').fadeIn(2000);
    }
    else if(window.scrollY > 4000 && !hasFadedInBar) {
      hasFadedInBar = true;
      $('.barContainer').slideDown(2000);
    }
    else if(window.scrollY > 4700 && !hasFadedInNews) {
      hasFadedInNews = true;
      (async function returnNewPromise() {
        for (let index = 0; index < news.length; index++) {
          const elem = news[index];
          elem.classList.remove("hidden");
          elem.classList.add("visible");
          await new Promise(resolve => setTimeout(resolve, 400));
        }
      })()
    }
    else if(window.scrollY > 5500 && !hasFadedInForm) {
      hasFadedInForm = true;
    $('.formBlock').slideDown(1400);
    }
  });
  