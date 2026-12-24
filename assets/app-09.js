
(function(){
  var nav=document.getElementById('navRoot'), b=document.getElementById('navBurger'), ul=document.getElementById('navMenu');
  if(!nav||!b||!ul) return;
  function set(o){ nav.classList.toggle('nav-open',o); b.setAttribute('aria-expanded',o?'true':'false'); b.innerHTML=o?'&times;':'&#9776;'; }
  b.addEventListener('click',function(){ set(!nav.classList.contains('nav-open')); });
  ul.addEventListener('click',function(e){ if(e.target.closest('a')) set(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') set(false); });
  window.addEventListener('resize',function(){ if(window.innerWidth>768) set(false); });
})();