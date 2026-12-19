const $=s=>document.querySelector(s);
function clock(){$('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Africa/Addis_Ababa',hour:'2-digit',minute:'2-digit'})+' EAT'}
clock();setInterval(clock,15000);
$('.band div').innerHTML='<span>　 MOBILE APPS　 ✳　 WEB PLATFORMS　 ✳　 BACKEND SERVICES　 ✳　 OFFLINE ACCESS　 ✳　 LOCAL PAYMENTS　 ✳　 </span>'.repeat(6);
const answers={21:'21 is divisible by 3 and 7. Try again.',23:'Correct! Only 1 and 23 divide it evenly.',27:'27 is 3 × 9. Try another number.'};
document.querySelectorAll('.choices button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.choices button').forEach(el=>el.setAttribute('aria-pressed',el===b));
 $('#answer').textContent=answers[b.textContent]
});
$('#slider').oninput=e=>{$('#minutes').value=e.target.value;$('#price').textContent=e.target.value/15*20+' ETB'};
const canvas=$('canvas'),ctx=canvas.getContext('2d'),tau=Math.PI*2;
let t=0,last=0,dx=0,dy=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function resize(){canvas.width=canvas.height=Math.round(canvas.clientWidth*Math.min(2,devicePixelRatio));draw()}
function draw(){
 const c=ctx,k=canvas.width/560;
 c.setTransform(k,0,0,k,canvas.width/2,canvas.height/2);c.clearRect(-280,-280,560,560);
 function line(color,width,fn){c.beginPath();fn();c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 function circle(x,y,r,col){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()}
 for(let i=0;i<82;i++)circle(Math.sin(i*43.7)*247,Math.sin(i*14.6)*231,.75,'rgba(195,170,255,'+(.24+.19*Math.sin(i+t))+')')
 line('#65548b88',.9,()=>c.arc(0,0,222,0,tau));
 for(let i=0;i<4;i++){c.rotate(tau/4);line('#c6ff3380',1,()=>{c.moveTo(210,0);c.lineTo(258,0)})}
 for(let i=0;i<3;i++){
  const a=[-.52,.76,-1.13][i]+Math.sin(t*.27+i)*.075+dx*.14;
  const col=['#b394ff','#cbff35','#9270fc'][i];
  const r=[228,217,226][i],h=[99,79,152][i]+dy*16;
  c.save();c.rotate(a);line(col+'95',1,()=>c.ellipse(0,0,r,h,0,0,tau));
  let u=t*[.42,-.51,.32][i]+[2.9,4.8,1][i];
  for(let j=0;j<25;j++){let v=u-j*.011*(i===1?-1:1);c.globalAlpha=(1-j/25)*.48;circle(r*Math.cos(v),h*Math.sin(v),1.6,col)}
  c.globalAlpha=1;c.shadowBlur=18*k;c.shadowColor=col;circle(r*Math.cos(u),h*Math.sin(u),i===1?6:4,i===1?col:'#e6ff9c');c.restore()
 }
 for(let j=0;j<7;j++)line(j?'#b197ff24':'#c6ff33',j?1:2,()=>{for(let x=-221;x<=221;x++)c.lineTo(x,84*Math.sin(x/48+t*.7+j*.07)*Math.cos(x/340)+j*3)});
}
function frame(now){if(!paused){t+=Math.min((now-last)/1000,.05);draw();requestAnimationFrame(frame)}last=now}
function state(){document.documentElement.classList.toggle('paused',paused);$('#motion').innerHTML='<i></i> '+(paused?'Play motion':'Pause motion');if(!paused)requestAnimationFrame(frame)}
$('#motion').onclick=()=>{paused=!paused;state()};
canvas.onpointermove=e=>{dx=e.offsetX/canvas.clientWidth-.5;dy=e.offsetY/canvas.clientHeight-.5};
canvas.onpointerleave=()=>{dx=dy=0};
window.addEventListener('resize',resize);resize();state();
