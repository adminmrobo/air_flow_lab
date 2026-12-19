/* 공기 흐름 연구실 공통 스크립트 */
(function(){
const CH=[['index.html','목차'],['ch01.html','1 드론'],['ch02.html','2 끈적함'],['ch03.html','3 날개'],['ch04.html','4 공변미분'],['ch05.html','5 AI'],['ch06.html','6 추적전'],['app.html','응용'],['loop.html','부록']];
const NAME={doc:'박사',asst:'조수 하루',fly:'초파리 연구원',robo:'주판봇',sia:'인턴 시아',moa:'인턴 모아',x1:'미공개 X1',x2:'미공개 X2',x3:'미공개 X3'};
const here=(location.pathname.split('/').pop()||'index.html');
const LAB=window.LAB={CH,NAME};
LAB.fmt=n=>Number((+n).toPrecision(2)).toLocaleString('ko-KR',{maximumFractionDigits:6});
LAB.fill=function(root){(root||document).querySelectorAll('img[data-who][data-mood]').forEach(i=>{const S=window.SPRITE||{};const s=S[i.dataset.who+'_'+i.dataset.mood]||S[i.dataset.who+'_'+(i.dataset.who[0]==='x'?'hint':'smile')];if(s&&i.src!==s)i.src=s})};
LAB.set=function(img,who,mood){img.dataset.who=who;img.dataset.mood=mood;LAB.fill(img.parentNode)};
LAB.esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
LAB.sayHTML=(who,mood,html)=>'<div class="say" data-who="'+who+'"><img class="who" data-who="'+who+'" data-mood="'+mood+'" alt="" aria-hidden="true"><div><span class="name">'+NAME[who]+'</span>'+html+'</div></div>';
LAB.talk=function(sel,lines){const el=typeof sel==='string'?document.querySelector(sel):sel;if(!el)return;el.classList.add('talk');el.innerHTML=lines.map(l=>LAB.sayHTML(l[0],l[1],l[2])).join('');LAB.fill(el)};
LAB.quiz=function(sel,z){const el=document.querySelector(sel);if(!el)return;el.classList.add('quiz');
 el.innerHTML='<div class="q">확인 퀴즈 · '+z.q+'</div><div class="opts">'+z.o.map((o,i)=>'<button class="bt" data-k="'+i+'">'+o+'</button>').join('')+'</div><div class="fb" aria-live="polite"></div>';
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k;el.querySelectorAll('.bt').forEach(x=>x.classList.toggle('on',x===b));
  el.querySelector('.fb').innerHTML=(k===z.a?'<span class="ok">맞아요.</span> ':'<span class="no">다시 생각해 봐요.</span> 처음엔 다들 여기서 오래 봅니다. ')+z.why})};
LAB.mission=function(sel,items){const el=document.querySelector(sel);el.classList.add('mission');el.innerHTML=items.map((t,i)=>'<div data-m="'+i+'">'+t+'</div>').join('');return i=>{const d=el.querySelector('[data-m="'+i+'"]');if(d&&!d.classList.contains('done')){d.classList.add('done');return true}return false}};
LAB.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// 캔버스 크기 맞추기
LAB.fit=function(cv){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);return {g,w:r.width,h:r.height}};
LAB.loop=function(fn){let last=performance.now(),acc=0;function f(t){requestAnimationFrame(f);const dt=Math.min(.05,(t-last)/1000);last=t;if(LAB.reduced){acc+=dt;if(acc<.8)return;acc=0}fn(LAB.reduced?.05:dt,t/1000)}requestAnimationFrame(f)};

LAB.seen=function(){try{return JSON.parse(localStorage.getItem('afl_seen')||'[]')}catch(e){return[]}};
LAB.unsee=function(){try{localStorage.removeItem('afl_seen')}catch(e){}};
function build(){
 try{const s=LAB.seen();if(here!=='index.html'&&!s.includes(here)){s.push(here);localStorage.setItem('afl_seen',JSON.stringify(s))}}catch(e){}
 const nav=document.createElement('nav');nav.className='top';nav.setAttribute('aria-label','장 목차');
 nav.innerHTML='<div class="wrap"><b>공기 흐름 연구실</b>'+CH.map(c=>'<a href="'+c[0]+'"'+(c[0]===here?' class="on" aria-current="page"':'')+'>'+c[1]+'</a>').join('')+'</div><div id="prog"></div>';
 document.body.prepend(nav);
 const i=CH.findIndex(c=>c[0]===here);
 const cn=document.querySelector('.chnav');
 if(cn&&i>=0){cn.innerHTML=(i>0?'<a href="'+CH[i-1][0]+'">← '+CH[i-1][1]+'</a>':'<span></span>')+(i<CH.length-1?'<a href="'+CH[i+1][0]+'">'+CH[i+1][1]+' →</a>':'')}
 const ft=document.createElement('footer');ft.innerHTML='<div class="wrap">글 · 안상선 (<a href="https://adminmrobo.github.io/who_am_i/who_am_i.html">소개</a>) · (주)M-Robo 대표 · 캐릭터 이름·설정·그림 저작권 안상선 · 장면은 설명을 위해 직접 만든 모형이며 실제 유체 계산 결과가 아닙니다.</div>';
 document.body.appendChild(ft);
 addEventListener('scroll',()=>{const h=document.documentElement,p=document.getElementById('prog');if(p)p.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
 LAB.fill();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
