
/* Slider + Dots + Swipe */
const slides = document.querySelectorAll('.slide');
const slidesWrap = document.querySelector('.slides');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dotsWrap = document.querySelector('.dots');
let idx = 0, allow = true, startX = 0, dx = 0;

function go(i){
  idx = (i + slides.length) % slides.length;
  slidesWrap.style.transform = `translateX(-${idx*100}%)`;
  document.querySelectorAll('.dots button').forEach((d, j)=>{
    d.classList.toggle('active', j===idx);
  });
}
function next(){ go(idx+1) }
function prev(){ go(idx-1) }

// init dots
slides.forEach((_,i)=>{
  const b = document.createElement('button');
  b.addEventListener('click', ()=>go(i));
  dotsWrap.appendChild(b);
});
go(0);

// autoplay
setInterval(next, 5000);

// controls
nextBtn.addEventListener('click', next);
prevBtn.addEventListener('click', prev);

// swipe
slidesWrap.addEventListener('touchstart', e=>{ startX = e.touches[0].clientX; }, {passive:true});
slidesWrap.addEventListener('touchmove', e=>{ dx = e.touches[0].clientX - startX; }, {passive:true});
slidesWrap.addEventListener('touchend', ()=>{ if(Math.abs(dx)>50){ dx<0?next():prev(); } dx=0; });

// Mobile nav
document.querySelector('.nav-toggle').addEventListener('click', ()=>{
  document.querySelector('.nav-menu').classList.toggle('open');
});

// Scroll reveal
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('sr-in');
      io.unobserve(e.target);
    }
  });
}, {threshold: .12});
document.querySelectorAll('[data-sr]').forEach(el=>io.observe(el));

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Cart (simple front-end demo)
const cart = [];
const cartList = document.querySelector('.cart-items');
function renderCart(){
  cartList.innerHTML = '';
  cart.forEach((item,i)=>{
    const li = document.createElement('li');
    li.textContent = item;
    li.title = 'Klik untuk hapus';
    li.style.cursor = 'pointer';
    li.addEventListener('click', ()=>{ cart.splice(i,1); renderCart(); });
    cartList.appendChild(li);
  });
}
document.querySelectorAll('.add-cart').forEach(btn=>{
  btn.addEventListener('click', ()=>{ cart.push(btn.dataset.item); renderCart(); });
});
document.querySelector('.clear-cart').addEventListener('click', ()=>{ cart.length = 0; renderCart(); });
