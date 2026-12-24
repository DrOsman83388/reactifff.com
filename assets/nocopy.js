
(function(){
  var G='https://reactifff.com';
  function fld(e){var t=e.target;if(!t||!t.nodeName)return false;var n=t.nodeName;return n==='INPUT'||n==='TEXTAREA'||t.isContentEditable===true;}
  ['copy','cut','dragstart','selectstart','contextmenu'].forEach(function(ev){
    document.addEventListener(ev,function(e){
      if(fld(e))return;
      e.preventDefault();
      if(ev==='copy'||ev==='cut'){try{var st='';try{st=String(window.getSelection()||'');}catch(q){}e.clipboardData.setData('text/plain',(st?st+'\n\n':'')+'Source: Dr Osman (https://reactifff.com/drosmann) \u00a9 2026');}catch(x){}}
    },true);
  });
  document.addEventListener('keydown',function(e){
    var k=(e.key||'').toLowerCase(),c=e.ctrlKey||e.metaKey;
    var bad=e.key==='F12'||e.key==='PrintScreen'||
      (c&&['u','s','p'].indexOf(k)>-1)||
      (c&&e.shiftKey&&['i','j','c'].indexOf(k)>-1)||
      (c&&!fld(e)&&['c','x','a'].indexOf(k)>-1);
    if(bad){e.preventDefault();e.stopPropagation();}
  },true);
  document.addEventListener('selectionchange',function(){
    var a=document.activeElement;
    if(a&&(a.nodeName==='INPUT'||a.nodeName==='TEXTAREA'||a.isContentEditable))return;
    var s=window.getSelection&&window.getSelection();
    if(s&&!s.isCollapsed)s.removeAllRanges();
  });
  document.addEventListener('dragstart',function(e){e.preventDefault();},true);
})();