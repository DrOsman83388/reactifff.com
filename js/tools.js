
(function(){ 
  var nav=document.getElementById('navRoot'), b=document.getElementById('navBurger'), ul=document.getElementById('navMenu');
  if(!nav||!b||!ul) return;
  function set(o){ nav.classList.toggle('nav-open',o); b.setAttribute('aria-expanded',o?'true':'false'); b.innerHTML=o?'&times;':'&#9776;'; }
  b.addEventListener('click',function(){ set(!nav.classList.contains('nav-open')); });
  ul.addEventListener('click',function(e){ if(e.target.closest('a')) set(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') set(false); });
  window.addEventListener('resize',function(){ if(window.innerWidth>900) set(false); });
})();
(function(){ 
  var t=document.getElementById('solTbl'); if(!t) return;
  var hl=[];
  function clear(){ hl.forEach(function(n){ n.classList.remove('hl'); }); hl=[]; }
  function on(td){
    clear();
    var tr=td.parentNode, ci=td.cellIndex, rows=t.rows;
    for(var i=0;i<rows.length;i++){ var c=rows[i].cells[ci]; if(c) hl.push(c); }
    for(var j=0;j<tr.cells.length;j++) hl.push(tr.cells[j]);
    hl.forEach(function(n){ n.classList.add('hl'); });
  }
  t.addEventListener('mouseover',function(e){ var c=e.target.closest('td'); if(c) on(c); });
  t.addEventListener('click',function(e){ var c=e.target.closest('td'); if(c) on(c); });
  t.addEventListener('mouseleave',clear);
})();
if(document.getElementById('calcPage')){

(function(){
  var cur='0', acc=null, op=null, fresh=false, expr='';
  var vEl=document.getElementById('calcVal'), eEl=document.getElementById('calcExpr'), box=document.getElementById('calcPage');
  var SYM={'+':'+','-':'−','*':'×','/':'÷'};
  function fmt(n){
    if(!isFinite(n)) return 'Mistake';
    var t=String(parseFloat(n.toPrecision(12)));
    if(t.indexOf('e')>-1) t=n.toExponential(6);
    return t;
  }
  function show(){ vEl.textContent=cur.replace('.',','); eEl.textContent=expr; }
  function calc(a,o,b){ a=parseFloat(a); b=parseFloat(b);
    if(o==='+') return a+b; if(o==='-') return a-b; if(o==='*') return a*b;
    if(o==='/') return b===0?NaN:a/b; return b; }
  function err(){ return cur==='Mistake'; }
  function press(k){
    if(err() && k!=='clr'){ cur='0'; acc=null; op=null; expr=''; fresh=false; }
    if(/^[0-9]$/.test(k)){
      if(fresh||cur==='0'){ cur=k; fresh=false; } else if(cur.replace(/[-.]/g,'').length<15) cur+=k;
    } else if(k==='.'){
      if(fresh){ cur='0.'; fresh=false; } else if(cur.indexOf('.')<0) cur+='.';
    } else if(k==='clr'){ cur='0'; acc=null; op=null; fresh=false; expr='';
    } else if(k==='bs'){
      if(fresh) return; cur=cur.length>1&&!(cur.length===2&&cur[0]==='-')?cur.slice(0,-1):'0';
    } else if(k==='neg'){
      if(cur!=='0') cur=cur[0]==='-'?cur.slice(1):'-'+cur;
    } else if(k==='pct'){
      var base=(acc!==null&&op&&op!=='*'&&op!=='/')?parseFloat(acc)*parseFloat(cur)/100:parseFloat(cur)/100;
      cur=fmt(base); fresh=true;
    } else if(k==='+'||k==='-'||k==='*'||k==='/'){
      if(acc!==null&&op&&!fresh){ var r=calc(acc,op,cur); cur=fmt(r); if(err()){ acc=null; op=null; expr=''; show(); return; } }
      acc=cur; op=k; fresh=true; expr=cur.replace('.',',')+' '+SYM[k];
    } else if(k==='='){
      if(acc!==null&&op){ var b=cur, r2=calc(acc,op,b); expr=acc.replace('.',',')+' '+SYM[op]+' '+b.replace('.',',')+' ='; cur=fmt(r2); acc=null; op=null; fresh=true; }
    }
    show();
  }
  document.getElementById('calcKeys').addEventListener('click',function(e){
    var b=e.target.closest('.calc-k'); if(b) press(b.getAttribute('data-k'));
  });
  document.addEventListener('keydown',function(e){
    if(e.ctrlKey||e.metaKey||e.altKey) return;
    var k=e.key, m={'Enter':'=','=':'=',',':'.','.':'.','Backspace':'bs','Delete':'clr','%':'pct','+':'+','-':'-','*':'*','/':'/'};
    if(/^[0-9]$/.test(k)) press(k); else if(m[k]){ e.preventDefault(); press(m[k]); }
  });
  show();
})();

}