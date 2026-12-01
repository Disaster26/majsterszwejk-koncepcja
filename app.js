(function(){
  var top=document.getElementById('top'),nav=document.getElementById('nav'),bg=document.getElementById('burger');
  function sc(){top.classList.toggle('scr',window.scrollY>40)}
  sc();window.addEventListener('scroll',sc,{passive:true});
  bg.addEventListener('click',function(){var o=nav.classList.toggle('open');top.classList.toggle('menu',o);bg.setAttribute('aria-expanded',o)});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');top.classList.remove('menu');bg.setAttribute('aria-expanded','false')}});
  // galeria: strzalki + przeciaganie mysza
  var g=document.getElementById('gal');
  function krok(d){var f=g.querySelector('figure');g.scrollBy({left:d*((f?f.offsetWidth:400)+16),behavior:'smooth'})}
  document.getElementById('gp').onclick=function(){krok(-1)};
  document.getElementById('gn').onclick=function(){krok(1)};
  var down=false,sx=0,sl=0;
  g.addEventListener('mousedown',function(e){down=true;sx=e.pageX;sl=g.scrollLeft;g.classList.add('drag')});
  window.addEventListener('mouseup',function(){if(down){down=false;g.classList.remove('drag')}});
  g.addEventListener('mousemove',function(e){if(!down)return;e.preventDefault();g.scrollLeft=sl-(e.pageX-sx)});
  g.addEventListener('keydown',function(e){if(e.key==='ArrowRight')krok(1);if(e.key==='ArrowLeft')krok(-1)});
  document.getElementById('form').addEventListener('submit',function(e){e.preventDefault();document.getElementById('info').style.display='block'});
  document.getElementById('rok').textContent=new Date().getFullYear();
})();
