// smooth scroll for nav links
document.querySelectorAll('nav a').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    const id = a.getAttribute('href');
    document.querySelector(id).scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// reveal on scroll
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'none';
    }
  });
},{threshold:0.15});
reveals.forEach(r=>obs.observe(r));

// tiny interactive parallax on mousemove for hero polaroid
const polaroid = document.querySelector('.polaroid');
if(polaroid){
  const wrap = document.querySelector('.hero');
  wrap.addEventListener('mousemove', (e)=>{
    const rect = wrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    polaroid.style.transform = `translate(${x * 8}px, ${y * 6}px) rotate(${x * 2}deg)`;
  });
  wrap.addEventListener('mouseleave', ()=> polaroid.style.transform = '');
}

// set year
const y = document.getElementById('year');
if(y) y.textContent = new Date().getFullYear();
