document.addEventListener("DOMContentLoaded", ()=>{
  // Switch langue
  document.querySelectorAll(".lang-switch button").forEach(b=>{
    b.onclick = ()=>I18n.set(b.dataset.lang);
  });
  I18n.set(I18n.current());

  // Hero slider
  const slides = document.querySelectorAll(".hero .slide");
  if(slides.length){
    let i=0;
    setInterval(()=>{
      slides[i].classList.remove("active");
      i=(i+1)%slides.length;
      slides[i].classList.add("active");
    },5000);
  }
});
