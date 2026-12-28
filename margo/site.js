"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];let lang="de";
try{const s=sessionStorage.getItem("margo-site-lang"),q=new URLSearchParams(location.search).get("l");lang=[q,s].find(x=>x==="ro"||x==="de")||"de"}catch(e){}
$$("[data-ro]").forEach(e=>e.dataset.de=e.textContent);
function show(){document.documentElement.lang=lang;$$("[data-ro]").forEach(e=>e.textContent=e.dataset[lang]);$$("[data-l]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));demo()}
$$("[data-l]").forEach(b=>b.onclick=()=>{lang=b.dataset.l;try{sessionStorage.setItem("margo-site-lang",lang)}catch(e){}show()});
// Spieß: 40 kg entnommen, Soll = Kebaps x 150 g, Toleranz 10 %
function demo(){if(!$("#pan"))return;const n=+$("#so").value,l=+$("#le").value,f=(x,d=1)=>x.toLocaleString(lang==="ro"?"ro-RO":"de-AT",{maximumFractionDigits:d}),soll=n*.15,ist=40-l,d=ist-soll,p=d/soll*100,ok=Math.abs(p)<=10,s=(d>0?"+":"\u2212")+f(Math.abs(d))+" kg ("+(d>0?"+":"\u2212")+f(Math.abs(p),0)+" %)";
$("#oso").textContent=n;$("#ole").textContent=f(l)+" kg";$("#pan").dataset.m=ok?"ok":"bad";const R=lang==="ro";
$("#ver").textContent=(ok?(R?"\u00cen regul\u0103: ":"In Ordnung: "):d>0?(R?"Consum prea mare: ":"Verbrauch zu hoch: "):(R?"Consum prea mic: ":"Verbrauch zu niedrig: "))+s;
$("#det").textContent=R?`Trebuia ${f(soll)} kg, s-au consumat ${f(ist)} kg din 40 kg scoase. Marj\u0103: 10 %.`:`Soll ${f(soll)} kg, verbraucht ${f(ist)} kg von 40 kg Entnahme. Toleranz: 10 %.`;
const k=.2+.8*Math.sqrt(l/16);let h="";for(let i=0;i<20;i++){const y=62+i*19.5,w=(132-i*2.6+(i*37%11)-5)*k;h+=`<rect x="${(170-w).toFixed(1)}" y="${y}" width="${(2*w).toFixed(1)}" height="21" rx="9" fill="url(#h)"/><rect x="${(170-w*.8).toFixed(1)}" y="${y+17}" width="${(1.6*w).toFixed(1)}" height="3" rx="1.5" fill="#5d1a0d" opacity=".55"/>`}$("#meat").innerHTML=h}
["#so","#le"].forEach(s=>$(s)&&$(s).addEventListener("input",demo));
const tb=$$("[role=tab]");function pick(i,fo){tb.forEach((b,j)=>{b.setAttribute("aria-selected",i===j);b.tabIndex=i===j?0:-1;$("#p"+j).hidden=i!==j});if(fo)tb[i].focus()}
tb.forEach((b,i)=>{b.onclick=()=>pick(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick((i+d+tb.length)%tb.length,1)}}});
if($("#fo"))$("#fo").addEventListener("submit",e=>{e.preventDefault();$("#fs").textContent=lang==="ro"?"Nu s-a trimis nimic: \u00eenscrierea nu e pornit\u0103 \u00eenc\u0103. Po\u021bi folosi aplica\u021bia direct.":"Es wurde nichts gesendet: Die Anmeldung ist noch nicht aktiv. Die App k\u00f6nnen Sie direkt nutzen."});
const cur=$(".tabs [aria-current]");if(cur)cur.parentNode.scrollLeft=cur.offsetLeft-60;show();