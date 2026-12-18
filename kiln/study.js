(()=>{
'use strict'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const nav=$('#nav'),toggle=$('.toggle')
function menu(on){toggle.setAttribute('aria-expanded',String(on));nav.classList.toggle('is-open',on)}
toggle.addEventListener('click',()=>menu(!nav.classList.contains('is-open')))
nav.addEventListener('click',()=>menu(false))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){menu(false);toggle.focus()}})
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.topbar'))menu(false)})
document.addEventListener('focusin',e=>{if(!e.target.closest('.topbar'))menu(false)})
function saveFile(name,lines){
 const file=new Blob([lines.join('\r\n')+'\r\n'],{type:'text/plain;charset=utf-8'})
 const href=URL.createObjectURL(file),a=document.createElement('a')
 a.href=href;a.download=name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(href),3000)
 $('.feedback').textContent='Download requested. Check the downloads list in your browser.'
}
const form=$('#calc')
const frames=$('#frames'),seconds=$('#seconds'),nodes=$('#nodes')
const tokens=all('[data-preset]'),secs=v=>v.toLocaleString('en-US',{maximumFractionDigits:1})
const usd=v=>v>0&&v<.005?'<$0.01':v.toLocaleString('en-US',{style:'currency',currency:'USD'})
let summary
function duration(t){
  let tenths=Math.round(t*10)
  const days=Math.floor(tenths/864000)
  tenths%=864000
  const h=Math.floor(tenths/36000)
  tenths%=36000
  const m=Math.floor(tenths/600)
  const s=(tenths%600)/10
  return [[days,'d'],[h,'h'],[m,'m'],[s,'s']].filter(([n])=>n>0).map(([n,u])=>secs(n)+u).join(' ')
}
function display(node,str){
 node.textContent=str
 node.classList.toggle('long',str.length>9)
}
function compute(){
 const n=frames.valueAsNumber,t=seconds.valueAsNumber,p=nodes.valueAsNumber
 const okN=frames.validity.valid&&Number.isInteger(n)&&n>=1&&n<=100000
 const okT=seconds.validity.valid&&t>=0.1&&t<=86400
 const error=!okN?'Enter a whole number of frames from 1 to 100,000.':!okT?'Use 0.1 to 86,400 seconds in steps of 0.1.':''
 frames.setAttribute('aria-invalid',String(!okN))
 seconds.setAttribute('aria-invalid',String(!okT))
 $('#nodecount').textContent=p
 $('.feedback').textContent=''
 $('#calc-msg').textContent=error
 tokens.forEach(b=>b.setAttribute('aria-pressed',String(n===Number(b.dataset.preset)&&okN)))
 $('#brief').disabled=!!error
 if(error){
  display($('#estimate'),'—')
  display($('#duration'),'—')
  $('#maths').textContent='Correct the values to recalculate.'
  summary=null
  return
 }
 // Charge for occupied GPU seconds. Each worker can only process whole frames.
 const units=Math.round(t*10),hours=n*units/36000
 const time=duration(Math.ceil(n/p)*units/10),cost=usd(hours*3)
 const equation=secs(n)+' frames × '+secs(t)+' s = '+(hours<.005?hours.toFixed(6):hours.toFixed(2))+' GPU hours at $3.00 per hour.'
 display($('#estimate'),cost)
 display($('#duration'),time)
 $('#maths').textContent=equation
 summary=['KILN / ANIMATION ESTIMATE','',equation,'Workers: '+p,'Rounds: '+Math.ceil(n/p),'Render time: '+time,'Cost in USD: '+cost,'','A demo estimate based on busy GPU time. No queue, storage or transfer fees.']
}
function preset(q){frames.value=q;compute()}
for(const item of tokens)item.addEventListener('click',()=>preset(item.dataset.preset))
form.addEventListener('input',compute)
form.addEventListener('change',compute)
form.addEventListener('reset',()=>setTimeout(compute,0))
form.addEventListener('submit',e=>e.preventDefault())
$('#brief').addEventListener('click',()=>{if(summary)saveFile('Kiln-shoot-estimate.txt',summary)})
$('.use-frames a').addEventListener('click',()=>preset(144))
const movie=$('video')
if('IntersectionObserver' in window)new IntersectionObserver(([item])=>{if(!item.isIntersecting)movie.pause()}).observe(movie)
compute()
})()
