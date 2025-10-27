import '@styles/main.css';
import '@js/components/mobileMenu.js';

import Swiper from 'swiper';
import { Navigation, Pagination, EffectFade } from 'swiper/modules';

new Swiper('.swiper', {
  modules: [Navigation, Pagination, EffectFade],
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  effect: 'fade',
  fadeEffect: {
    crossFade: true,
  },
  autoplay: {
    delay: 5000,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
});
