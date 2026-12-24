
(function(){
  var cur='0', acc=null, op=null, fresh=false, expr='';
  var vEl=document.getElementById('calcVal'), eEl=document.getElementById('calcExpr'), box=document.getElementById('refWinCalc');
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
  box.addEventListener('keydown',function(e){
    var k=e.key, m={'Enter':'=','=':'=',',':'.','.':'.','Backspace':'bs','Delete':'clr','%':'pct','+':'+','-':'-','*':'*','/':'/'};
    if(/^[0-9]$/.test(k)) press(k); else if(m[k]){ e.preventDefault(); press(m[k]); }
  });
  var cb=document.getElementById('refBtnCalc');
  cb.addEventListener('click',function(){ setTimeout(function(){ if(box.classList.contains('on')){ try{ box.focus({preventScroll:true}); }catch(x){} } },0); });
  show();
})();