export function initScrollReveal(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) entry.target.classList.add('visible');
    });
  },{threshold:.1});

  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
}