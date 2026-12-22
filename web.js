const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
const base=document.body.dataset.base,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(hover:none)').matches;
// previas mudas: al pasar el mouse en compu, al quedar a la vista en celular
const on=v=>{if(!v||calm)return;v.dataset.want=1;if(!v.src)v.src=v.dataset.src;v.play().then(()=>{if(v.dataset.want)v.classList.add('on');else v.pause()}).catch(()=>{})};
const off=v=>{if(!v)return;delete v.dataset.want;v.classList.remove('on');v.pause()};
const seen=new IntersectionObserver(es=>es.forEach(e=>(e.isIntersecting?on:off)($('video',e.target))),{threshold:.6});
$$('.card').forEach(c=>{const v=$('video',c);if(touch)seen.observe(c);else{c.onmouseenter=c.onfocus=()=>on(v);c.onmouseleave=c.onblur=()=>off(v)}});
const reel=$('.reel');new IntersectionObserver(es=>es.forEach(e=>(e.isIntersecting?on:off)($('video',reel))),{threshold:.25}).observe(reel);
// el showreel se endereza al bajar
if(!calm){let q=0;const tilt=()=>{q=0;const r=reel.parentNode.getBoundingClientRect(),k=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.75)));reel.style.setProperty('--rx',16*(1-k)+'deg');reel.style.setProperty('--sc',.95+.05*k)};addEventListener('scroll',()=>{q||(q=requestAnimationFrame(tilt))},{passive:true});addEventListener('resize',tilt);tilt()}
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.disconnect()}}),{threshold:.35}).observe($('.idea'));
// filtros
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;$$('#grid .card').forEach(c=>c.hidden=f!=='all'&&!c.dataset.t.split(' ').includes(f));$('.nextup').hidden=f!=='all'});
// reproductor
const dlg=$('#dlg'),pv=$('video',dlg);let list=[],cur=0;
const show=i=>{cur=(i+list.length)%list.length;const d=list[cur].dataset;dlg.style.setProperty('--r',list[cur].closest('#grid')?9/16:16/9);$('#dn').textContent=d.n;$('#dc').textContent=d.c;pv.poster=base+'img/'+d.v+'.webp';pv.src=base+'video/'+d.v+'.mp4';pv.play().catch(()=>{})};
$$('[data-v]').forEach(b=>b.onclick=()=>{const g=b.closest('.grid,.grid2');list=g?$$('.card:not([hidden])',g):[b];$$('[data-go]').forEach(x=>x.hidden=list.length<2);off($('video',reel));dlg.showModal();document.body.style.overflow='hidden';show(list.indexOf(b))});
$$('[data-go]').forEach(b=>b.onclick=()=>show(cur+ +b.dataset.go));$('[data-x]').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=()=>{if(dlg.open)return;pv.pause();pv.removeAttribute('src');pv.load();document.body.style.overflow=''};
dlg.onkeydown=e=>{if(e.target===pv||list.length<2)return;if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)};
