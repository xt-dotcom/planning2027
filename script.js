'use strict';
const filters = [...document.querySelectorAll('.filter')];
const marks = [...document.querySelectorAll('[data-cat]')];
filters.forEach(button => button.addEventListener('click', () => {
  const active = button.dataset.filter;
  filters.forEach(b => {const isActive = b === button; b.classList.toggle('selected',isActive); b.setAttribute('aria-pressed',String(isActive));});
  marks.forEach(el => el.classList.toggle('dim', active !== 'all' && el.dataset.cat !== active));
}));
const jump = document.getElementById('jump');
jump.addEventListener('change', () => { if(jump.value) document.getElementById('mois-'+jump.value).scrollIntoView({block:'start'}); jump.value=''; });
document.getElementById('print').addEventListener('click', () => window.print());
