'use strict';
const $=id=>document.getElementById(id);
const txt=(id,value)=>{if($(id)) $(id).textContent=value;};
const number=(id)=>Number($(id).value);
const valid=(...values)=>values.every(x=>Number.isFinite(x)&&x>0);
const format=(n,max=3)=>Number.isFinite(n)?n.toLocaleString('en-US',{maximumFractionDigits:max}):'—';
const msg=(id,text,error=false)=>{const el=$(id);el.textContent=text;el.classList.toggle('error',error);};
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
if(menu&&nav){
 const close=()=>{nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');};
 menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('is-open'))));
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();menu.focus();}});
}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
function sampleRows(){
 // Artificial signals for feature testing only; not an actual device switching test.
 return Array.from({length:101},(_,i)=>{
  const t=i*1e-7, x=i/100;
  const v=x<.25? 12+45*x : 48+11*Math.exp(-(x-.25)*13)*Math.sin((x-.25)*56);
  const a=x<.25? 2+x*10:4.5+1.1*Math.exp(-(x-.25)*11)*Math.cos((x-.25)*35);
  return [Number(t.toPrecision(9)),Number(v.toFixed(4)),Number(a.toFixed(4))];
 });
}
function analyzeRows(rows){
 let maxV=-Infinity,maxI=-Infinity,maxP=-Infinity,energy=0,minV=Infinity,minI=Infinity;
 for(let i=0;i<rows.length;i++){
  const [t,v,c]=rows[i],p=v*c;
  if(!Number.isFinite(p))throw Error('Power calculation is outside the supported numeric range.');
  maxV=Math.max(maxV,Math.abs(v));maxI=Math.max(maxI,Math.abs(c));maxP=Math.max(maxP,p);minV=Math.min(minV,v);minI=Math.min(minI,c);
  if(i){const [t0,v0,c0]=rows[i-1];energy+=(p+v0*c0)*(t-t0)/2;}
 }
 const duration=rows.at(-1)[0]-rows[0][0];
 if(!Number.isFinite(energy)||!Number.isFinite(duration))throw Error('Calculated energy or duration is outside the supported numeric range.');
 return {maxV,maxI,maxP,energy,duration,count:rows.length};
}
function drawChart(canvas,rows,small=false){
 if(!canvas||!rows||rows.length<2)return;
 const rect=canvas.getBoundingClientRect(),w=rect.width,h=rect.height;
 if(w<20||h<20)return;
 const ratio=Math.min(window.devicePixelRatio||1,2);
 canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
 const ctx=canvas.getContext('2d');ctx.scale(ratio,ratio);
 ctx.fillStyle='#0d252d';ctx.fillRect(0,0,w,h);
 const pad={l:small?42:49,r:small?39:44,t:20,b:27};
 const pw=w-pad.l-pad.r,ph=h-pad.t-pad.b;
 const t0=rows[0][0],t1=rows.at(-1)[0];
 let vMin=0,vMax=0,iMin=0,iMax=0;
 for(const [t,v,i] of rows){vMin=Math.min(vMin,v);vMax=Math.max(vMax,v);iMin=Math.min(iMin,i);iMax=Math.max(iMax,i);}
 if(vMax===vMin)vMax=vMin+1;if(iMax===iMin)iMax=iMin+1;
 ctx.font='10px system-ui';ctx.lineWidth=1;
 for(let i=0;i<=4;i++){
  const f=i/4,y=pad.t+ph*f;
  ctx.strokeStyle='#2c454d';ctx.beginPath();ctx.moveTo(pad.l,y);ctx.lineTo(w-pad.r,y);ctx.stroke();
  ctx.textAlign='right';ctx.fillStyle='#8ce3c4';ctx.fillText(format(vMax-(vMax-vMin)*f,1),pad.l-7,y+3);
  ctx.textAlign='left';ctx.fillStyle='#ffcd78';ctx.fillText(format(iMax-(iMax-iMin)*f,1),w-pad.r+7,y+3);
  const x=pad.l+pw*f;
  ctx.beginPath();ctx.moveTo(x,pad.t);ctx.lineTo(x,h-pad.b);ctx.stroke();
 }
 ctx.textAlign='center';ctx.fillStyle='#a0babd';ctx.fillText('Time (s)',w/2,h-4);
 ctx.textAlign='left';ctx.fillText(t0.toExponential(1),pad.l,h-pad.b+13);
 ctx.textAlign='right';ctx.fillText(t1.toExponential(1),w-pad.r,h-pad.b+13);
 ctx.fillStyle='#8ce3c4';ctx.fillText('V',pad.l,pad.t-6);ctx.fillStyle='#ffcd78';ctx.textAlign='left';ctx.fillText('A',w-pad.r,pad.t-6);
 [[1,vMin,vMax,'#76d9b9'],[2,iMin,iMax,'#ffce76']].forEach(([col,lo,hi,color])=>{
  ctx.strokeStyle=color;ctx.lineWidth=small?2:1.8;ctx.beginPath();
  rows.forEach((r,i)=>{const x=pad.l+pw*(r[0]-t0)/(t1-t0),y=pad.t+ph*(hi-r[col])/(hi-lo);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});ctx.stroke();
 });
}
const sample=sampleRows();
if($('hero-wave')){
 const r=analyzeRows(sample);
 txt('hero-voltage',format(r.maxV,1)+' V');txt('hero-current',format(r.maxI,2)+' A');txt('hero-samples',r.count);
 const redraw=()=>drawChart($('hero-wave'),sample,true);redraw();window.addEventListener('resize',redraw);
}
function calculateConverter(){
 const top=$('topology').value,vin=number('vin'),vo=number('vout'),io=number('iout'),fs=number('frequency')*1000,rip=number('ripple')/100,vr=number('vripple')/1000;
 const ids=['duty','inductance','capacitance','peak-current','avg-current','delta-current'];
 const clear=()=>{ids.forEach(id=>txt(id,'—'));txt('converter-equations','');};
 if(!valid(vin,vo,io,fs,rip,vr)||rip>1||(top==='buck'&&vin<=vo)||(top==='boost'&&vo<=vin)){clear();msg('converter-msg','Use positive inputs and choose a topology matching input and output voltage.',true);return;}
 const d=top==='buck'?vo/vin:1-vin/vo;
 const avg=top==='buck'?io:io/(1-d),di=rip*avg;
 const l=(top==='buck'?(vin-vo):vin)*d/(di*fs);
 const c=top==='buck'?di/(8*fs*vr):io*d/(fs*vr);
 const peak=avg+di/2;
 if(!valid(d,avg,di,l,c,peak)||d>=1){clear();msg('converter-msg','Inputs are outside the supported calculation range.',true);return;}
 const engineeringUnit=(val,unit)=>val>=1e-3?format(val*1e3,3)+' m'+unit:val>=1e-6?format(val*1e6,3)+' µ'+unit:format(val*1e9,3)+' n'+unit;
 txt('duty',format(100*d,2)+'%');txt('inductance',engineeringUnit(l,'H'));txt('capacitance',engineeringUnit(c,'F'));txt('peak-current',format(peak)+' A');txt('avg-current',format(avg)+' A');txt('delta-current',format(di)+' A');
 txt('converter-equations',top==='buck'?'D = Vout / Vin; L = (Vin − Vout) × D / (ΔIL × fs); C ≈ ΔIL / (8 × fs × ΔVout).':'D = 1 − Vin / Vout; L = Vin × D / (ΔIL × fs); C ≈ Iout × D / (fs × ΔVout).');
 msg('converter-msg','Calculated using the ideal steady-state model.');
}
if($('converter-form')){
 $('converter-form').addEventListener('submit',e=>{e.preventDefault();calculateConverter();});
 $('topology').addEventListener('change',()=>{const boost=$('topology').value==='boost';$('vin').value=boost?'12':'48';$('vout').value=boost?'48':'12';calculateConverter();});
 $('converter-reset').addEventListener('click',()=>{$('converter-form').reset();calculateConverter();});
 $('converter-form').addEventListener('input',()=>{['duty','inductance','capacitance','peak-current','avg-current','delta-current'].forEach(id=>txt(id,'—'));txt('converter-equations','');msg('converter-msg','Inputs changed. Calculate to update the results.');});
 calculateConverter();
}
function parseCSV(text){
 if(text.length>1e6)throw Error('CSV is too large. Limit the demo to 1 MB.');
 const lines=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/).filter(l=>l.trim());
 if(lines.length<3)throw Error('Include a header and at least two measurement rows.');
 if(lines.length>20001)throw Error('Use a maximum of 20,000 measurement rows.');
 const headers=lines[0].split(',').map(s=>s.trim().toLowerCase());
 const indexes=['time_s','voltage_v','current_a'].map(k=>headers.indexOf(k));
 if(indexes.some(i=>i<0)||new Set(indexes).size!==3)throw Error('Headers must include time_s, voltage_v and current_a.');
 const rows=[];for(let i=1;i<lines.length;i++){
  const parts=lines[i].split(',').map(v=>v.trim());
  if(parts.length!==headers.length||indexes.some(j=>parts[j]===''||!/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(parts[j])))throw Error('Invalid numeric fields on data row '+i+'.');
  const row=indexes.map(j=>Number(parts[j]));
  if(!row.every(Number.isFinite)||row.some(x=>Math.abs(x)>1e100))throw Error('Non-finite or out-of-range value on data row '+i+'.');
  if(i>1&&row[0]<=rows.at(-1)[0])throw Error('Time must increase strictly (data row '+i+').');
  rows.push(row);
 }return rows;
}
let latest=null;
function clearAnalysis(){
 latest=null;['max-v','max-i','max-p','energy','duration','count'].forEach(id=>txt(id,'—'));
 $('export-report').disabled=true;const c=$('data-chart');if(c)c.getContext('2d').clearRect(0,0,c.width,c.height);
}
function doAnalyze(){
 try{
  const rows=parseCSV($('csv-input').value),r=analyzeRows(rows);latest={rows,r};
  txt('max-v',format(r.maxV)+' V');txt('max-i',format(r.maxI)+' A');txt('max-p',format(r.maxP)+' W');
  txt('energy',r.energy.toExponential(4)+' J');txt('duration',r.duration.toExponential(3)+' s');txt('count',format(r.count,0));
  drawChart($('data-chart'),rows);$('export-report').disabled=false;msg('testlab-msg','Analyzed '+r.count.toLocaleString()+' samples locally.');
 }catch(err){clearAnalysis();msg('testlab-msg',err.message,true);}
}
function loadSample(){
 $('csv-input').value='time_s,voltage_v,current_a\n'+sample.map(row=>row.join(',')).join('\n');$('csv-file').value='';doAnalyze();
}
if($('csv-input')){
 $('analyze').addEventListener('click',doAnalyze);$('sample').addEventListener('click',loadSample);
 $('csv-input').addEventListener('input',()=>{clearAnalysis();msg('testlab-msg','Data changed. Analyze the CSV to update the results.');});
 $('csv-file').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;if(f.size>1e6){clearAnalysis();msg('testlab-msg','Choose a CSV smaller than 1 MB.',true);return;}try{$('csv-input').value=await f.text();doAnalyze();}catch(err){clearAnalysis();msg('testlab-msg','Could not read the file.',true);}});
 $('export-report').addEventListener('click',()=>{if(!latest)return;const {r}=latest;
  const report=['RS TestLab — Educational measurement summary','Samples: '+r.count,'Duration (s): '+r.duration,'Peak absolute voltage (V): '+r.maxV,'Peak absolute current (A): '+r.maxI,'Maximum instantaneous power (W): '+r.maxP,'Net energy integral (J): '+r.energy,'','Signed energy integral computed by trapezoidal integration of V × I. Not a validated switching-loss or compliance report. Review source data and measurement setup independently.'].join('\n');
  const blob=new Blob([report],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='rs-testlab-summary.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 });
 window.addEventListener('resize',()=>{if(latest)drawChart($('data-chart'),latest.rows);});loadSample();
}
function estimateSolar(){
 const kwh=number('daily-energy'),hours=number('sun-hours'),pr=number('performance-ratio')/100,power=number('panel-power');
 if(!valid(kwh,hours,pr,power)||hours>12||pr>1){['pv-kw','pv-panels','pv-array','pv-output'].forEach(id=>txt(id,'—'));msg('solar-msg','Enter valid positive inputs within the stated range.',true);return;}
 const kw=kwh/(hours*pr),panels=Math.ceil(kw*1000/power),arr=panels*power/1000;
 txt('pv-kw',format(kw,2)+' kWp');txt('pv-panels',format(panels,0));txt('pv-array',format(arr,2)+' kWp');txt('pv-output',format(arr*hours*pr,2)+' kWh');msg('solar-msg','Estimated using a simplified daily energy balance.');
}
if($('solar-form')){$('solar-form').addEventListener('submit',e=>{e.preventDefault();estimateSolar();});$('solar-form').addEventListener('input',()=>{['pv-kw','pv-panels','pv-array','pv-output'].forEach(id=>txt(id,'—'));msg('solar-msg','Inputs changed. Estimate to update the results.');});estimateSolar();}
