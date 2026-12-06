try{(function(){
  var li=document.querySelectorAll('#steps li'),i=0;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){li.forEach(function(e){e.classList.add('on')});return;}
  setInterval(function(){
    i=(i+1)%(li.length+1);
    li.forEach(function(e,k){e.classList.toggle('on',k<Math.max(i,1)&&i!==0||k===0)});
  },1600);
})();}catch(err){console.error(err)}

try{(function(){
  document.documentElement.classList.add('js');
  var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bar=document.createElement('div');bar.className='bar';document.body.appendChild(bar);
  addEventListener('scroll',function(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%'},{passive:true});
  if(!rm){
    var words=['RAG pipelines','Django & FastAPI backends','AI document review systems','secure payment APIs'],w=0,c=0,del=false,el=document.getElementById('typed');
    (function tick(){var t=words[w];c+=del?-1:1;el.textContent=t.slice(0,c);var d=del?35:70;
      if(!del&&c===t.length){del=true;d=1600}else if(del&&c===0){del=false;w=(w+1)%words.length;d=300}
      setTimeout(tick,d)})();
  }
  var items=document.querySelectorAll('section h2,.about-grid>*,.facts li,.proj,.job,.skills>div,.edu>div,.contact .wrap>*');
  items.forEach(function(e,i){e.classList.add('reveal');e.style.setProperty('--d',((i%4)*0.08)+'s')});
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
  items.forEach(function(e){io.observe(e)});
  var links=[].slice.call(document.querySelectorAll('nav a[href^="#"]:not([href="#"])')),secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
  var so=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){links.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+x.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(function(s){if(s)so.observe(s)});
})();}catch(err){console.error(err)}

try{(function(){
  var toast=document.getElementById('toast'),tt;
  function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},3200)}
  document.querySelectorAll('[data-resume]').forEach(function(el){el.addEventListener('click',function(e){
    e.preventDefault();
    var a=document.createElement('a');a.href='assets/Ritik_Sharma_Resume.pdf';a.download='Ritik_Sharma_Resume.pdf';document.body.appendChild(a);a.click();a.remove();
    say('Resume downloading');
  })});
  // nav follows the section you scroll to, hover over, or reach at the bottom
  var links=[].slice.call(document.querySelectorAll('nav a[href^="#"]:not([href="#"])'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
  function setAct(id){links.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+id)});var cur=document.querySelector('nav a.act');if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:'nearest',inline:'nearest'})}
  secs.forEach(function(s){if(!s)return;s.addEventListener('mouseenter',function(){secs.forEach(function(x){x&&x.classList.remove('hov')});s.classList.add('hov');setAct(s.id)});s.addEventListener('mouseleave',function(){s.classList.remove('hov')})});
  addEventListener('scroll',function(){
    if(scrollY<200){links.forEach(function(a){a.classList.remove('act')});return}
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4){setAct('contact')}
  },{passive:true});
})();}catch(err){console.error(err)}

try{(function(){
  var rm=matchMedia("(prefers-reduced-motion: reduce)").matches,fine=matchMedia("(pointer:fine)").matches;
  // 1. headline letters
  var h=document.querySelector(".hero h1");
  if(h&&!rm){var s=h.textContent;h.classList.remove("rise");h.setAttribute("aria-label",s);h.innerHTML=s.split("").map(function(c,i){return c===" "?" ":'<span class="ch" aria-hidden="true" style="--i:'+i+'">'+c+"</span>"}).join("")}
  // free transforms after entrance so tilt works
  document.querySelectorAll(".rise").forEach(function(e){e.addEventListener("animationend",function(){e.classList.remove("rise")},{once:true})});
  // 2. spotlight glow on cards
  document.querySelectorAll(".proj,.card,.facts li,.skills>div").forEach(function(e){
    e.addEventListener("pointermove",function(ev){var r=e.getBoundingClientRect();e.style.setProperty("--mx",(ev.clientX-r.left)+"px");e.style.setProperty("--my",(ev.clientY-r.top)+"px")});
    e.addEventListener("pointerleave",function(){e.style.removeProperty("--mx");e.style.removeProperty("--my")});
  });
  if(rm||!fine){drawNet(true);return}
  // 3. tilt
  document.querySelectorAll(".pipe,.avatar").forEach(function(e){
    e.addEventListener("pointermove",function(ev){var r=e.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;e.style.transition="transform .08s";e.style.transform="perspective(700px) rotateY("+(x*14)+"deg) rotateX("+(-y*14)+"deg) scale(1.03)"});
    e.addEventListener("pointerleave",function(){e.style.transition="transform .5s";e.style.transform=""});
  });
  // 4. magnetic buttons
  document.querySelectorAll(".btn").forEach(function(e){
    e.addEventListener("pointermove",function(ev){var r=e.getBoundingClientRect();e.style.transform="translate("+((ev.clientX-r.left-r.width/2)*.18)+"px,"+((ev.clientY-r.top-r.height/2)*.3-3)+"px)"});
    e.addEventListener("pointerleave",function(){e.style.transform=""});
  });
  // 5. cursor halo
  var halo=document.getElementById("halo"),hx=-400,hy=-400,tx=-400,ty=-400;
  addEventListener("pointermove",function(ev){tx=ev.clientX-180;ty=ev.clientY-180;halo.style.opacity=1},{passive:true});
  (function f(){hx+=(tx-hx)*.12;hy+=(ty-hy)*.12;halo.style.transform="translate("+hx+"px,"+hy+"px)";requestAnimationFrame(f)})();
  drawNet(false);
  // 6. network canvas in hero
  function drawNet(still){
    var cv=document.getElementById("net");if(!cv)return;var cx=cv.getContext("2d"),W,H,N=[],m={x:-999,y:-999},col="37,99,235",vis=true,fr=0;
    function size(){var r=cv.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);var n=Math.round(Math.min(70,W*H/16000));N=[];for(var i=0;i<n;i++)N.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35})}
    function frame(){
      if(!still&&!vis){requestAnimationFrame(frame);return}
      if(fr++%90===0){var c=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();if(c[0]==="#"){col=parseInt(c.substr(1,2),16)+","+parseInt(c.substr(3,2),16)+","+parseInt(c.substr(5,2),16)}}
      cx.clearRect(0,0,W,H);
      N.forEach(function(a,i){if(!still){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1}
        cx.fillStyle="rgba("+col+",.55)";cx.beginPath();cx.arc(a.x,a.y,2,0,6.3);cx.fill();
        for(var j=i+1;j<N.length;j++){var b=N[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){cx.strokeStyle="rgba("+col+","+(.22*(1-d/120))+")";cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
        var dm=Math.hypot(a.x-m.x,a.y-m.y);if(dm<150){cx.strokeStyle="rgba("+col+","+(.5*(1-dm/150))+")";cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(m.x,m.y);cx.stroke();if(!still){a.x+=(a.x-m.x)*.004;a.y+=(a.y-m.y)*.004}}});
      if(!still)requestAnimationFrame(frame);
    }
    size();addEventListener("resize",size);frame();
    if(!still){cv.parentNode.addEventListener("pointermove",function(e){var r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});cv.parentNode.addEventListener("pointerleave",function(){m.x=m.y=-999});new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(cv)}
  }
})();}catch(err){console.error(err)}
