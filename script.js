const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
navToggle.addEventListener('click', ()=>{
  navMenu.classList.toggle('open');
})
document.querySelectorAll('.nav-link').forEach(link=>{
  link.addEventListener('click',()=>{
    navMenu.classList.remove('open');
  })
})

const revealElements = document.querySelectorAll('.reveal');
function checkReveal(){
  revealElements.forEach(el=>{
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 100){
      el.classList.add('active');
    }
  })
}
window.addEventListener('scroll', checkReveal);
checkReveal();

const backTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll',()=>{
  if(window.scrollY > 400){
    backTopBtn.classList.add('show');
  }else{
    backTopBtn.classList.remove('show');
  }
})
backTopBtn.addEventListener('click',()=>{
  window.scrollTo({top:0,behavior:'smooth'})
})

