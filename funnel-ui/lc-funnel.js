/* LearnersCare funnel UI v1. Injects header, footer, sticky mobile CTA, progress bar; adds scroll reveal, counters, toggles, plan pick. */
(function(){
var B=document.body,D=B.dataset,LOGO='https://learnerscare.com/wp-content/uploads/2026/12/lc-favicon-v2-512-300x300.png';
function el(h){var t=document.createElement('div');t.innerHTML=h.trim();return t.firstChild}
var app=D.app||'',cta=D.cta||'#reserve',ctat=D.ctat||'Reserve Early Access',home='https://learnerscare.com/';
var bar=el('<div class="pbar"></div>');B.insertBefore(bar,B.firstChild);
if(D.ann){B.insertBefore(el('<div class="ann">'+D.ann+'</div>'),bar.nextSibling)}
var mn=D.menu?'<nav>'+D.menu.split('|').map(function(x){var q=x.split('~');return '<a href="'+q[1]+'">'+q[0]+'</a>'}).join('')+'</nav>':'';var hd=el('<header class="hd"><div class="w"><a class="logo" href="'+home+'"><img src="'+LOGO+'" alt="LearnersCare"><span>Learners<b>Care</b></span>'+(app?'<small>'+app+'</small>':'')+'</a>'+mn+(D.nocta?'':'<a class="cta-s" href="'+cta+'">'+ctat+'</a>')+'</div></header>');
var ref=B.querySelector('.ann')||bar;B.insertBefore(hd,ref.nextSibling);
var ft=el('<footer class="ft"><div class="w"><div><a class="logo" href="'+home+'" style="display:inline-flex;margin-bottom:14px"><img src="'+LOGO+'" alt="LearnersCare"><span>Learners<b>Care</b></span></a><p>Practical online courses, learning software and digital products.</p><p style="margin-top:12px">LearnersCare Inc.<br>5900 Balcones Drive, Suite 100<br>Austin, TX 78731, USA<br>+1 512-678-0333</p></div><div><h4>Explore</h4><a href="'+home+'">learnerscare.com</a><a href="'+home+'software/">Software</a><a href="'+home+'software/pricing/">Pricing</a></div><div><h4>Help</h4><a href="mailto:support@learnerscare.com">support@learnerscare.com</a><a href="'+home+'privacy-policy/">Privacy policy</a><a href="'+home+'terms-of-service/">Terms of service</a><a href="'+home+'refund-policy/">Refund policy</a></div><div class="cp">&copy; 2026 LearnersCare Inc. All rights reserved.</div></div></footer>');
B.appendChild(ft);
if(!D.nocta){B.appendChild(el('<div class="stk"><a class="btn full" href="'+cta+'">'+ctat+'</a></div>'))}
/* progress bar */
function pg(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;bar.style.width=(m>0?h.scrollTop/m*100:0)+'%'}
addEventListener('scroll',pg,{passive:true});pg();
/* reveal with stagger */
var rv=[].slice.call(document.querySelectorAll('.rv'));
function show(n){n.classList.add('in')}
if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var n=e.target,sib=[].indexOf.call(n.parentNode.children,n);n.style.transitionDelay=Math.min(sib,5)*90+'ms';show(n);o.unobserve(n)}})},{threshold:.12});rv.forEach(function(n){o.observe(n)});setTimeout(function(){rv.forEach(show)},6000)}else{rv.forEach(show)}
/* counters */
[].forEach.call(document.querySelectorAll('[data-count]'),function(n){var t=+n.dataset.count,pre=n.dataset.pre||'',suf=n.dataset.suf||'',done=false;function run(){if(done)return;done=true;var s=null;function f(ts){s=s||ts;var p=Math.min((ts-s)/1200,1);n.textContent=pre+Math.round(t*p).toLocaleString()+suf;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
if('IntersectionObserver' in window){new IntersectionObserver(function(es,ob){if(es[0].isIntersecting){run();ob.disconnect()}}).observe(n)}else run()});
/* toggles: .tog button[data-show="#id"] */
[].forEach.call(document.querySelectorAll('.tog'),function(t){var bs=t.querySelectorAll('button');[].forEach.call(bs,function(b){b.addEventListener('click',function(){[].forEach.call(bs,function(x){x.classList.remove('on');var p=document.querySelector(x.dataset.show);if(p)p.classList.remove('show');var f=document.querySelector(x.dataset.note);if(f)f.style.display='none'});b.classList.add('on');var p=document.querySelector(b.dataset.show);if(p)p.classList.add('show');var f=document.querySelector(b.dataset.note);if(f)f.style.display=''})})});
/* plan pick: a.pick[data-p][data-s] fills #pl and #sr */
[].forEach.call(document.querySelectorAll('a.pick'),function(a){a.addEventListener('click',function(){var p=document.getElementById('pl'),s=document.getElementById('sr');if(p&&a.dataset.p)p.value=a.dataset.p;if(s&&a.dataset.s)s.value=a.dataset.s})});
/* light parallax on floating chips */
var ch=[].slice.call(document.querySelectorAll('[data-par]'));if(ch.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches){addEventListener('scroll',function(){var y=scrollY;ch.forEach(function(c){c.style.transform='translateY('+(y*(+c.dataset.par))+'px)'})},{passive:true})}
/* hero video: <div class="media" data-video="URL" data-poster="URL"> */
[].forEach.call(document.querySelectorAll('.media[data-video]'),function(m){var v=document.createElement('video');v.src=m.dataset.video;v.poster=m.dataset.poster||'';v.controls=true;v.playsInline=true;v.preload='metadata';m.appendChild(v);var p=m.querySelector('.play');if(p)p.style.display='none';var i=m.querySelector('img');if(i)i.style.display='none'});
})();
