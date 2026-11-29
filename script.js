(function(){
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
// loader
var c=document.getElementById("count"),L=document.getElementById("loader"),v=0;
document.body.style.overflow="hidden";
function end(){L.classList.add("done");document.body.style.overflow="";}
if(reduce){end();}else{var t=setInterval(function(){v+=Math.ceil(Math.random()*6);if(v>=100){v=100;clearInterval(t);setTimeout(end,350)}c.textContent=v},40);}
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
// card tilt
document.querySelectorAll(".tiltable").forEach(function(el){
el.addEventListener("mousemove",function(e){if(reduce)return;var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform="rotateY("+x*10+"deg) rotateX("+(-y*10)+"deg)"});
el.addEventListener("mouseleave",function(){el.style.transform=""});});
// particles
var cv=document.getElementById("fx"),cx=cv.getContext("2d"),P=[],W,H;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight}
size();addEventListener("resize",size);
for(var i=0;i<60;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.5,s:Math.random()*.4+.1,a:Math.random()*.6+.2});
function draw(){cx.clearRect(0,0,W,H);P.forEach(function(p){p.y-=p.s;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fillStyle="rgba(255,77,94,"+p.a+")";cx.fill()});if(!reduce)requestAnimationFrame(draw)}
draw();
// form -> mailto
document.getElementById("cf").addEventListener("submit",function(ev){ev.preventDefault();
var n=document.getElementById("n").value,e=document.getElementById("e").value,m=document.getElementById("m").value;
location.href="mailto:vasanthkumar0739@gmail.com?subject="+encodeURIComponent("Portfolio message from "+n)+"&body="+encodeURIComponent(m+"\n\n"+n+" ("+e+")");});
})();
