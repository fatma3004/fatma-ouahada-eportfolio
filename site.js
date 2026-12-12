(function(){
var root=document.getElementById('app'),io=null;
function q(s){return [].slice.call(root.querySelectorAll(s))}
var b=q('.burger')[0],n=q('header nav')[0];
if(b&&n)b.addEventListener('click',function(){b.setAttribute('aria-expanded',n.classList.toggle('show'))});
q('.tog').forEach(function(t){t.addEventListener('click',function(){var li=t.closest('li'),o=li.classList.toggle('open');t.setAttribute('aria-expanded',o)})});
var shots=q('.zoom');
if(shots.length){
var d=document.createElement('dialog'),i=0;d.setAttribute('aria-label','Enlarged photograph');
d.innerHTML='<img alt=""><div><button class="btn" data-s="-1">Previous</button><button class="btn" data-s="0">Close</button><button class="btn" data-s="1">Next</button></div>';
root.appendChild(d);
var show=function(k){i=(k+shots.length)%shots.length;var s=shots[i],im=s.querySelector('img'),m=d.querySelector('img');m.src=s.getAttribute('data-full')||im.src;m.alt=im.alt};
if(shots.length<2)[].forEach.call(d.querySelectorAll('[data-s="1"],[data-s="-1"]'),function(x){x.hidden=true});
shots.forEach(function(s,k){s.addEventListener('click',function(){show(k);d.showModal()})});
d.addEventListener('click',function(e){var s=e.target.dataset.s;if(e.target===d||s==='0')d.close();else if(s)show(i+Number(s))});
d.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
}
q('[data-print]').forEach(function(x){x.addEventListener('click',function(){window.print()})});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})});
q('.rise').forEach(function(x){if(x.getBoundingClientRect().top>innerHeight){io.observe(x)}else x.classList.add('in')});
root.classList.add('js');
}
document.addEventListener('keydown',function(e){if(e.key==='Escape')q('nav li.open').forEach(function(l){l.classList.remove('open')})});
})();
