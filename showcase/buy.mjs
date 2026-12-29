import {pageHead} from './ui.mjs';
import {BUY,TAGS,TAG_NAMES,PAYS,PAY_NAMES,buyTotals,choiceOf,fullSGD,autoPay,moneyPlan,optionsOf,payOf,toSGD} from './buy-plan.mjs';
import {IMG} from './buy-images.mjs';
import {secAttrs,secClose,dock} from './sections.mjs';
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sgd=n=>(n<0?'−':'')+'S$'+Math.abs(Math.round(n)).toLocaleString('en-SG');
const dp=n=>({minimumFractionDigits:Number.isInteger(Number(n))?0:2,maximumFractionDigits:2});
const cash=(n,cur)=>cur==='MYR'?'RM'+Number(n).toLocaleString('en-SG',dp(n)):(n<0?'−':'')+'S$'+Math.abs(Number(n)).toLocaleString('en-SG',dp(n));
const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],MONTHS_FULL=['January','February','March','April','May','June','July','August','September','October','November','December'];
export const dayLabel=iso=>{const [y,m,d]=iso.split('-').map(Number),t=new Date(Date.UTC(y,m-1,d));return `${DAYS[t.getUTCDay()]} ${d} ${MONTHS[m-1]}`;};
export const sgToday=(now=Date.now())=>new Date(now+8*3600e3).toISOString().slice(0,10);
const ext=href=>/^https?:\/\//.test(href??'');
const out=(href,text)=>href?`<a href="${h(href)}"${ext(href)?' target="_blank" rel="noopener noreferrer"':''}>${h(text)}${ext(href)?' ↗':''}</a>`:'';
// One colour per room so it is clear which section is on screen.
export const ROOM_COLOURS={contractor:'#56607a',aircon:'#2c6fb7',living:'#b4532a',dining:'#6f7d1e',kitchen:'#13817a','common-bath':'#1b8fb0','master-bath':'#6a4fb3',ky:'#b37509',kx:'#9b3c7d',ks:'#c2405a',entrance:'#3f6a4e'};
const roomColour=id=>ROOM_COLOURS[id]??'#56607a';

// Photos are saved on this site (public/images/buy). ex = a general example photo, not the exact model.
export const photoOf=(id,k)=>IMG[`${id}#${k}`]??null;
const photoInner=(p,name)=>p?`<img class="buy-img" src="${h(p.src)}" alt="" loading="lazy" decoding="async">${p.ex?'<span class="buy-ex">Example</span>':''}<span class="photo-caption">${h(name)}${p.ex?' (example photo, not the exact model)':''}</span>`:'<span class="buy-img is-empty"></span>';
const photo=(p,name,cls)=>p?`<button type="button" class="buy-photo ${cls}" data-enlarge aria-label="See a bigger photo of ${h(name)}">${photoInner(p,name)}</button>`:`<span class="buy-photo ${cls}" aria-hidden="true">${photoInner(null,name)}</span>`;
const math=(o,qty,rate)=>`${qty>1?`${qty} × `:''}${cash(o.price,o.cur)}${o.cur==='MYR'?` ≈ ${sgd(toSGD(o,rate)*qty)}`:''}`;
const shopLine=o=>`<span>${h(o.shop)}</span><span class="buy-type">${h(o.type)}</span>${out(o.href,'See price')}${o.src?out(o.src,'Source'):''}`;

// Rooms with no photos: contractor work and admin lines are not products.
export const NO_PHOTO_ROOMS=new Set(['contractor','house']);
export const whereOf=o=>o.where??(o.cur==='MYR'?'jb':'sg');
function item(i,rate,v,ro,pics=true,extra=''){
 const c=choiceOf(i,v),o=c.opt,opts=optionsOf(i),dis=ro?' disabled':'',unpicked=!!i.choose&&(v[`b:${i.id}:pick`]==null||v[`b:${i.id}:pick`]==='');
 const data=opts.map((x,k)=>({w:whereOf(x),u:Math.round(toSGD(x,rate)*100)/100,p:cash(x.price,x.cur),myr:x.cur==='MYR',est:!!(x.est??(k===0&&i.est))}));
 const list=opts.length>1?`<details class="buy-alts"><summary>Pick: <span data-f="pickname">${c.pick?`Option ${c.pick}`:i.choose?(unpicked?`${h(i.choose)} chooses`:'First option'):'Recommended'}</span> <span class="buy-count">${opts.length} choices</span></summary><fieldset data-lightbox-group><legend class="sr-only">Choose one for ${h(i.name)}</legend>${opts.map((x,k)=>`<label class="buy-opt" data-name="${h(x.name)}" data-model="${h(x.model??'')}"><input type="radio" name="pick-${h(i.id)}" value="${k}" data-b="pick"${k===c.pick&&!unpicked?' checked':''}${dis}>${pics?photo(photoOf(i.id,k),x.name,'opt'):''}<span class="buy-opt-text"><b>${k||i.choose?'':'<span class="buy-rec">Recommended</span> '}${h(x.name)}</b>${x.model?`<small>${h(x.model)}</small>`:''}<small class="buy-opt-shop">${shopLine(x)}</small>${k&&x.note?`<small>${h(x.note)}</small>`:''}</span><strong>${cash(x.price,x.cur)}</strong></label>`).join('')}</fieldset></details>`:'';
 const p=payOf(i,v);
 const payCtl=i.paid?`<p class="buy-pay is-ordered">Paid ${h(dayLabel(i.paid))}</p>`:i.ordered?`<p class="buy-pay is-ordered">${h(i.payNote??'Pay: deposit paid, balance in the Money plan')}</p>`:`<label class="buy-pay"><span>Pay</span><select data-b="pay"${dis}><option value=""${p.mode?'':' selected'}>Auto: ${h(i.split?'deposit now, rest in Dec':PAY_NAMES[p.auto])}</option>${PAYS.map(x=>`<option value="${x}"${p.mode===x?' selected':''}>${h(PAY_NAMES[x])}</option>`).join('')}</select><small data-f="monthly"${p.months?'':' hidden'}>${p.months?`${sgd(fullSGD(i,v,rate)/p.months)} a month`:''}</small></label>`;
 const legacyOff=v[`b:${i.id}:off`]==='1'&&!v[`b:${i.id}:tag`];
 const bought=!!i.ordered,bnote=bought?(c.pick?o.note:i.note):'';
 return `<article class="buy-item${bought?' is-bought':''}${c.off?' is-off':''}${c.tag==='after'?' is-after':''}${data[c.pick].est?' is-est':''}" id="it-${h(i.id)}" data-buy="${h(i.id)}" data-tag="${c.tag}" data-tag0="${i.tag??'before'}" data-pick="${c.pick}" data-where="${whereOf(o)}"${i.choose?` data-choose="${h(i.choose)}"${unpicked?'':' data-chosen="1"'}`:''}${legacyOff?' data-off="1"':''} data-qty0="${i.qty??1}"${i.ordered||i.paid?' data-ordered="1"':` data-pay0="${autoPay(i,'before')}"${i.split?` data-split="${h(JSON.stringify(i.split.map(([k,f,t])=>[k,f,t])))}"`:''}`} data-o="${h(JSON.stringify(data))}">
<div class="buy-item-top${pics?'':' no-photo'}">${pics?photo(photoOf(i.id,c.pick),o.name,'main'):''}<div class="buy-item-head">${i.ordered?`<span class="buy-decided is-ordered">${h(i.bought??'Ordered, deposit paid')}</span>`:i.decided?'<span class="buy-decided">Decided</span>':''}<h3 data-f="name">${h(o.name)}</h3><p class="buy-model" data-f="model"${o.model?'':' hidden'}>${h(o.model??'')}</p></div><strong class="buy-line" data-f="line">${sgd(fullSGD(i,v,rate))}</strong></div>
<p class="buy-math"${c.qty>1||o.cur==='MYR'||data[c.pick].est?'':' hidden'}><span data-f="math">${math(o,c.qty,rate)}</span> <span class="buy-badge" data-f="est"${data[c.pick].est?'':' hidden'}>Estimate</span></p>
<div class="buy-ctrl"><fieldset class="buy-tag"><legend class="sr-only">When to pay for ${h(i.name)}</legend>${TAGS.map(t=>`<label class="buy-tag-${t}"><input type="radio" name="tag-${h(i.id)}" value="${t}" data-b="tag"${c.tag===t?' checked':''}${dis}><span>${t==='before'?'Before':t==='after'?'After':'Maybe'}</span></label>`).join('')}</fieldset>
<div class="buy-qty" role="group" aria-label="Quantity"${i.noQty?' hidden':''}><button type="button" data-b="minus" aria-label="One less"${dis}>−</button><output data-f="qty" aria-live="polite">${c.qty}</output><button type="button" data-b="plus" aria-label="One more"${dis}>+</button></div></div>
${payCtl}
<p class="buy-shop" data-f="shop">${shopLine(o)}</p>
${bought?'':i.date?`<p class="buy-date">${i.date>=sgToday()?`<a class="buy-chip" href="#day-${h(i.date)}">${h(dayLabel(i.date))}</a>`:''}${h(i.when??'')}</p>`:''}
${bought?(bnote?`<details class="buy-note"><summary><span>${h(bnote)}</span></summary></details>`:''):`${i.note?`<details class="buy-note" data-f="note"${c.pick?' hidden':''}><summary><span>${h(i.note)}</span></summary></details>`:''}${list}`}${extra}</article>`;
}

// Month grids from the first to the last date that matters, Monday first.
function calendar(plan,today){
 const events={};const add=(d,k,x)=>{(events[d]??={sales:[],items:[],pay:[]})[k].push(x);};
 plan.sales.forEach(s=>add(s.date,'sales',s));(plan.orders??[]).forEach(o=>{(o.due??[]).forEach(x=>x.date&&add(x.date,'pay',`Pay ${o.name.split(' (')[0]}: ${money(x.amount,o.cur)}`));(o.steps??[]).forEach(x=>x.date&&add(x.date,'pay',`${x.label?`${x.label} (estimate): `:''}${x.t}`));});plan.rooms.forEach(r=>r.items.forEach(i=>i.date&&add(i.date,'items',{i,r})));
 const dates=Object.keys(events).filter(d=>d>=today).sort();if(!dates.length)return '<p class="muted">No dates left.</p>';const first=dates[0].slice(0,7),last=dates.at(-1).slice(0,7),months=[];
 for(let [y,m]=first.split('-').map(Number);`${y}-${String(m).padStart(2,'0')}`<=last;m===12?(y++,m=1):m++)months.push([y,m]);
 const grid=([y,m])=>{const lead=(new Date(Date.UTC(y,m-1,1)).getUTCDay()+6)%7,n=new Date(Date.UTC(y,m,0)).getUTCDate(),cells=[...Array(lead).fill(null),...Array.from({length:n},(_,k)=>k+1)];while(cells.length%7)cells.push(null);
  const rows=[];for(let k=0;k<cells.length;k+=7)rows.push(cells.slice(k,k+7));
  return `<div class="buy-month"><h3>${MONTHS_FULL[m-1]} ${y}</h3><table class="buy-cal"><thead><tr>${['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(d=>`<th scope="col"><abbr title="${d}">${d[0]}</abbr></th>`).join('')}</tr></thead><tbody>${rows.map(w=>`<tr>${w.map(d=>{if(!d)return '<td></td>';const iso=`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`,e=iso<today?null:events[iso],cls=['buy-day',e?.sales.length?'sale':'',e?.items.length||e?.pay.length?'buy':'',iso===today?'today':'',iso<today?'past':''].filter(Boolean).join(' ');
   const label=`${dayLabel(iso)}${iso===today?', today':''}${e?.sales.length?', sale':''}${e?.items.length?`, ${e.items.length} to buy`:''}`;
   return `<td>${e?`<a class="${cls}" href="#day-${iso}" aria-label="${h(label)}">${d}</a>`:`<span class="${cls}" aria-label="${h(label)}">${d}</span>`}</td>`;}).join('')}</tr>`).join('')}</tbody></table></div>`;};
 const list=dates.map(d=>{const e=events[d];return `<li id="day-${d}" class="buy-dayrow${e.sales.length?' has-sale':''}"><span class="buy-chip">${h(dayLabel(d))}</span><div>${e.sales.map(s=>`<p class="buy-sale-name">${h(s.name)}</p>`).join('')}${e.pay.map(x=>`<p class="buy-day-pay">${h(x)}</p>`).join('')}${e.items.length?`<p class="buy-day-items">${e.items.map(({i,r})=>{const short=i.name.split(/,| \(/)[0],dup=e.items.filter(x=>x.i.name.split(/,| \(/)[0]===short).length>1;return `<a href="#it-${h(i.id)}" style="--rc:${roomColour(r.id)}">${dup?`${h(r.name.replace(/ bedroom| bathroom/,''))}: `:''}${h(short)}</a>`;}).join('')}</p>`:''}</div></li>`;}).join('');
 return `<div class="buy-cals">${months.map(grid).join('')}</div><p class="buy-cal-key"><span class="k sale"></span>Sale day <span class="k buy"></span>Buy day <span class="k today"></span>Today</p><ol class="buy-days">${list}</ol>`;
}

const money=(n,cur)=>(cur==='MYR'?'RM':'S$')+Number(n).toLocaleString('en-SG',{minimumFractionDigits:Number.isInteger(Number(n))?0:2,maximumFractionDigits:2});
// Payments and deliveries for each order (BUY.orders): exact amounts paid, what is left, when.
export const orderSums=o=>{const paid=(o.paid??[]).reduce((a,x)=>a+x.amount,0);return {paid,left:Math.round((o.total-paid)*100)/100};};
// Money plan: what is due now, in December, after move-in, and each month on instalments. Updated live by showcase.js.
function moneyPanel(plan,v){const m=moneyPlan(plan,v),fixed={now:0,dec:0,later:0};for(const k of ['now','dec','later'])fixed[k]=m[k].filter(x=>x.fixed).reduce((s,x)=>s+x.amount,0);
 const li=x=>`<li${x.fixed?' class="is-fixed"':''}><span>${h(x.name)}${x.tbc?' <em>(date to confirm)</em>':''}${x.months?` <em>${x.months} × ${sgd(x.monthly)}</em>`:''}${x.how?`<small>${h(x.how)}</small>`:''}</span><b>${sgd(x.amount)}</b></li>`;
 const fixedLi=k=>m[k].filter(x=>x.fixed).map(li).join('');
 // Tiles are buttons: tap one to open its breakdown below (showcase.js).
 const tile=(k,label,sub,inner)=>`<button type="button" class="money-tile is-${k}" data-mopen="${k}" aria-expanded="false" aria-controls="money-break"><span>${label}</span>${inner??`<b data-m="${k}">${sgd(m.sums[k])}</b>`}<small>${sub}</small><i class="money-tap" aria-hidden="true">See why</i></button>`;
 const sec=(k,t,note)=>`<div class="money-sec" data-msec="${k}" hidden><h3>${t}<b data-m="${k}">${sgd(m.sums[k])}</b></h3>${note?`<p class="muted">${note}</p>`:''}<ul class="money-list" data-ml="${k}">${k==='inst'||k==='paid'?'':fixedLi(k)}${(k==='paid'?m.paid:m[k].filter(x=>!x.fixed)).map(li).join('')}</ul></div>`;
 return `<section class="money" id="buy-money" data-money data-fixed="${h(JSON.stringify(fixed))}" aria-labelledby="money-h"><h2 id="money-h">Money plan <small class="muted">tap a box to see why</small></h2>
<div class="money-tiles">${tile('now','Due this week','Overdue or due in the next 7 days')}${tile('dec','Pay in December','Works, lights, fittings, bed balance')}${tile('later','After move-in','January on')}${tile('inst','Instalments','',`<b><span data-m="monthly">${sgd(m.sums.monthly)}</span><small> a month</small></b>`).replace('<small></small>',`<small><span data-m="inst">${sgd(m.sums.inst)}</span> over <span data-m="instn">${m.inst.length===1?'1 item':m.inst.length+' items'}</span></small>`)}</div>
<button type="button" class="money-paid" data-mopen="paid" aria-expanded="false" aria-controls="money-break">Already paid (deposits): <b data-m="paid">${sgd(m.sums.paid)}</b> <i class="money-tap" aria-hidden="true">See why</i></button>
<div class="money-break" id="money-break" data-mbreak hidden>${sec('now','Due this week')}${sec('dec','Pay in December','Ordered items (beds, V Haus) use the balances from their order sheets.')}${sec('later','After move-in')}${sec('inst','Instalments','Each line: total, then months × amount a month.')}${sec('paid','Already paid')}<button type="button" class="money-close" data-mclose>Close</button></div>
<p class="muted money-how">Set "Pay" on any item to move it. "Maybe" items are left out. For instalments use a 0% plan (OCBC 0% IPP at COURTS online, or the COURTS DCS card plan). Avoid COURTS FlexiPlans: they add a monthly charge.</p></section>`;}
export function paymentsPanel(plan=BUY){const os=plan.orders??[];if(!os.length)return '';const conv=(n,cur)=>cur==='MYR'?n/plan.rate:n;
 const paidAll=os.reduce((a,o)=>a+orderSums(o).paid,0),leftAll=os.reduce((a,o)=>a+orderSums(o).left,0),cur=os[0].cur,same=os.every(o=>o.cur===cur);
 const next=os.flatMap(o=>(o.due??[]).filter(x=>x.date).map(x=>({...x,o}))).sort((a,b)=>a.date.localeCompare(b.date))[0];
 const when=x=>x.label?`<span class="buy-chip is-est">${h(x.label)}</span>`:x.date?`<span class="buy-chip${x.est?' is-est':''}">${x.est?'About ':''}${h(dayLabel(x.date))}${x.date.startsWith('2027')?' 2027':''}</span>`:'<span class="buy-chip is-tbc">To confirm</span>';
 const card=o=>{const {paid,left}=orderSums(o);return `<div class="pay-order"><h3><a href="${h(o.href)}">${h(o.name)}</a></h3><p class="muted">${h(o.what)}</p>
<div class="pay-nums"><span>Total<b>${money(o.total,o.cur)}</b></span><span>Paid<b>${money(paid,o.cur)}</b></span><span class="pay-left">Left<b>${money(left,o.cur)}</b></span></div>
<h4>Paid</h4><ul class="pay-list">${(o.paid??[]).map(x=>`<li>${when(x)}<span><b>${money(x.amount,o.cur)}</b> ${h(x.t)}</span></li>`).join('')}</ul>
<h4>To pay</h4><ul class="pay-list is-due">${(o.due??[]).map(x=>`<li>${when(x)}<span><b>${money(x.amount,o.cur)}</b> ${h(x.t)}</span></li>`).join('')}</ul>
<h4>Delivery</h4><ul class="pay-list">${(o.steps??[]).map(x=>`<li>${when(x)}<span>${h(x.t)}</span></li>`).join('')}</ul></div>`;};
 return fold('buy-pay','tone-moss',`Payments and deliveries <small class="buy-fold-meta">${same?`paid ${money(paidAll,cur)} · left ${money(leftAll,cur)}`:''}${next?` · next ${h(dayLabel(next.date))}`:''}</small>`,
  `<div class="pay-sum"><span>Paid so far<b>${same?money(paidAll,cur):''}</b><small>≈ S$${Math.round(os.reduce((a,o)=>a+conv(orderSums(o).paid,o.cur),0)).toLocaleString('en-SG')}</small></span><span class="pay-left">Still to pay<b>${same?money(Math.round(leftAll*100)/100,cur):''}</b><small>≈ S$${Math.round(os.reduce((a,o)=>a+conv(orderSums(o).left,o.cur),0)).toLocaleString('en-SG')}</small></span></div>${next?`<p class="pay-next">Next payment: <b>${money(next.amount,next.o.cur)}</b> to ${h(next.o.name.split(' (')[0])} by <b>${h(dayLabel(next.date))}</b></p>`:''}${os.map(card).join('')}<p class="muted">"About" dates are estimates; they change when the shop confirms.</p>`,false,true,'Payments and deliveries');}

// To-do list: shared ticks saved as t:<id> = '1'.
function todoList(plan,v,ro){const list=plan.todo??[];if(!list.length)return '';const done=list.filter(t=>v[`t:${t.id}`]==='1').length,next=list.find(t=>v[`t:${t.id}`]!=='1');
 return fold('buy-todo','tone-coral',`To do <small class="buy-fold-meta"><span data-todo-done>${done}</span> of ${list.length} done${next?` · next: ${h(next.t.split(/[:(,]/)[0])}`:''}</small>`,`<p class="muted">Ticks are shared with the family.</p><ul class="buy-todo">${list.map(t=>{const on=v[`t:${t.id}`]==='1';return `<li class="${on?'is-done':''}"><label><input type="checkbox" data-todo="t:${h(t.id)}"${on?' checked':''}${ro?' disabled':''}><span class="buy-todo-text"><b>${h(t.t)}</b>${t.n?`<small>${h(t.n)}</small>`:''}</span></label><span class="buy-todo-side"><span class="buy-chip${t.date?'':' is-now'}">${t.date?h(dayLabel(t.date)):'Now'}</span>${t.href?`<a href="${h(t.href)}">See</a>`:''}</span></li>`;}).join('')}</ul>`,false,true,'To do');}
// A folded panel: closed by default so the room list is near the top. Links to #id open it (showcase.js).
function fold(id,tone,title,body,open=false,rawTitle=false,name=null){const n=name??String(title).replace(/<[^>]*>/g,'').trim();return `<section class="buy-block buy-panel buy-fold ${tone}" id="${h(id)}" ${secAttrs(n)}><details${open?' open':''}><summary><h2>${rawTitle?title:h(title)}</h2><span class="buy-fold-caret" aria-hidden="true"></span></summary><div class="buy-fold-body">${body}${secClose(n)}</div></details></section>`;}
const decClass=s=>['Go ahead','Changed','New','Decided'].includes(s)?'is-done':s==='Removed'?'is-off':'is-open';
// The contractor is ONE card: one total, everything else folded inside it.
function contractorInside(i,plan){const parts=i.parts??[],wait=i.waiting??[],sum=parts.reduce((s,x)=>s+x[2],0);
 const files=`<div class="buy-files" id="buy-files">${plan.files.map(f=>`<a class="buy-file" href="${h(f.href)}" target="_blank" rel="noopener"><span class="buy-file-icon" aria-hidden="true">PDF</span><span class="buy-file-text"><b>${h(f.name)}</b><small>${h(f.note)}</small></span><span class="buy-file-open">Open ↗</span></a>`).join('')}</div>`;
 const sub=(id,title,body)=>`<details class="ct-sub" id="${id}"><summary>${title}</summary><div class="ct-body">${body}</div></details>`;
 return `<div class="ct-inside">
${parts.length?sub('buy-quote',`What is inside <b>${sgd(sum)}</b>`,`<ul class="ct-parts">${parts.map(([k,n,a,d])=>`<li><span><b>${h(k)} ${h(n)}</b>${d?`<small>${h(d)}</small>`:''}</span><b>${sgd(a)}</b></li>`).join('')}<li class="ct-sum"><span>Total</span><b>${sgd(sum)}</b></li></ul>`):''}
${wait.length?sub('buy-wait',`Waiting for John <small>not in the total</small>`,`<p class="muted">These change the total once John sends the corrected quote.</p><ul class="ct-parts">${wait.map(x=>`<li><span>${h(x.t)}</span><b>${x.amount==null?'Ask':`${x.est?'About ':''}${sgd(x.amount)}`}</b></li>`).join('')}</ul>`):''}
${sub('buy-ct-paid','Paid separately',`<ul class="ct-parts">${(plan.paidExtra??[]).map(x=>`<li><span>${h(x.name)}<small>Paid ${h(dayLabel(x.date))}. Refunded by management after the works</small></span><b>${sgd(x.amount)}</b></li>`).join('')}</ul>`)}
${sub('buy-files-sub',`Files <small>${plan.files.length} PDFs</small>`,files)}
${sub('buy-decisions',plan.decisionsTitle??'Reno decisions',`${plan.decisionsNote?`<p class="buy-dec-note">${h(plan.decisionsNote)}</p>`:''}<ul class="buy-decisions">${(plan.decisions??[]).map(d=>`<li><span class="buy-dec ${decClass(d.s)}">${h(d.s)}</span><div><b>${h(d.t)}</b>${d.n?`<small>${h(d.n)}</small>`:''}</div></li>`).join('')}</ul>`)}
${sub('buy-qa','Quote checks before signing',plan.contractor.map(c=>`<div class="buy-qa"><h3>${h(c.q)}</h3><p>${h(c.a)}</p></div>`).join(''))}
</div>`;}
// Everything already bought or ordered: photo, name, model, what was paid. No choices left.
// Simple list (K, 4 Dec): one plain line per item, "TV - LG 75" QNED86 Mini LED TV (75QNED86BSA)", with a small photo and a copy button,
// for WhatsApp. Bought first, then what is picked but not bought yet. Maybe items are left out.
const LABELS=[[/spot cleaner/i,'Fabric spot cleaner'],[/ugreen socket/i,'Socket station (gift)'],[/ugreen.*charger/i,'Charger'],[/sojo/i,'Accessories'],[/floor cleaner/i,'Floor cleaner'],[/toilet gel|toilet foam/i,'Toilet cleaner'],[/dish soap/i,'Dish soap'],[/glass cleaner/i,'Glass cleaner'],[/tissues/i,'Tissues'],[/body wash/i,'Body wash'],[/trublu/i,'Toilet drops'],[/chopsticks/i,'Chopsticks'],[/toilet paper/i,'Toilet paper'],[/ironing board/i,'Ironing board'],[/steam iron/i,'Iron'],[/mould spray/i,'Mould spray'],[/clothes rack/i,'Clothes rack'],[/toilet brush/i,'Toilet brush'],[/soup ladle/i,'Soup ladle'],[/bath towel/i,'Bath towels'],[/washcloth/i,'Washcloth'],[/plate holder/i,'Plate holders'],[/bedsheet/i,'Bedsheets'],[/wardrobe handle/i,'Wardrobe handles'],[/robot water point/i,'Robot water point'],[/doorbell switch/i,'Doorbell switch'],[/surface box/i,'Surface boxes'],[/air purifier|purifier cool/i,'Fan + air purifier'],[/extra switch/i,'Extra switch'],[/water heater/i,'Gas water heater'],[/door handle/i,'Door handles'],[/hand bidet|bidet spray|angle valve/i,'Bidet + valve'],[/Mino 3B|corner fan/i,'Fan'],[/pendant/i,'Pendant light'],[/plumbing parts/i,'Plumbing parts'],[/Mallia Senses|switches and sockets/i,'Switches + sockets'],[/GU10/i,'Spotlights'],[/downlight|trimless/i,'Lights'],[/curtain/i,'Curtains'],[/spot|track light/i,'Spotlights'],[/wet and dry|floor washer/i,'Wet + dry vacuum'],[/ambient strip/i,'LED strip'],[/apple tv/i,'Apple TV'],[/homepod mini/i,'HomePod mini'],[/homepod/i,'HomePod'],[/\bTV\b/,'TV'],[/fridge/i,'Fridge'],[/washer/i,'Washer'],[/robot/i,'Robot vacuum'],[/drying rack/i,'Drying rack'],[/mattress/i,'Mattress'],[/bed frame/i,'Bed frame'],[/sofa/i,'Sofa'],[/dining table|dining set/i,'Dining set'],[/wardrobe/i,'Wardrobe'],[/toilet/i,'Toilet bowl'],[/vanity|basin cabinet/i,'Basin + cabinet'],[/basin mixer|mixer tap/i,'Basin tap'],[/shower/i,'Shower set'],[/mirror cabinet/i,'Mirror cabinet'],[/bidet/i,'Bidet spray'],[/towel|roll holder/i,'Towel bar + holders'],[/corner fan/i,'Corner fan'],[/fan \+ light|ceiling fan \+ light/i,'Bathroom fan + light'],[/ceiling fan/i,'Ceiling fan'],[/downlight|dining light/i,'Lights'],[/cove/i,'Cove lights'],[/curtain/i,'Curtains'],[/aircon|starmex|system 3/i,'Aircon'],[/desk|dressing table/i,'Desk'],[/chair/i,'Chair'],[/stool/i,'Stool'],[/rack/i,'Storeroom racks'],[/cleaning/i,'Cleaning'],[/switch|socket/i,'Switches + sockets'],[/lock/i,'Door lock'],[/doorbell/i,'Doorbell'],[/stick vacuum/i,'Stick vacuum'],[/wet and dry|floor washer/i,'Wet + dry vacuum'],[/coffee table/i,'Coffee table'],[/handles/i,'Door handles'],[/mesh door/i,'Mesh door'],[/renovation/i,'Renovation']];
export const labelOf=name=>(LABELS.find(([re])=>re.test(name))??[0,'Item'])[1];
const ROOM_SHORT={living:'Living',dining:'Dining',kitchen:'Kitchen',yard:'Yard','common-bath':'Common bath','master-bath':'Master bath',ky:'KY',kx:'KX',ks:'KS',entrance:'Entrance',house:'Whole house',aircon:'',contractor:''};
export function simpleLines(plan=BUY,v={}){
 const rows=plan.rooms.flatMap(r=>r.items.map(i=>({i,r,c:choiceOf(i,v)}))).filter(x=>(x.i.ordered||!x.c.off)&&x.r.id!=='contractor'&&!x.i.merged);
 const line=({i,r,c})=>{const o=c.opt,room=ROOM_SHORT[r.id]??r.name,lab=labelOf(o.name),short=o.name.split(/: |, | \(| with | - /)[0].replace(/\s+\d+ × \d+ cm$/,''),m=(o.model||'').split(' (')[0],model=m&&m.length<=24&&!/["+]/.test(m)&&!short.includes(m)?` (${m})`:'';return {i,r,c,text:`${lab}${room&&!['TV','Fridge','Washer','Sofa','Dining set','Robot vacuum','Drying rack','Aircon','Renovation','Storeroom racks','Cleaning'].includes(lab)?` (${room})`:''} - ${short}${model}${c.qty>1?` × ${c.qty}`:''}`};};
 return {bought:rows.filter(x=>x.i.ordered).map(line),picked:rows.filter(x=>!x.i.ordered).map(line)};
}
export function simpleList(plan=BUY,v={}){
 const {bought,picked}=simpleLines(plan,v);
 const li=x=>{const p=NO_PHOTO_ROOMS.has(x.r.id)?null:photoOf(x.i.id,x.c.pick);return `<li><span class="sl-img">${p?`<img src="${h(p.src)}" alt="" loading="lazy" decoding="async">`:''}</span><span class="sl-text">${h(x.text)}</span><button type="button" class="sl-copy" data-copy="${h(x.text)}" aria-label="Copy this line">Copy</button></li>`;};
 const all=`BOUGHT\n${bought.map(x=>x.text).join('\n')}\n\nPICKED, NOT BOUGHT YET\n${picked.map(x=>x.text).join('\n')}`;
 return `<details class="buy-simple sec-fold" id="buy-simple"><summary><h2>Simple list <small>${bought.length} bought · ${picked.length} picked</small></h2></summary><p class="muted">Plain lines to copy into WhatsApp. Tap Copy on a line, or copy everything.</p><div class="sl-acts"><button type="button" class="button primary" data-copy="${h(all)}">Copy the whole list</button><button type="button" class="button secondary" data-copy="${h(`BOUGHT\n${bought.map(x=>x.text).join('\n')}`)}">Copy bought only</button></div><h3>Bought (${bought.length})</h3><ul class="sl-list">${bought.map(li).join('')}</ul><h3>Picked, not bought yet (${picked.length})</h3><ul class="sl-list">${picked.map(li).join('')}</ul></details>`;
}

export function boughtList(plan=BUY,v={}){
 const all=plan.rooms.flatMap(r=>r.items.filter(i=>i.ordered).map(i=>({i,r})));
 if(!all.length)return '';
 const rows=all.map(({i,r})=>{const c=choiceOf(i,v),o=c.opt;return `<li><a href="#it-${h(i.id)}">${NO_PHOTO_ROOMS.has(r.id)?'':`<span class="bl-img">${photoInner(photoOf(i.id,c.pick),o.name).replace(' loading="lazy"','')}</span>`}<span class="bl-text"><b>${h(o.name)}</b>${o.model?`<small>${h(o.model)}</small>`:''}<small>${h(i.bought??'Ordered, deposit paid')}${o.shop&&!(i.bought??'').includes(o.shop.split(' (')[0])?` · ${h(o.shop)}`:''}</small></span><strong>${cash(o.price*(c.qty||1),o.cur)}</strong></a></li>`;}).join('');
 return `<details class="buy-bought-top sec-fold" id="buy-bought"><summary><h2>Bought so far <small>${all.length} items</small></h2></summary><p class="muted">Done deals: no choices left. Payments and balances are on <a href="/pay">Payments</a>.</p><ul class="bl-list">${rows}</ul></details>`;
}

export function buyPage(v={},ro=false,plan=BUY,today=sgToday()){
 const t=buyTotals(plan,v);
 const rooms=plan.rooms.map(r=>{const rt=t.rooms.find(x=>x.id===r.id);return `<section class="buy-room" id="buy-${h(r.id)}" data-room="${h(r.id)}" ${secAttrs(r.name,roomColour(r.id))}><details><summary><span class="buy-room-name"><h2>${h(r.name)}</h2><small>${(()=>{const b=r.items.filter(i=>i.ordered).length,n=r.items.length-b;return `${n} to buy${b?` · ${b} bought`:''}`;})()}</small></span><strong data-room-total>${sgd(rt.total)}</strong><span class="sec-caret" aria-hidden="true"></span></summary>${(()=>{const mk=i=>item(i,plan.rate,v,ro,!NO_PHOTO_ROOMS.has(r.id),i.parts?contractorInside(i,plan):''),open=r.items.filter(i=>!i.ordered),done=r.items.filter(i=>i.ordered);return open.map(mk).join('')+(done.length?`<details class="buy-bought-fold"><summary>Bought (${done.length})</summary>${done.map(mk).join('')}</details>`:'');})()}${secClose(r.name)}</details></section>`;}).join('');

 const lists=[['buy-todo','To do'],['buy-files','Contractor files'],['buy-measure','3 Dec checklist'],['buy-dates','Sale and buy dates'],['buy-decisions','Reno decisions'],['buy-qa','Quote checks'],['buy-lights','Light types'],['buy-notes','Switches, Wi-Fi, aircon']];
 const nav=dock([{title:'Rooms',links:plan.rooms.map(r=>({href:`#buy-${r.id}`,name:r.name,meta:sgd(t.rooms.find(x=>x.id===r.id).total),colour:roomColour(r.id),sum:r.id}))},{title:'Lists and files',links:lists.map(([id,name])=>({href:`#${id}`,name}))}],
  `<details class="dock-pop dock-files"><summary class="dock-btn">Files</summary><div class="dock-sheet"><p class="dock-group">Contractor files</p>${plan.files.map(f=>`<a class="dock-file" href="${h(f.href)}" target="_blank" rel="noopener"><b>${h(f.name)}</b><small>${h(f.note)}</small></a>`).join('')}</div></details>`);
 return `<article class="buy-page" data-buy-page data-rate="${plan.rate}">
${pageHead('buy',{title:'To-buy list',sub:'What is left to buy for each room. Bought items are marked done.',help:['Tap a room to open it.','<b>Before</b> / <b>After</b> / <b>Maybe</b> = when to buy it. Maybe items are not counted. Changes save for the whole family.','<b>Pick</b> shows the other choices for an item; the recommended one is first.',`Prices in S$. RM prices are converted at RM${plan.rate} = S$1 (${out(plan.rateSource,'rate')}). "Estimate" means no exact price yet.`,'<a href="/buy.csv" download>Download the list as a spreadsheet (CSV)</a>']})}
<div class="buy-bar" data-stick><div class="buy-bar-top"><span class="buy-bar-label">Left to buy before move-in</span><strong class="buy-total" data-buy-left>${sgd(t.left)}</strong></div>
<div class="buy-bar-meta"><span class="buy-bought-sum">Bought so far: <b data-buy-bought>${sgd(t.bought)}</b></span><span class="buy-after"${t.after?'':' hidden'}>To buy after move-in: <b data-buy-after>${sgd(t.after)}</b></span><span class="buy-off" data-buy-offwrap${t.removed?'':' hidden'}>Maybe (not counted): <b data-buy-off>${sgd(t.offTotal)}</b> · <span data-buy-removed>${t.removed===1?'1 item':t.removed+' items'}</span></span><span class="buy-all">Whole list: <b data-buy-total>${sgd(t.total)}</b><b hidden data-buy-before>${sgd(t.before)}</b></span><span class="buy-est">Estimates in it: <b data-buy-est>${sgd(t.est)}</b></span><span class="buy-status" data-buy-status>${ro?'View only':'Saved'}</span></div></div>
${simpleList(plan,v)}
${moneyPanel(plan,v)}
<div class="buy-filters"><fieldset class="buy-show"><legend>When</legend>${['all',...TAGS].map(x=>`<label><input type="radio" name="buy-show" value="${x}" data-show${x==='all'?' checked':''}><span>${x==='all'?'All':x==='before'?'Before':x==='after'?'After':'Maybe'}</span></label>`).join('')}</fieldset>
<fieldset class="buy-show buy-where"><legend>Buy in</legend>${[['all','All'],['sg','Singapore'],['jb','JB']].map(([x,n])=>`<label><input type="radio" name="buy-where" value="${x}" data-where-f${x==='all'?' checked':''}><span>${n}</span></label>`).join('')}</fieldset>
<p class="buy-filter-sum" data-filter-sum hidden></p></div>
${boughtList(plan,v)}
${todoList(plan,v,ro)}
${rooms}
<h2 class="buy-more-title">Plans, checklists and notes</h2>
<a class="buy-check-link" id="buy-measure" href="/check"><b>3 Dec checklist</b><span>Keys day: what to check, ask and measure, with shared ticks</span><span aria-hidden="true">›</span></a>
${fold('buy-dates','tone-coral','Sale and buy dates',calendar(plan,today))}
${fold('buy-lights','tone-sand','Light types',`<div class="buy-lights" data-lightbox-group>${(plan.lights??[]).map(l=>`<div class="buy-light">${photo({src:l.img,ex:l.ex},l.name,'light')}<div><b>${h(l.name)}</b><span>${h(l.t)}</span></div></div>`).join('')}</div>`)}
${fold('buy-notes','tone-moss','Switches, Wi-Fi and aircon',`<ul class="buy-notes">${plan.notes.map(n=>`<li>${h(n)}</li>`).join('')}</ul>`)}
${nav}
</article>`;
}
