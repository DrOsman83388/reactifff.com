
(function(){
  var SUBJ={
    chem:{name:'chemistry',tab:'Chemistry',S:[0, 4, 7, 10, 14, 17, 20, 23, 27, 30, 33, 36, 38, 39, 40, 42, 43, 44, 46, 47, 48, 49, 51, 52, 53, 55, 56, 57, 58, 60, 61, 62, 64, 65, 66, 68, 69, 70, 71, 73, 74, 75, 77, 78, 79, 80, 82, 84, 86, 88, 90, 91, 93, 95, 97, 99, 100],minPass:36,minVuz:40,passTxt:'minimum passing score — from 36',vuzTxt:'university threshold — from 40',passNote:'minimum passing score',vuzNote:'university admission threshold',msgPass:'Passed, but below university admission threshold (40).',msgLow:'Below passing minimum (36).',msgVuz:'Above university admission threshold (40).'},
    bio:{name:'biology',tab:'Biology',S:[0, 3, 5, 7, 10, 12, 14, 17, 19, 21, 24, 26, 28, 31, 33, 36, 38, 40, 41, 43, 45, 46, 48, 50, 51, 53, 55, 56, 58, 60, 61, 63, 65, 66, 68, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 83, 85, 86, 88, 90, 91, 93, 95, 96, 98, 100],minPass:36,minVuz:40,passTxt:'minimum passing score — from 36',vuzTxt:'university threshold — from 40',passNote:'minimum passing score',vuzNote:'university admission threshold',msgPass:'Passed, but below university admission threshold (40).',msgLow:'Below passing minimum (36).',msgVuz:'Above university admission threshold (40).'},
    rus:{name:'Russian language',tab:'Russian Language',S:[0, 3, 5, 8, 10, 12, 15, 17, 20, 22, 24, 27, 29, 32, 34, 36, 37, 39, 40, 42, 43, 45, 46, 48, 49, 51, 52, 54, 55, 57, 58, 60, 61, 63, 64, 66, 67, 69, 70, 72, 73, 75, 78, 81, 83, 86, 89, 91, 94, 97, 100],minPass:24,minVuz:40,passTxt:'minimum diploma score — from 24',vuzTxt:'university threshold — from 40',passNote:'minimum high school diploma score',vuzNote:'university admission threshold',msgPass:'Passed (high school diploma), but below university admission threshold (40).',msgLow:'Below minimum threshold (24).',msgVuz:'Above university admission threshold (40).'}
  };
  var cur='chem', S, MIN_PASS, MIN_VUZ, MAXP;
  var ov=document.getElementById('egeOv'), body=document.getElementById('egeBody'), inp=document.getElementById('egeIn'), res=document.getElementById('egeRes'), fab=document.getElementById('egeFab');
  if(!ov||!body||!inp||!res||!fab) return;
  var rows=[];
  function build(){
    var P=SUBJ[cur]; S=P.S; MIN_PASS=P.minPass; MIN_VUZ=P.minVuz; MAXP=S.length-1; rows=[]; body.innerHTML='';
    document.getElementById('egeTitle').textContent='Exam score conversion scale for '+P.name;
    document.getElementById('egeSub').textContent='Raw score (0–'+MAXP+') → scaled (out of 100).';
    document.getElementById('egeLbl').textContent='Your raw score (0–'+MAXP+'):';
    inp.max=MAXP; inp.placeholder='0–'+MAXP; inp.value='';
    document.getElementById('egeMidT').textContent=P.passTxt; document.getElementById('egeHiT').textContent=P.vuzTxt;
    var firstPass=-1, firstVuz=-1;
    S.forEach(function(v,i){ if(firstPass<0&&v>=MIN_PASS) firstPass=i; if(firstVuz<0&&v>=MIN_VUZ) firstVuz=i; });
    S.forEach(function(v,i){
      var tr=document.createElement('tr');
      tr.className=v>=MIN_VUZ?'hi':(v>=MIN_PASS?'mid':'lo');
      var td1=document.createElement('td'), td2=document.createElement('td');
      td1.textContent=i; td2.textContent=v;
      if(i===firstPass){ tr.classList.add('edge'); td2.setAttribute('data-note',P.passNote); }
      if(i===firstVuz){ tr.classList.add('edge'); td2.setAttribute('data-note',P.vuzNote); }
      tr.appendChild(td1); tr.appendChild(td2); body.appendChild(tr); rows.push(tr);
    });
    calc();
  }
  function calc(){
    var P=SUBJ[cur];
    rows.forEach(function(r){ r.classList.remove('pick'); });
    var raw=inp.value.trim();
    if(raw===''){ res.textContent='Enter a number to see your scaled score immediately.'; return; }
    var n=Number(raw);
    if(!isFinite(n)||n<0||n>MAXP||Math.floor(n)!==n){ res.textContent='Enter an integer from 0 to '+MAXP+'.'; return; }
    var v=S[n], msg;
    if(v>=MIN_VUZ) msg=P.msgVuz; else if(v>=MIN_PASS) msg=P.msgPass; else msg=P.msgLow;
    res.innerHTML='Scaled score: <b></b><small></small>';
    res.querySelector('b').textContent=v; res.querySelector('small').textContent=msg;
    rows[n].classList.add('pick');
    try{ rows[n].scrollIntoView({block:'nearest'}); }catch(e){}
  }
  function open(){ ov.classList.add('on'); document.documentElement.style.overflow='hidden'; setTimeout(function(){ try{ inp.focus(); }catch(e){} },50); }
  function close(){ ov.classList.remove('on'); document.documentElement.style.overflow=''; }
  Array.prototype.forEach.call(document.querySelectorAll('#egeTabs .ege-tab'),function(b){
    b.addEventListener('click',function(){
      cur=b.getAttribute('data-s');
      Array.prototype.forEach.call(document.querySelectorAll('#egeTabs .ege-tab'),function(x){ x.classList.toggle('on',x===b); x.setAttribute('aria-selected',x===b); });
      build();
    });
  });
  fab.addEventListener('click',open);
  document.getElementById('egeX').addEventListener('click',close);
  ov.addEventListener('click',function(e){ if(e.target===ov) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&ov.classList.contains('on')){ e.stopPropagation(); close(); } },true);
  inp.addEventListener('input',calc);
  build();
})();