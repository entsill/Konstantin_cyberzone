'use strict';
import $ from 'jquery';
import 'jquery.easing';
import Typed from 'typed.js';
import "slick-carousel";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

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
for(let elem of menuBtns) {
  openMenuFunction(elem);
}
$('.modalMenu').hide();
function openMenuFunction(button) {

button.addEventListener("click", function() {
    $('.mainHeader').hide();
    document.querySelector('html').style = 'overflow: hidden';
    $('.modalMenu').fadeInEasing(1000, "easeOutQuad");
    $('.modal li').each(function(index, elem) {
        $(elem).hide();
        $(elem).slideDown(900);
    })
    $('.modal img').each(function(index, elem) {
        $(elem).hide();
        $(elem).fadeInEasing(1000, "easeOutQuad");
    })
    $('.modalMenu header > img').hide();
    $('.modalMenu header > img').slideDown(900);
    $('.modalMenu menu').hide();
    $('.modalMenu menu').slideDown(900);
})
}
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