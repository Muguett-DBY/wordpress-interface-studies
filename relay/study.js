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
const zones=all('[data-region]'),tabs=all('[data-zone]')
function switchZone(hash){
 const active=zones.some(el=>el.dataset.region===hash)?hash:'ny'
 for(const el of zones){
  el.closest('.place').hidden=el.dataset.region!==active
  const time=new Date(),clock=el.querySelector('time')
  clock.dateTime=time.toISOString()
  clock.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:el.dataset.tz,weekday:'short',hour:'2-digit',minute:'2-digit',timeZoneName:'short'}).format(time)
 }
 for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.zone===active))
}
if(zones.length){
 const show=()=>switchZone(location.hash.slice(1))
 for(const tab of tabs)tab.addEventListener('click',()=>{location.hash=tab.dataset.zone;show()})
 window.addEventListener('hashchange',show)
 show()
 setInterval(show,30000)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)show()})
}
const dlg=$('#config')
if(!dlg)return
let cycle='month',plan=null,monthlyPrice=0
const price=(d,y)=>Number(d)*(y ? 0.8 : 1)
const fmt=v=>'$'+v.toLocaleString('en-US',{maximumFractionDigits:2})
const cycleButtons=all('[data-cycle]')
function priceCards(c){
 cycle=c
 const annual=c==='year'
 for(const b of cycleButtons)b.setAttribute('aria-pressed',String(b.dataset.cycle===c))
 for(const item of all('.cost')){
  const v=price(item.dataset.month,annual)
  item.querySelector('.money').textContent=fmt(v)
  item.nextElementSibling.textContent=annual?fmt(v*12)+' billed yearly':'Billed monthly'
 }
}
cycleButtons.forEach(b=>b.addEventListener('click',()=>priceCards(b.dataset.cycle)))
const region=new URLSearchParams(location.search).get('region')
const place=$('#place'),term=$('#term')
const regionMap=new Map([['ny','New York'],['ld','London'],['tk','Tokyo']])
if(regionMap.has(region)){
 place.value=regionMap.get(region)
 $('.smallprint p').textContent='Region selected: '+place.value+'. You can change the region at configuration. Prices shown in USD.'
}
function update(){
 const annual=term.value==='year'
 const due=price(monthlyPrice,annual)*(annual?12:1)
 $('#chosen').textContent=plan+' / '+place.value
 $('#total').textContent=fmt(due)+(annual?' per year':' per month')
 $('.feedback').textContent=''
}
for(const b of all('[data-package]')){
 b.addEventListener('click',()=>{
   plan=b.dataset.package;monthlyPrice=Number(b.dataset.month);term.value=cycle
   $('#package-spec').textContent=[...b.closest('.offer').querySelectorAll('dd')].map(n=>n.textContent).join(' · ')
   update();dlg.showModal()
 })
}
for(const s of [term,place])s.addEventListener('change',update)
dlg.addEventListener('click',e=>{
 if(e.target!==dlg)return
 const r=dlg.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()
})
$('#save').addEventListener('click',()=>saveFile('Relay-Nine-'+plan+'.txt',[
 'RELAY NINE / SAMPLE CONFIGURATION','',plan+' plan',place.value,$('#package-spec').textContent,
 'USD '+$('#total').textContent,term.value==='year'?'Includes 20% annual discount.':'Billed monthly.',
 '','Illustrative figures only. No order, payment or provisioning.'
]))
priceCards('month')
})()
