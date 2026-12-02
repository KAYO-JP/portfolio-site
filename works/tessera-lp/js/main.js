(function(){
  var els=document.querySelectorAll('.reveal');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});}
  else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(e){io.observe(e)});
  }
  var f=document.getElementById('form'),m=document.getElementById('formMsg');
  if(f){f.addEventListener('submit',function(ev){
    ev.preventDefault();
    var bad=false;
    f.querySelectorAll('input').forEach(function(i){
      var ok=i.value.trim()!==''&&(i.type!=='email'||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value));
      i.setAttribute('aria-invalid',ok?'false':'true');if(!ok)bad=true;
    });
    m.className='form-msg'+(bad?' err':'');
    m.textContent=bad?'未入力、または形式が正しくない項目があります。':'ありがとうございます。（デモのため、送信は行われません）';
  });}
})();
