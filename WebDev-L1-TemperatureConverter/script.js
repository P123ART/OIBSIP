'use strict';
const limits={C:-273.15,F:-459.67,K:0};
function convert(raw,unit){
 const text=String(raw).trim();
 if(!text) throw Error('Please enter a temperature.');
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(text)) throw Error('Please enter a valid numeric temperature.');
 const n=Number(text);
 if(!Number.isFinite(n)) throw Error('Please enter a finite temperature.');
 if(!Object.hasOwn(limits,unit)) throw Error('Choose a valid unit.');
 if(n<limits[unit]) throw Error('Temperature cannot be below absolute zero.');
 const c=unit==='C'?n:unit==='F'?(n-32)*5/9:n-273.15;
 const result={C:c,F:unit==='F'?n:c*9/5+32,K:unit==='K'?n:Math.max(0,c+273.15)};
 if(!Object.values(result).every(Number.isFinite)) throw Error('Temperature is too large to convert.');
 return result;
}
function format(n){return Number(n.toFixed(2)).toString();}
if(typeof module!=='undefined') module.exports={convert,format};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id), history=[];
 function renderHistory(){ $('history').replaceChildren(); if(!history.length){const li=document.createElement('li');li.textContent='No conversions yet.';$('history').append(li);} for(const item of history){const li=document.createElement('li');li.textContent=item;$('history').append(li);} }
 function run(save){try{const unit=$('unit').value, raw=$('value').value, result=convert(raw,unit);$('error').textContent='';$('value').removeAttribute('aria-invalid');for(const key of Object.keys(result)) $(key).textContent=format(result[key]);if(save){history.unshift(`${raw.trim()} ${unit==='K'?'K':'°'+unit} → ${format(result.C)} °C / ${format(result.F)} °F / ${format(result.K)} K`);history.splice(5);renderHistory();}}catch(e){$('error').textContent=e.message;$('value').setAttribute('aria-invalid','true');for(const key of Object.keys(limits)) $(key).textContent='—';}}
 $('form').addEventListener('submit',e=>{e.preventDefault();run(true);});
 $('form').addEventListener('reset',e=>{e.preventDefault();$('value').value='';$('unit').value='C';$('error').textContent='';$('value').removeAttribute('aria-invalid');for(const key of Object.keys(limits)) $(key).textContent='—';$('value').focus();});
 $('clear').addEventListener('click',()=>{history.length=0;renderHistory();});
 $('theme').addEventListener('click',()=>{const light=document.body.classList.toggle('light');$('theme').textContent=light?'Dark mode':'Light mode';$('theme').setAttribute('aria-pressed',String(light));});
 renderHistory();run(false);
}
