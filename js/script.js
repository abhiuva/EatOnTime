// Mobile menu toggle
const mobileBtn = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileBtn) {
  mobileBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('hidden');
    mobileBtn.setAttribute('aria-expanded', String(!open));
  });
}

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',(e)=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      const el = document.querySelector(href);
      if(el){
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    }
  });
});

// Set current year
const y = new Date().getFullYear();
const yearEls = document.querySelectorAll('#year');
yearEls.forEach(el => el.textContent = String(y));

// Basic on-scroll animation
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('animate-fade');
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.15});
document.querySelectorAll('.animate-on-scroll').forEach(el=>observer.observe(el));

// Mobile sticky CTA show/hide on scroll
let lastScroll = window.scrollY;
const mobileCta = document.getElementById('mobile-cta');
window.addEventListener('scroll', ()=>{
  const current = window.scrollY;
  if(!mobileCta) return;
  if(current > lastScroll + 30){
    mobileCta.classList.add('translate-y-24');
    mobileCta.style.transition = 'transform .25s ease';
  } else if(current < lastScroll - 30){
    mobileCta.classList.remove('translate-y-24');
  }
  lastScroll = current;
});

// Netlify forms: show a thank you message on submit (progressive enhancement)
document.querySelectorAll('form[data-netlify]').forEach(form=>{
  form.addEventListener('submit', ()=>{
    // minimal unobtrusive: let Netlify handle POST
  });
});

// HERO CAROUSEL
function initHeroCarousel(){
  const slider = document.querySelector('.hero-slider');
  if(!slider) return;
  const slides = Array.from(slider.querySelectorAll('.hero-slide'));
  const dotsWrap = slider.querySelector('.hero-dots');
  let idx = 0;
  // build dots
  slides.forEach((s,i)=>{
    const btn = document.createElement('button');
    btn.className = i===0? 'active': '';
    btn.setAttribute('aria-label', `Slide ${i+1}`);
    btn.addEventListener('click', ()=>{ goTo(i); reset(); });
    dotsWrap.appendChild(btn);
  });

  function show(i){
    slides.forEach((s,si)=>{
      s.classList.toggle('active', si===i);
    });
    Array.from(dotsWrap.children).forEach((d,di)=>d.classList.toggle('active', di===i));
    // lazy load current image
    const img = slides[i].querySelector('img.lazy');
    if(img && !img.src){ img.src = img.dataset.src; img.addEventListener('load',()=>img.classList.add('loaded')); }
  }

  function goTo(i){ idx = (i+slides.length)%slides.length; show(idx); }

  let interval = setInterval(()=>{ goTo(idx+1); }, 4500);
  function reset(){ clearInterval(interval); interval = setInterval(()=>{ goTo(idx+1); }, 4500); }

  // start by showing first (ensure first image loads)
  show(0);
  // pause on hover
  slider.addEventListener('mouseenter', ()=>clearInterval(interval));
  slider.addEventListener('mouseleave', ()=>{ reset(); });
}

// Lazy-load images in other sections
function initLazyImages(){
  document.querySelectorAll('img.lazy').forEach(img=>{
    if(!img.src){
      img.src = img.dataset.src || img.getAttribute('data-src');
      img.addEventListener('load', ()=> img.classList.add('loaded'));
    }
  });
}

// Dynamic images for 'Who We Serve' section (cycles small icons)
function initServeImages(){
  const serveCards = document.querySelectorAll('#serve .p-6');
  const variants = ['assets/hero-1.jpg','assets/hero-2.jpg','assets/hero-image-placeholder.jpg'];
  serveCards.forEach((card,i)=>{
    const imgEl = document.createElement('img');
    imgEl.className = 'serve-img mx-auto mb-3';
    imgEl.alt = card.querySelector('h4')?.textContent || 'service';
    imgEl.src = variants[i % variants.length];
    card.insertBefore(imgEl, card.firstChild);
  });
}

// Initialize extras on DOM ready
document.addEventListener('DOMContentLoaded', ()=>{
  initHeroCarousel();
  initLazyImages();
  initServeImages();
});

// Scroll reveal for elements with .animate-on-scroll
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      entry.target.classList.remove('reveal');
      revealObserver.unobserve(entry.target);
    }
  });
},{threshold:0.15});
document.querySelectorAll('.animate-on-scroll').forEach(el=>{
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Animated stats counter
function initStats(){
  const stats = document.querySelectorAll('.stat-number');
  const run = (el)=>{
    const target = parseFloat(el.dataset.target);
    const isFloat = String(el.dataset.target).includes('.');
    let start = 0;
    const duration = 1400;
    const stepTime = 16;
    const steps = Math.ceil(duration/stepTime);
    const increment = target/steps;
    let current = 0;
    const id = setInterval(()=>{
      current += increment;
      if((!isFloat && current >= target) || (isFloat && current.toFixed(1) >= target)){
        el.textContent = isFloat? target.toFixed(1) : Math.round(target);
        clearInterval(id);
      } else {
        el.textContent = isFloat? current.toFixed(1) : Math.round(current);
      }
    }, stepTime);
  };
  const so = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){ run(entry.target); so.unobserve(entry.target); }
    });
  },{threshold:0.4});
  stats.forEach(s=>so.observe(s));
}
initStats();

// Testimonial slider
function initTestimonials(){
  const slides = Array.from(document.querySelectorAll('#testimonial-slider .testimonial-slide'));
  if(!slides.length) return;
  let idx = 0;
  const show = (i)=>{
    slides.forEach((s,si)=> s.classList.toggle('hidden', si!==i));
  };
  document.getElementById('prev-testimonial').addEventListener('click', ()=>{ idx = (idx-1+slides.length)%slides.length; show(idx); });
  document.getElementById('next-testimonial').addEventListener('click', ()=>{ idx = (idx+1)%slides.length; show(idx); });
  setInterval(()=>{ idx = (idx+1)%slides.length; show(idx); }, 6000);
}
initTestimonials();
