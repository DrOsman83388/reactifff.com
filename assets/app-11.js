
(function(){
  var CAT=['H<sup>+</sup>','Li<sup>+</sup>','K<sup>+</sup>','Na<sup>+</sup>','NH<sub>4</sub><sup>+</sup>','Ba<sup>2+</sup>','Ca<sup>2+</sup>','Mg<sup>2+</sup>','Sr<sup>2+</sup>','Al<sup>3+</sup>','Cr<sup>3+</sup>','Fe<sup>2+</sup>','Fe<sup>3+</sup>','Mn<sup>2+</sup>','Zn<sup>2+</sup>','Ag<sup>+</sup>','Hg<sup>2+</sup>','Pb<sup>2+</sup>','Sn<sup>2+</sup>','Cu<sup>2+</sup>'];
  var AN=[
   ['OH<sup>−</sup>','. S S S S S SS I SS I I I I I I – – I I I'],
   ['F<sup>−</sup>','S SS S S S SS I I I SS I I I S S S – I S S'],
   ['Cl<sup>−</sup>','S S S S S S S S S S S S S S S I S SS S S'],
   ['Br<sup>−</sup>','S S S S S S S S S S S S S S S I SS SS S S'],
   ['I<sup>−</sup>','S S S S S S S S S S ? S ? S S I I I SS ?'],
   ['S<sup>2−</sup>','S S S S S – – – I – – I – I I I I I I I'],
   ['HS<sup>−</sup>','S S S S S S S S S ? ? ? ? ? ? ? ? ? ? ?'],
   ['SO<sub>3</sub><sup>2−</sup>','S S S S S I I SS I ? – I ? ? SS I I I ? ?'],
   ['HSO<sub>3</sub><sup>−</sup>','S ? S S S S S S S ? ? ? ? ? ? ? ? ? ? ?'],
   ['SO<sub>4</sub><sup>2−</sup>','S S S S S I SS S I S S S S S S SS – I S S'],
   ['HSO<sub>4</sub><sup>−</sup>','S S S S S ? ? ? – ? ? ? ? ? ? ? ? I ? ?'],
   ['NO<sub>3</sub><sup>−</sup>','S S S S S S S S S S S S S S S S S S – S'],
   ['NO<sub>2</sub><sup>−</sup>','S S S S S S S S S ? ? ? ? ? ? SS ? ? ? ?'],
   ['PO<sub>4</sub><sup>3−</sup>','S I S S – I I I I I I I I I I I I I I I'],
   ['HPO<sub>4</sub><sup>2−</sup>','S ? S S S I I SS I ? ? I ? I ? ? ? SS I ?'],
   ['H<sub>2</sub>PO<sub>4</sub><sup>−</sup>','S S S S S S S S S ? ? S ? S S S ? – ? ?'],
   ['CO<sub>3</sub><sup>2−</sup>','S S S S S I I I I ? ? I – I I I I I ? I'],
   ['HCO<sub>3</sub><sup>−</sup>','S S S S S S S S S ? ? S ? ? ? ? ? S ? ?'],
   ['CH<sub>3</sub>COO<sup>−</sup>','S S S S S S S S S – S S – S S S S S – S'],
   ['SiO<sub>3</sub><sup>2−</sup>','I I S S ? I I I I ? ? I ? I I ? ? I ? ?'],
   ['MnO<sub>4</sub><sup>−</sup>','S S S S S S S S S S ? ? ? ? S ? ? ? ? ?'],
   ['Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>','S S S S S SS S ? I ? ? ? S ? ? I I SS ? S'],
   ['CrO<sub>4</sub><sup>2−</sup>','S S S S S I S S I ? ? ? I I I I I I I I'],
   ['ClO<sub>3</sub><sup>−</sup>','S S S S S S S S S S S ? ? S S S S S ? S'],
   ['ClO<sub>4</sub><sup>−</sup>','S S S S S S S S S S S S S S S S S S ? S']
  ];
  var CLS={'S':'s-r','SS':'s-m','I':'s-n','–':'s-d','?':'s-q','.':'s-0'};
  function buildSol(){
    var h='<div class="ref-legend">'+
      '<span><i class="s-r">S</i>soluble (&gt; 1 g per 100 g H<sub>2</sub>O)</span>'+
      '<span><i class="s-m">SS</i>slightly soluble (0.1–1 g per 100 g H<sub>2</sub>O)</span>'+
      '<span><i class="s-n">I</i>insoluble (&lt; 0,01 g per 1000 g of water)</span>'+
      '<span><i class="s-d">–</i>decomposes in aqueous medium</span>'+
      '<span><i class="s-q">?</i>no reliable data on the existence of this compound</span></div>';
    h+='<div style="overflow:auto"><table class="sol-tbl"><thead><tr><th></th>';
    CAT.forEach(function(c){ h+='<th>'+c+'</th>'; });
    h+='</tr></thead><tbody>';
    AN.forEach(function(r){
      h+='<tr><th>'+r[0]+'</th>';
      r[1].split(' ').forEach(function(v){ h+='<td class="'+CLS[v]+'">'+(v==='.'?'':v)+'</td>'; });
      h+='</tr>';
    });
    h+='</tbody></table></div>';
    h+='<div class="ref-series"><b>METAL REACTIVITY SERIES / ELECTROCHEMICAL SERIES</b>'+
       '<div class="row"><span>Li</span><span>Rb</span><span>K</span><span>Ba</span><span>Sr</span><span>Ca</span><span>Na</span><span>Mg</span><span>Al</span><span>Mn</span><span>Zn</span><span>Cr</span><span>Fe</span><span>Cd</span><span>Co</span><span>Ni</span><span>Sn</span><span>Pb</span><span>(H<sub>2</sub>)</span><span>Sb</span><span>Bi</span><span>Cu</span><span>Hg</span><span>Ag</span><span>Pt</span><span>Au</span><span>→</span></div>'+
       '<small>metal reactivity decreases from left to right</small></div>';
    document.getElementById('refSolBody').innerHTML=h;
  }
  
  var RAW=('1|H|1,008|Hydrogen;2|He|4,00|Helium;3|Li|6,94|Lithium;4|Be|9,01|Beryllium;5|B|10,81|Boron;6|C|12,01|Carbon;7|N|14,00|Nitrogen;8|O|16,00|Oxygen;9|F|19,00|Fluorine;10|Ne|20,18|Neon;'+
   '11|Na|22,99|Sodium;12|Mg|24,31|Magnesium;13|Al|26,98|Aluminium;14|Si|28,09|Silicon;15|P|30,97|Phosphorus;16|S|32,06|Sulfur;17|Cl|35,45|Chlorine;18|Ar|39,95|Argon;'+
   '19|K|39,10|Potassium;20|Ca|40,08|Calcium;21|Sc|44,96|Scandium;22|Ti|47,90|Titanium;23|V|50,94|Vanadium;24|Cr|52,00|Chromium;25|Mn|54,94|Manganese;26|Fe|55,85|Iron;27|Co|58,93|Cobalt;28|Ni|58,69|Nickel;'+
   '29|Cu|63,55|Copper;30|Zn|65,39|Zinc;31|Ga|69,72|Gallium;32|Ge|72,59|Germanium;33|As|74,92|Arsenic;34|Se|78,96|Selenium;35|Br|79,90|Bromine;36|Kr|83,80|Krypton;'+
   '37|Rb|85,47|Rubidium;38|Sr|87,62|Strontium;39|Y|88,91|Yttrium;40|Zr|91,22|Zirconium;41|Nb|92,91|Niobium;42|Mo|95,94|Molybdenum;43|Tc|98,91|Technetium;44|Ru|101,07|Ruthenium;45|Rh|102,91|Rhodium;46|Pd|106,42|Palladium;'+
   '47|Ag|107,87|Silver;48|Cd|112,41|Cadmium;49|In|114,82|Indium;50|Sn|118,69|Tin;51|Sb|121,75|Antimony;52|Te|127,60|Tellurium;53|I|126,90|Iodine;54|Xe|131,29|Xenon;'+
   '55|Cs|132,91|Caesium;56|Ba|137,33|Barium;57|La*|138,91|Lanthanum;72|Hf|178,49|Hafnium;73|Ta|180,95|Tantalum;74|W|183,85|Tungsten;75|Re|186,21|Rhenium;76|Os|190,2|Osmium;77|Ir|192,22|Iridium;78|Pt|195,08|Platinum;'+
   '79|Au|196,97|Gold;80|Hg|200,59|Mercury;81|Tl|204,38|Thallium;82|Pb|207,2|Lead;83|Bi|208,98|Bismuth;84|Po|[209]|Polonium;85|At|[210]|Astatine;86|Rn|[222]|Radon;'+
   '87|Fr|[223]|Francium;88|Ra|226|Radium;89|Ac**|[227]|Actinium;104|Rf|[261]|Rutherfordium;105|Db|[262]|Dubnium;106|Sg|[266]|Seaborgium;107|Bh|[264]|Bohrium;108|Hs|[269]|Hassium;109|Mt|[268]|Meitnerium;110|Ds|[271]|Darmstadtium;'+
   '111|Rg|[280]|Roentgenium;112|Cn|[285]|Copernicium;113|Nh|[286]|Nihonium;114|Fl|[289]|Flerovium;115|Mc|[290]|Moscovium;116|Lv|[293]|Livermorium;117|Ts|[294]|Tennessine;118|Og|[294]|Oganesson;'+
   '58|Ce|140|Cerium;59|Pr|141|Praseodymium;60|Nd|144|Neodymium;61|Pm|[145]|Promethium;62|Sm|150|Samarium;63|Eu|152|Europium;64|Gd|157|Gadolinium;65|Tb|159|Terbium;66|Dy|162,5|Dysprosium;67|Ho|165|Holmium;68|Er|167|Erbium;69|Tm|169|Thulium;70|Yb|173|Ytterbium;71|Lu|175|Lutetium;'+
   '90|Th|232|Thorium;91|Pa|231|Protactinium;92|U|238|Uranium;93|Np|237|Neptunium;94|Pu|[244]|Plutonium;95|Am|[243]|Americium;96|Cm|[247]|Curium;97|Bk|[247]|Berkelium;98|Cf|[251]|Californium;99|Es|[252]|Einsteinium;100|Fm|[257]|Fermium;101|Md|[258]|Mendelevium;102|No|[259]|Nobelium;103|Lr|[262]|Lawrencium');
  var EL={};
  RAW.split(';').forEach(function(s){ var p=s.split('|'); EL[+p[0]]={z:+p[0],s:p[1],m:p[2],n:p[3]}; });
  function cell(z,cls){
    var e=EL[z], star='', sym=e.s;
    var k=sym.indexOf('*'); if(k>0){ star='<sup>'+sym.slice(k)+'</sup>'; sym=sym.slice(0,k); }
    return '<div class="pt-c'+(cls?' '+cls:'')+'" title="'+e.n+'"><span class="n">'+e.z+'</span><span class="s">'+sym+star+'<small>'+e.m+'</small></span><span class="nm">'+e.n+'</span></div>';
  }
  var EMPTY='<div class="pt-c pt-e"></div>';
  
  var ROWS=[
   ['1','H|-|-|-|-|-|(H)|-|-|-|He'],
   ['2','Li|Be|B|C|N|O|F|-|-|-|Ne'],
   ['3','Na|Mg|Al|Si|P|S|Cl|-|-|-|Ar'],
   ['4','K|Ca|Sc|Ti|V|Cr|Mn|Fe|Co|Ni|-'],
   ['','Cu|Zn|Ga|Ge|As|Se|Br|-|-|-|Kr'],
   ['5','Rb|Sr|Y|Zr|Nb|Mo|Tc|Ru|Rh|Pd|-'],
   ['','Ag|Cd|In|Sn|Sb|Te|I|-|-|-|Xe'],
   ['6','Cs|Ba|La|Hf|Ta|W|Re|Os|Ir|Pt|-'],
   ['','Au|Hg|Tl|Pb|Bi|Po|At|-|-|-|Rn'],
   ['7','Fr|Ra|Ac|Rf|Db|Sg|Bh|Hs|Mt|Ds|-'],
   ['','Rg|Cn|Nh|Fl|Mc|Lv|Ts|-|-|-|Og']
  ];
  var BYSYM={}; Object.keys(EL).forEach(function(z){ var s=EL[z].s.replace(/\*+$/,''); BYSYM[s]=+z; });
  function buildPt(){
    var h='<div style="overflow:auto"><div class="pt-wrap"><div class="pt-grid">';
    h+='<div></div><div class="pt-gh" style="grid-column:2 / span 11">G r o u p s</div>';
    h+='<div></div>';
    ['I','II','III','IV','V','VI','VII'].forEach(function(g){ h+='<div class="pt-gh">'+g+'</div>'; });
    h+='<div class="pt-gh vm">VIII</div>';
    ROWS.forEach(function(r){
      h+='<div class="pt-per">'+r[0]+'</div>';
      r[1].split('|').forEach(function(s,i){
        if(s==='-') h+=EMPTY;
        else if(s==='(H)') h+='<div class="pt-c"><span class="s">(H)</span></div>';
        else h+=cell(BYSYM[s], i===10?'ng':'');
      });
    });
    h+='</div>';
    h+='<div class="pt-sub">* Lanthanides</div><div class="pt-f">';
    for(var z=58;z<=71;z++) h+=cell(z,'');
    h+='</div><div class="pt-sub">** Actinides</div><div class="pt-f">';
    for(z=90;z<=103;z++) h+=cell(z,'');
    h+='</div></div></div>';
    document.getElementById('refPtBody').innerHTML=h;
  }
  buildSol(); buildPt();

  var wins={refWinSol:document.getElementById('refWinSol'), refWinPt:document.getElementById('refWinPt'), refWinCalc:document.getElementById('refWinCalc')};
  var btns={refWinSol:document.getElementById('refBtnSol'), refWinPt:document.getElementById('refBtnPt'), refWinCalc:document.getElementById('refBtnCalc')};
  function setOpen(id,on){ wins[id].classList.toggle('on',on); btns[id].setAttribute('aria-pressed',on?'true':'false'); }
  function toggle(id){
    var was=wins[id].classList.contains('on');
    Object.keys(wins).forEach(function(k){ setOpen(k,false); });
    if(!was) setOpen(id,true);
  }
  btns.refWinSol.addEventListener('click',function(){ toggle('refWinSol'); });
  btns.refWinPt.addEventListener('click',function(){ toggle('refWinPt'); });
  btns.refWinCalc.addEventListener('click',function(){ toggle('refWinCalc'); });
  Array.prototype.forEach.call(document.querySelectorAll('.ref-x'),function(b){
    b.addEventListener('click',function(){ setOpen(b.getAttribute('data-close'),false); });
  });
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape') return;
    var any=false; Object.keys(wins).forEach(function(k){ if(wins[k].classList.contains('on')){ any=true; setOpen(k,false); } });
    if(any) e.stopPropagation();
  },true);
  
  (function(){
    var all=Array.prototype.slice.call(document.querySelectorAll('.ref-win'));
    all.forEach(function(w){
      var head=w.querySelector('.ref-head'), st=null;
      head.addEventListener('pointerdown',function(e){
        if(window.innerWidth<=1100||e.target.closest('.ref-x')||e.button>0) return;
        var r=w.getBoundingClientRect();
        w.style.left=r.left+'px'; w.style.top=r.top+'px'; w.style.right='auto'; w.style.bottom='auto'; w.style.transform='none';
        st={dx:e.clientX-r.left,dy:e.clientY-r.top,id:e.pointerId};
        try{ head.setPointerCapture(e.pointerId); }catch(x){}
        e.preventDefault();
      });
      head.addEventListener('pointermove',function(e){
        if(!st) return;
        var x=e.clientX-st.dx, y=e.clientY-st.dy, mw=window.innerWidth-w.offsetWidth, mh=window.innerHeight-60;
        w.style.left=Math.max(0,Math.min(mw,x))+'px'; w.style.top=Math.max(0,Math.min(mh,y))+'px';
      });
      function end(){ st=null; }
      head.addEventListener('pointerup',end); head.addEventListener('pointercancel',end);
    });
    window.addEventListener('resize',function(){
      if(window.innerWidth<=1100) all.forEach(function(w){ w.style.left=w.style.top=w.style.right=w.style.bottom=w.style.transform=''; });
    });
  })();
  
  (function(){
    var dock=document.getElementById('refDock'), nav=document.getElementById('navRoot'), view=document.getElementById('ctqView'), root=document.documentElement;
    function place(){
      if(window.innerWidth>1100){ root.style.removeProperty('--ref-top'); root.style.removeProperty('--ref-wtop'); return; }
      var top=nav?nav.getBoundingClientRect().bottom:56;
      if(view&&view.classList.contains('on')){
        var f=document.getElementById('ctqFrame'); if(f) top=f.getBoundingClientRect().top;
      }
      top=Math.max(0,Math.round(top))+6;
      root.style.setProperty('--ref-top',top+'px');
      root.style.setProperty('--ref-wtop',(top+dock.offsetHeight+6)+'px');
    }
    place();
    window.addEventListener('resize',place);
    window.addEventListener('orientationchange',place);
    try{
      if(view) new MutationObserver(function(){ setTimeout(place,0); }).observe(view,{attributes:true,attributeFilter:['class','style']});
      if(window.ResizeObserver){ var ro=new ResizeObserver(place); if(nav) ro.observe(nav); var bar=view&&view.querySelector('.ctq-vbar'); if(bar) ro.observe(bar); }
    }catch(e){}
  })();
})();