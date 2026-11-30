
(function(){
  var root=document.documentElement;
  function saved(){try{return localStorage.getItem('ps-theme')}catch(e){return null}}
  var s=saved(); if(s==='dark'||s==='light') root.setAttribute('data-theme',s);
  function current(){var t=root.getAttribute('data-theme'); if(t) return t; return matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
  function label(b){b.textContent=current()==='dark'?'Light mode':'Dark mode'}
  document.querySelectorAll('.theme').forEach(function(b){label(b);b.addEventListener('click',function(){
    var n=current()==='dark'?'light':'dark'; root.setAttribute('data-theme',n);
    try{localStorage.setItem('ps-theme',n)}catch(e){} label(b);})});
  // project filters
  var fb=document.querySelectorAll('.filters button'), cards=document.querySelectorAll('.card[data-tags]'), empty=document.querySelector('.empty');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    var f=b.dataset.filter, shown=0;
    cards.forEach(function(c){var ok=f==='all'||c.dataset.tags.split(' ').indexOf(f)>=0; c.hidden=!ok; if(ok) shown++});
    if(empty) empty.hidden=shown>0;
  })});
  // copy bibtex
  document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){
    var el=document.getElementById(b.dataset.copy), txt=el.textContent;
    function sel(){var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r)}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){b.textContent='Copied'},function(){sel();b.textContent='Selected, press Ctrl+C'})}
    else{sel();b.textContent='Selected, press Ctrl+C'}
  })});
})();
