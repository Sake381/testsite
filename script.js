// Preloader
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    preloader.style.display = "none";
  }
});

// Parallax + scroll progress bar
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  document.querySelector('.hero').style.backgroundPositionY = -(scrolled * 0.3) + 'px';

  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = (scrolled / docHeight) * 100;
  document.getElementById('progress-bar').style.width = scrollPercent + '%';
});

// Hero text animation
document.addEventListener('DOMContentLoaded', () => {
  const title = document.querySelector('.hero-title');
  const subtitle = document.querySelector('.hero-subtitle');

  title.innerHTML = title.textContent.split('').map((char,i)=>
    `<span style="animation-delay:${i*0.05}s">${char}</span>`).join('');

  subtitle.classList.add('fade-in','show');
});

// Fade-in on scroll
const faders = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
const appearOptions = { threshold: 0.2 };
const appearOnScroll = new IntersectionObserver(function(entries, observer){
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, appearOptions);

faders.forEach(fader=>appearOnScroll.observe(fader));

// Service tooltip alert
const services = document.querySelectorAll('.service');
services.forEach(s=>{
  s.addEventListener('click',()=>{
    alert(`Izabrali ste paket: ${s.innerText}`);
  });
});

// Counters animation
const counters = document.querySelectorAll('.counter');
counters.forEach(counter=>{
  counter.innerText = '0';
  const updateCounter = ()=>{
    const target = +counter.getAttribute('data-target');
    const current = +counter.innerText;
    const increment = target/200;
    if(current<target){
      counter.innerText = Math.ceil(current+increment);
      setTimeout(updateCounter,10);
    }else{
      counter.innerText = target;
    }
  };
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        updateCounter();
        observer.unobserve(counter);
      }
    });
  }, {threshold:0.6});
  observer.observe(counter);
});

// FAQ toggle
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item=>{
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  const icon = item.querySelector('.faq-icon');
  question.addEventListener('click', ()=>{
    answer.style.display = answer.style.display==='block'?'none':'block';
    icon.textContent = icon.textContent==='+'?'-':'+';
  });
});

// Shadow Mode Toggle
const themeToggle = document.getElementById("themeToggle");
const shadowOverlay = document.getElementById("shadowOverlay");

if (themeToggle && shadowOverlay) {
  let isShadow = false;

  themeToggle.addEventListener("click", () => {
    isShadow = !isShadow;
    if (isShadow) {
      shadowOverlay.classList.add("active");
      themeToggle.textContent = "☀️";
    } else {
      shadowOverlay.classList.remove("active");
      themeToggle.textContent = "🌙";
    }
  });
}
