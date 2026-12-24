
(function(){
  var ov=document.getElementById('aboutOv');
  window.aboutOpen=function(){ ov.classList.add('on'); };
  function close(){ ov.classList.remove('on'); }
  document.getElementById('aboutX').onclick=close;
  ov.addEventListener('click',function(e){ if(e.target===ov) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
})();