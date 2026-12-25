/* Progressive enhancement: the original complete HTML remains visible if a script fails. */
(function(){
'use strict';
const model=window.RSContentModel;
if(!model||!window.RS_CONTENT)return;
let data;
try{data=model.normalize(window.RS_CONTENT);const issues=model.errors(data);if(issues.length)throw Error(issues.join('; '));}
catch(error){console.warn('RS content could not load; showing the original page.',error.message);return;}
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const get=key=>key.split('.').reduce((v,k)=>v?.[k],data);
const visible=rows=>rows.filter(r=>r.status!=='Hidden');
const setLink=(a,href,email=false)=>{
 const safe=email?(model.validEmail(href)?'mailto:'+href:''):model.safeLink(href);
 if(!safe){a.hidden=true;return false;}
 a.href=safe;a.hidden=false;return true;
};
function appendLink(parent,r){
 const href=model.safeLink(r.link);
 if(href){const a=el('a','',r.linkLabel?.trim()||'Explore ↗');a.href=href;parent.append(a);}
}
function addImage(parent,r,cls='rs-card-img'){
 const src=model.safeImage(r.image);if(!src)return false;
 const img=el('img',cls);img.src=src;img.alt=r.title||'';img.loading='lazy';img.decoding='async';
 img.addEventListener('error',()=>{img.hidden=true;});parent.append(img);return true;
}
function chip(r){
 return el('span','chip'+(r.status==='Browser demo'?'':' planned'),r.status);
}
const listBuilders={
 domains:rows=>rows.map(r=>el('span','',r.title)),
 services:rows=>visible(rows).map(r=>{
  const a=el('article','card');
  if(!addImage(a,r))a.append(el('div','mark',r.mark||'RS'));
  if(r.status!=='Exploration')a.append(chip(r));
  a.append(el('h3','',r.title),el('p','',r.description));
  const bullets=r.bullets.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  if(bullets.length){const ul=el('ul');bullets.forEach(b=>ul.append(el('li','',b)));a.append(ul);}
  appendLink(a,r);return a;
 }),
 products:rows=>visible(rows).map(r=>{
  const a=el('article','product');if(r.anchor)a.id=r.anchor.trim();
  const art=el('div','product-art');
  if(!addImage(art,r,'rs-product-img')){
   const mini=el('div','mini');
   const presets={TestLab:['TestLab report','CSV → analysis','Calculated metrics · reviewed outputs'],PowerLab:['PowerLab · converter','25% duty','Buck / boost · inductor & capacitor'],Solar:['Solar Estimator','kWh → kWp','Preliminary energy-based sizing']};
   const preset=presets[r.artwork]||[r.title,r.status,''];
   mini.append(el('strong','',preset[0]),el('div','mini-num',preset[1]));
   if(r.artwork==='PowerLab')mini.append(el('div','line'));
   else{const bar=el('div','bar');bar.style.width=r.artwork==='Solar'?'74%':'88%';if(r.artwork==='Solar')bar.style.background='#dabd62';mini.append(bar);if(r.artwork==='TestLab'){const small=el('div','bar');small.style.width='56%';mini.append(small);}}
   if(preset[2])mini.append(el('div','tiny',preset[2]));
   art.append(mini);
  }
  const body=el('div','product-content');body.append(chip(r),el('h3','',r.title),el('p','',r.description));appendLink(body,r);a.append(art,body);return a;
 }),
 concepts:rows=>visible(rows).map(r=>{
  const a=el('article','card');if(r.anchor)a.id=r.anchor.trim();addImage(a,r);a.append(chip(r),el('h3','',r.title),el('p','',r.description));appendLink(a,r);return a;
 }),
 steps:rows=>rows.map((r,i)=>{const li=el('li'),body=el('div');body.append(el('strong','',r.title),el('p','',r.description));li.append(el('span','step-num',String(i+1)),body);return li;}),
 faqs:rows=>rows.map(r=>{
  const a=el('details','qa');const p=el('p','',r.answer);if(model.safeLink(r.link)){p.append(document.createTextNode(' '));appendLink(p,r);}a.append(el('summary','',r.question),p);return a;
 }),
 resources:rows=>rows.map(r=>{
  const a=el('article','card');addImage(a,r);if(r.category)a.append(el('span','chip planned',r.category));a.append(el('h3','',r.title),el('p','',r.description));appendLink(a,r);return a;
 }),
 footerLinks:rows=>rows.flatMap(r=>{if(!model.safeLink(r.link))return [];const a=el('a','',r.title);setLink(a,r.link);return[a];})
};
// Construct lists and validate content before modifying the fallback DOM.
const lists=[...document.querySelectorAll('[data-rs-list]')].map(n=>[n,listBuilders[n.dataset.rsList](data[n.dataset.rsList])]);
document.querySelectorAll('[data-rs-text]').forEach(n=>{n.textContent=get(n.dataset.rsText)||'';});
document.querySelectorAll('[data-rs-link]').forEach(a=>{const key=a.dataset.rsLink;setLink(a,get(key),key==='contact.email');});
const title=document.querySelector('[data-rs-hero-title]');
if(title){const h=data.homepage;title.replaceChildren(document.createTextNode(h.headline+' '),el('strong','',h.accent),document.createTextNode(' '+h.headlineEnd));}
for(const [node,children] of lists){node.replaceChildren(...children);node.hidden=children.length===0;}
const resources=document.getElementById('resources');if(resources)resources.hidden=data.resources.length===0;
const meta=document.querySelector('title[data-rs-page]');
if(meta)document.title=meta.dataset.rsPage==='lab'?data.labCopy.title+' | '+data.brand.name:data.brand.name+' | '+data.brand.tagline;
})();
