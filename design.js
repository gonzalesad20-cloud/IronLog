// Presentation only: reads the app's data and rearranges what is already on screen.
// Each screen gets one job and one filled button.
const shown=n=>Object.keys(H).filter(d=>H[d].ex[n]).sort().map(d=>({d,top:H[d].ex[n].reduce((a,b)=>b[0]>a[0]||(b[0]==a[0]&&b[1]>a[1])?b:a)}));
function caption(n,w){if(BARBELL.test(n))return `lb: ${barFor(n)} bar + ${Math.max(0,(w-barFor(n))/2)} per side`;return n==HELP?'lb of help':isDB(n)&&P.gear!='band'?(oneDB(n)?'lb dumbbell':'lb each dumbbell'):'lb'}
let sheet=false,gear=false,allHist=false,warmed='';
document.body.insertAdjacentHTML('beforeend','<div id="sheet" hidden role="dialog" aria-label="More options"><div></div></div><div id="tabs" hidden>'+[['today','Today'],['progress','Progress'],['log','Log']].map(([id,t])=>`<button id="tab-${id}">${t}</button>`).join('')+'</div>');
$('#after').insertAdjacentHTML('afterend','<p id="coach"></p>');
const panel=$('#sheet>div'),ago=d=>(Date.parse(DAY)-Date.parse(d))/864e5;
const lifted=()=>[...new Set(Object.keys(H).sort().reverse().flatMap(d=>Object.keys(H[d].ex)))].filter(n=>!isCardio(n)).map(n=>({n,s:shown(n)}));
const spark=(v,w,h)=>{const lo=Math.min(...v),span=Math.max(...v)-lo||1;return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline fill="none" stroke="var(--blue)" stroke-width="3" stroke-linejoin="round" points="${v.map((y,i)=>(2+i*(w-4)/(v.length-1))+','+(h-3-(y-lo)/span*(h-6))).join(' ')}"/></svg>`};
const weighted_=(n,s)=>s[s.length-1].top[0]>0&&n!=HELP;
const latest=(n,s)=>{const t=s[s.length-1].top;return (t[0]?t[0]+' lb × ':'')+t[1]};
function change(n,s){const w=weighted_(n,s),r=s.filter(x=>ago(x.d)<=28),d=r.length>1?r[r.length-1].top[w?0:1]-r[0].top[w?0:1]:0;return d>0&&n!=HELP?' · up '+d+(w?' lb':' reps'):''}

function workout(v,nav){
const i=p-1,x=X[i],n=x[0],s=S[i],h=v.querySelector('h1');if(!h)return;
if(p==1&&!s.sets.length&&warmed!=DAY&&!isCardio(n)){const d=document.createElement('div');d.innerHTML=warm(0);const box=d.querySelector('details');if(box){box.querySelector('summary').remove();v.innerHTML='<h1>Warm up</h1><div class="ex warm">'+box.innerHTML+'</div>';nav.innerHTML='<button class="back" data-go="-1">Back</button><button class="main" id="warmed">Start first lift</button>';return}}
const q=sel=>v.querySelector(sel),count=s.sets.length,full=count>=x[1],timed=EX[n]&&EX[n].unit=='seconds',weighted=!BW.test(n)||+s.w>0;
const old=Object.keys(H).filter(d=>d<DAY&&H[d].ex[n]).sort().pop(),prior=L[n]&&L[n].day!=DAY?L[n].t.split(', ')[0]:old?H[old].ex[n][0][0]+' × '+H[old].ex[n][0][1]:'';
const coachLine=q('[role=status]');$('#coach').textContent=coachLine?coachLine.textContent.replace(/^Coach:\s*/,''):'';
// Everything that isn't logging goes behind the ⋯ button
const extra=[],take=sel=>v.querySelectorAll(sel).forEach(e=>extra.push(e));
const swapCard=[...v.querySelectorAll('[data-s]')][0];
if(swapCard){extra.push(swapCard.closest('.ex'))}else{take('[data-pick],[data-fav],[data-forever],[data-h],details,#ssw');
[...v.querySelectorAll('p')].forEach(e=>{if(/^(Works:|Take turns|Straight sets)/.test(e.textContent)||e.querySelector('[data-bar]'))extra.push(e)});
const bar=q('[data-bar]');if(bar){const r=bar.closest('.row');r.querySelector('span').textContent='Bar (lb)';extra.push(r)}}
const keep=[...v.querySelectorAll('[role=alert],[data-ok],[data-use]')],undo=q('[data-u]'),four=q('.four'),ask=q('.ask'),done=q('[data-l]')&&isCardio(n)?q('[data-l]'):null;
const reps=[...v.querySelectorAll('.row')].find(r=>r.querySelector('[data-k="r"],[data-a$=",r,1"]'));
const stepper=(k,label,ph)=>`<div class="hero-step"><button data-a="${i},${k},-1" aria-label="Less ${label}">−</button><input class="big" inputmode="decimal" data-i="${i}" data-k="${k}" aria-label="${label}" placeholder="${ph}" value="${+s[k]?s[k]:''}"><button data-a="${i},${k},1" aria-label="More ${label}">+</button></div>`;
panel.replaceChildren(...(sheet?extra:[]));if(sheet){panel.insertAdjacentHTML('beforeend','<button id="shut">Close</button>');panel.querySelectorAll('details').forEach(d=>d.open=true)}
v.innerHTML=`<div class="top"><div><p>Exercise ${p} of ${X.length}</p><h1>${n}</h1></div><button id="more" aria-label="More: swap, how to, pain">⋯</button></div><div class="segs" role="img" aria-label="${count} of ${x[1]} sets done">${Array.from({length:x[1]},(_,k)=>`<i class="${k<count?'on':k==count?'now':''}"></i>`).join('')}</div>`;
keep.forEach(e=>v.append(e));
if(!full&&!hurt[i]){
if(isCardio(n)){v.insertAdjacentHTML('beforeend',`<p>${x[3]} minutes, steady pace</p>`);if(reps)v.append(reps);if(done){done.textContent='Done';v.append(done)}}
else{v.insertAdjacentHTML('beforeend',weighted?stepper('w','weight','Set weight')+`<p class="cap">${caption(n,+s.w||0)}</p>`:stepper('r',timed?'seconds':'reps','0')+`<p class="cap">${timed?'seconds':'reps'}</p>`);
if(weighted&&reps)v.append(reps);
v.insertAdjacentHTML('beforeend',`<p class="aim">Target ${x[2]}${timed?' sec':''}${prior?' · Last '+prior:''}</p>`);
if(ask&&four){ask.textContent=timed?'Log set: how did it feel?':'Log set: reps left?';v.append(ask,four)}}}
else v.insertAdjacentHTML('beforeend',`<p class="aim">${full?'All sets done':'Skipped for today'}</p>`);
if(undo){undo.textContent='Undo last set';v.append(undo)}
const next=nav.querySelector('.main');if(next&&!full&&!hurt[i]){next.className='text';next.textContent=p==X.length?'Finish':'Skip'}}

function today(v,nav){
const box=v.firstElementChild,go=$('#go');if(!box||!go)return;
const prof=rd('ironlog-prof',{}),cy=typeof cycle=='function'?cycle():null,done=S.reduce((a,s)=>a+s.sets.length,0),card_=id=>{const e=box.querySelector('#'+id);return e&&e.closest('.ex')};
const status=[...box.querySelectorAll('.ex')].find(e=>/^(Take a rest|Easy day)/.test(e.textContent)),safe=card_('cleared'),grad=card_('grad'),short=box.querySelector('#short');
const lift=lifted().find(l=>l.s.length>1),first=X.slice(0,3);
v.innerHTML=`<p>${NOW.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}${cy&&cy.day?' · Day '+cy.day+' of 7':''}</p><h1>${title(NAME)}</h1><p>${X.length} exercises${PL.minutes&&!SHORT?' · '+PL.minutes+' min':''}${done?' · '+done+' of '+total+' sets done':''}</p>${!done&&(SHORT||short)?`<div class="toggle"><button id="full" aria-pressed="${!SHORT}">Full</button><button id="${SHORT?'is-short':'short'}" aria-pressed="${SHORT}">3 lifts</button></div>`:''}`;
if(status)v.append(status);if(grad){grad.querySelectorAll('.main').forEach(b=>b.classList.add('quiet'));v.append(grad)}
v.insertAdjacentHTML('beforeend',`<div class="plan">${first.map(x=>`<div><span>${x[0]}</span><span>${isCardio(x[0])?x[3]+' min':x[1]+' × '+x[2]}</span></div>`).join('')}</div><button class="text" id="plan">See all ${X.length}</button>`);
if(lift&&!safe&&!grad)v.insertAdjacentHTML('beforeend',`<div class="ex trend"><p>${esc(lift.n)}: ${latest(lift.n,lift.s)}</p>${spark(lift.s.slice(-6).map(a=>a.top[weighted_(lift.n,lift.s)?0:1]),300,70)}</div>`);
nav.innerHTML='';if(safe){v.querySelector('h1').nextElementSibling.after(safe);safe.querySelector('.main').removeAttribute('style')}else{go.removeAttribute('style');nav.append(go)}}

// Progress: the win, this week, lifts, muscles, recent workouts
const row=d=>`<details><summary>${nice(d)} · ${Object.keys(H[d].ex).length} exercises</summary>${Object.entries(H[d].ex).map(([n,s])=>line(esc(n),s.map(([w,r])=>isCardio(n)?r+' min':w?w+'×'+r:r).join(', '))).join('')}</details>`;
function dashboard(){const days=Object.keys(H).sort(),week=days.filter(d=>ago(d)>=0&&ago(d)<7),lifts=lifted();
let win=week.length?week.length+(week.length>1?' workouts':' workout')+' this week':days.length?'Good to have you back':'Your first win starts today',best=0;
lifts.forEach(({n,s})=>{if(n==HELP||s.length<2)return;const a=s[s.length-2].top,b=s[s.length-1];if(ago(b.d)<7&&b.top[0]-a[0]>best){best=b.top[0]-a[0];win=n+' up '+best+' lb'}});
if(!best)for(const{n,s}of lifts){if(n==HELP||s.length<2)continue;const a=s[s.length-2].top,b=s[s.length-1];if(ago(b.d)<7&&b.top[0]==a[0]&&b.top[1]>a[1]){win=n+': '+(b.top[1]-a[1])+' more reps';break}}
const goal=schedule(P.goal=='both'?'muscle':P.goal,P.days,P.own,P.exp=='new').nums.length;
const dots=[6,5,4,3,2,1,0].map(k=>{const d=new Date(Date.parse(DAY)-k*864e5),key=d.toISOString().slice(0,10);return `<span><i class="${H[key]?'on':''}">${H[key]?'✓':''}</i>${d.toLocaleDateString('en-US',{weekday:'narrow',timeZone:'UTC'})}</span>`}).join('');
const item=({n,s})=>line(esc(n)+'<br><small>'+latest(n,s)+change(n,s)+'</small>',s.length>2?spark(s.slice(-6).map(a=>a.top[weighted_(n,s)?0:1]),64,24):'');
const trending=lifts.filter(l=>l.s.length>1),top=trending.slice(0,3),rest=lifts.filter(l=>!top.includes(l));
const map=progress().match(/<svg viewBox="0 0 240 250"[\s\S]*?<\/svg>/)[0].replace('max-width:340px','max-width:150px');
return `<div class="top"><h1>${esc(win)}</h1><button id="gear" aria-label="Settings">⚙</button></div><p>${week.length} of ${goal} workouts</p><div class="dots">${dots}</div>`
+(lifts.length?card('Getting stronger',top.map(item).join('')+(rest.length?`<details><summary>See all</summary>${rest.map(item).join('')}</details>`:'')):'')
+card('Muscles this week',map+`<details><summary>Sets per muscle</summary>${weekly(week)}</details>`)
+(days.length||A.length?card('Recent workouts',days.slice(-3).reverse().map(row).join('')+'<button class="text" id="allh">All history</button>'):'')
+(P.goal=='weight_loss'?weightCard():'')}
function progressScreen(v,nav){
const keepers=['#wt','#bk','#rs','#prof','#mix'].map(q=>v.querySelector(q)).filter(Boolean).map(e=>e.closest('label')||e);nav.innerHTML='';
if(gear){v.innerHTML='<h1>Settings</h1>';v.append(...keepers);v.insertAdjacentHTML('beforeend',`<p id="sync">${note}</p>`);nav.innerHTML='<button class="back" id="unsub">Back</button>'}
else if(allHist){const month=d=>new Date(d+'T12:00').toLocaleDateString('en-US',{month:'long',year:'numeric'}),days=Object.keys(H).sort().reverse();
v.innerHTML='<h1>All history</h1>'+days.map((d,k)=>(k&&month(days[k-1])==month(d)?'':`<p><b>${month(d)}</b></p>`)+row(d)).join('')+(A.length?card('Activities',[...A].sort((a,b)=>b.date.localeCompare(a.date)).map(a=>line(`${a.type}, ${nice(a.date)}<br><small>${a.min} min</small>`,`<button data-del="${a.id}">${gone==a.id?'Tap to confirm':'Delete'}</button>`)).join('')):'');nav.innerHTML='<button class="back" id="unsub">Back</button>'}
else v.innerHTML=dashboard()}

layers.push(()=>{const v=$('#view'),nav=$('#nav'),tabs=$('#tabs');nav.classList.remove('homenav');
const inWorkout=!home&&!dash&&!past&&!acting&&!jl&&!building&&step_<0&&p>0&&p<=X.length;
if(!inWorkout){sheet=false;panel.replaceChildren();$('#coach').textContent=''}
let tab='';
if(step_>=0){nav.innerHTML=step_?'<button class="back" id="obk">Back</button>':''}
else if(past||acting){tab='log';$('#bar').hidden=true;v.querySelector('h1').textContent='Log';
v.querySelector('h1').insertAdjacentHTML('afterend',`<div class="toggle"><button id="loglift" aria-pressed="${!acting}">Lifting</button><button id="logact" aria-pressed="${acting}">Activity</button></div>`);
[...v.querySelectorAll('p')].filter(e=>e.textContent=='One exercise at a time.').forEach(e=>e.remove());nav.querySelectorAll('#px,#acx').forEach(e=>e.remove())}
else if(building||jl){}
else if(dash){tab='progress';progressScreen(v,nav)}
else if(home){tab='today';today(v,nav)}
else if(inWorkout){$('#bar').hidden=true;workout(v,nav)}
else if(p==0){$('#bar').hidden=true}
else{const s=v.querySelector('svg[viewBox="0 0 240 250"]');if(s)s.style.maxWidth='170px';[...v.querySelectorAll('p')].filter(e=>e.textContent.startsWith('Add your body weight')).forEach(e=>e.remove())}
$('#sheet').hidden=!sheet;tabs.hidden=!tab;tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.id=='tab-'+tab?'page':'false'));
fade()});
// Fade the bottom edge when there is more below, so nothing looks cut off
function fade(){const v=$('#view');v.classList.toggle('more',v.scrollHeight-v.scrollTop-v.clientHeight>4)}
$('#view').addEventListener('scroll',fade);
document.addEventListener('click',e=>{if(e.target.id=='sheet'){sheet=false;picking=-1;draw();return}
const b=e.target.closest('button');if(!b)return;const id=b.id,d=b.dataset,off=()=>{dash=past=acting=jl=gear=allHist=false};
if(id.startsWith('tab-')){off();home=true;if(id=='tab-progress')dash=true;if(id=='tab-log'){past=true;msg=''}$('#view').scrollTop=0}
else if(id=='loglift'){acting=false;past=true}else if(id=='logact'){past=false;acting=true;amsg='';G={}}
else if(id=='acs'){if(acting)return;past=false}
else if(id=='more')sheet=true;else if(id=='shut'){sheet=false;picking=-1}
else if(d.s!==undefined||d.h!==undefined||d.go)sheet=false;
else if(id=='warmed')warmed=DAY;
else if(id=='gear')gear=true;else if(id=='allh'){allHist=true;$('#view').scrollTop=0}else if(id=='unsub')gear=allHist=false;
else if(id=='prof')gear=false;
else if(id=='obk')step_--;
else if(id=='full'){if(!SHORT)return;localStorage.removeItem(KEY+'-short');['','-p'].forEach(k=>localStorage.removeItem(KEY+k));location.reload();return}
else if(d.pick===undefined&&d.fav===undefined&&d.forever===undefined&&!d.a&&!d.del&&id!='ssw')return;
draw()});
draw();
