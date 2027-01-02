// Presentation only: reads the app's data and rearranges what is already on screen.
// Each screen gets one job and one filled button.
const shown=n=>Object.keys(H).filter(d=>H[d].ex[n]).sort().map(d=>({d,top:H[d].ex[n].reduce((a,b)=>b[0]>a[0]||(b[0]==a[0]&&b[1]>a[1])?b:a)}));
function caption(n,w){if(BARBELL.test(n))return `lb: ${barFor(n)} bar + ${Math.max(0,(w-barFor(n))/2)} per side`;return n==HELP?'lb of help':isDB(n)&&P.gear!='band'?(oneDB(n)?'lb dumbbell':'lb each dumbbell'):'lb'}
let sheet=false,gear=false,allHist=false,warmed='',expand=false,lift=null,kind=null,dot=null;
const touched={},secs=n=>EX[n]&&EX[n].unit=='seconds'?' sec':'';
document.body.insertAdjacentHTML('beforeend','<div id="sheet" hidden role="dialog" aria-label="More options"><div></div></div><div id="tabs" hidden>'+[['today','Today'],['progress','Progress'],['log','Log']].map(([id,t])=>`<button id="tab-${id}">${t}</button>`).join('')+'</div>');
$('#after').insertAdjacentHTML('afterend','<p id="nextset"></p><p id="coach"></p><button class="text" id="more30">+30 sec</button>');
const panel=$('#sheet>div'),ago=d=>(Date.parse(DAY)-Date.parse(d))/864e5;
const lifted=()=>[...new Set(Object.keys(H).sort().reverse().flatMap(d=>Object.keys(H[d].ex)))].filter(n=>!isCardio(n)).map(n=>({n,s:shown(n)}));
const day_=d=>nice(d),unit=(n,w)=>!w?'reps':n==HELP?'lb of help':isDB(n)&&!oneDB(n)&&P.gear!='band'?'lb each':'lb';
// Heavy (6 reps or fewer) and lighter days use different weights, so they are never joined
function history_(n){const all=Object.keys(H).filter(d=>H[d].ex[n]).sort().map(d=>{const s=H[d].ex[n],top=s.reduce((a,b)=>(n==HELP?b[0]<a[0]:b[0]>a[0])||(b[0]==a[0]&&b[1]>a[1])?b:a);return{d,top,k:Math.max(...s.map(x=>x[1]))<=6?'s':'v'}});
const last=all[all.length-1],kinds=[...new Set(all.map(a=>a.k))];return{all,last,kinds}}
function series(n,k){const h=history_(n),use=k||h.last.k,pts=h.all.filter(a=>a.k==use).slice(-12),w=pts.some(a=>a.top[0]>0),val=a=>a.top[w?0:1],first=pts[0],end=pts[pts.length-1];
return{n,pts,kinds:h.kinds,k:use,w,val,u:unit(n,w),first,end,d:val(end)-val(first)}}
const delta=s=>s.pts.length<2?'':s.d==0?`Holding at ${s.val(s.end)} ${s.u}`:`${s.d>0?'+':'−'}${Math.abs(s.d)} ${s.u} since ${day_(s.first.d)}`;
const span=s=>s.pts.length<2?`${s.val(s.end)} ${s.u} · one session so far`:s.d==0?delta(s):`${s.val(s.first)} → ${s.val(s.end)} ${s.u}`;
function liftScreen(){const s=series(lift,kind),sel=s.pts[dot??s.pts.length-1]||s.end,vals=s.pts.map(s.val),lo=Math.min(...vals),hi=Math.max(...vals),
x=i=>48+i*270/Math.max(1,s.pts.length-1),y=v=>hi==lo?70:120-(v-lo)/(hi-lo)*100;
const chart=s.pts.length<3?'':`<p><b>Top set, ${s.u}</b></p><svg viewBox="0 0 330 150" width="100%" role="img" aria-label="Top set by date, ${vals.join(', ')} ${s.u}">${[...new Set([lo,hi])].map(v=>`<path d="M44 ${y(v)}H326" stroke="var(--line)"/><text x="0" y="${y(v)+4}" font-size="12" fill="var(--dim)">${v}</text>`).join('')}<polyline fill="none" stroke="var(--blue)" stroke-width="3" points="${vals.map((v,i)=>x(i)+','+y(v)).join(' ')}"/>${vals.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="${s.pts[i]==sel?8:5}" fill="var(--blue)"/><circle data-dot="${i}" cx="${x(i)}" cy="${y(v)}" r="14" fill="transparent"/>`).join('')}<text x="44" y="146" font-size="12" fill="var(--dim)">${day_(s.first.d)}</text><text x="326" y="146" text-anchor="end" font-size="12" fill="var(--dim)">${day_(s.end.d)}</text></svg>`;
return `<button class="text back-top" id="unlift">‹ Progress</button><h1>${esc(lift)}</h1>${s.kinds.length>1?`<div class="toggle">${[['v','Higher reps'],['s','Heavier']].map(([k,t])=>`<button data-kind="${k}" aria-pressed="${s.k==k}">${t}</button>`).join('')}</div>`:''}<p class="aim">${s.pts.length<2?'One session so far.':s.pts.length<3?span(s):delta(s)}</p>${s.n==HELP?'<p>Lower is better.</p>':''}${chart}<p class="aim">${day_(sel.d)} · ${sel.top[0]?sel.top[0]+' '+unit(lift,true)+' × ':''}${sel.top[1]}${secs(lift)||' reps'}</p>`}

// Last top set before today, as "135 lb × 8"
const setText=(n,[w,r])=>(w?w+' '+unit(n,w)+' × ':'')+r+(secs(n)||(w?'':' reps'));
const lastTime=n=>{const a=history_(n).all.filter(a=>a.d<DAY).pop();return a?'Last: '+setText(n,a.top):'First time'};
function nextSet(){let i=p-1;if(!end||!X[i])return '';if(S[i].sets.length>=X[i][1])i=p;const x=X[i];if(!x)return '';const n=x[0];
if(isCardio(n))return x[3]+' min';const w=+S[i].w;return (w?w+' '+unit(n,w)+' · ':'')+x[2]+(secs(n)||' reps')}
// What changed against last time, and what to try next. Same rule as the starting weights: all sets at the top of the range
function review(){const t=H[DAY];if(!t)return '';const rows=X.map((x,i)=>{const n=x[0],sets=t.ex[n];if(!sets||isCardio(n))return null;
const h=history_(n),now=h.all.find(a=>a.d==DAY),old=h.all.filter(a=>a.d<DAY&&a.k==now.k).pop(),[w,r]=now.top,help=n==HELP;
let diff='First time',good=0;if(old){const dw=w-old.top[0],dr=r-old.top[1];good=(help?dw<0:dw>0)||(!dw&&dr>0);
diff=dw?(dw>0?'+':'−')+Math.abs(dw)+(help?' lb of help':' lb'):dr?(dr>0?'+':'−')+Math.abs(dr)+(secs(n)?' sec':Math.abs(dr)==1?' rep':' reps'):'same as last time'}
const hi=+x[2].split('–')[1],u=inc(n),ready=w&&!BW.test(n)&&sets.length>=x[1]&&sets.every(s=>s[1]>=hi+(u>w*.1?2:0)&&(s[2]??1)>=1);
const next=ready?'try '+Math.max(0,help?w-u:w+u)+' '+unit(n,w):sets.length<x[1]?'finish all '+x[1]+' sets':r<hi?'aim for '+setText(n,[w,r+1]):'get '+hi+(secs(n)?' seconds':' reps')+' on every set';
return{good,h:line(esc(n)+'<br><small>Next time, '+next+'</small>',setText(n,now.top)+'<br><small>'+diff+'</small>')}}).filter(Boolean).sort((a,b)=>b.good-a.good);
return rows.length?card('What changed',rows.slice(0,3).map(r=>r.h).join('')+(rows.length>3?`<details><summary>See all ${rows.length}</summary>${rows.slice(3).map(r=>r.h).join('')}</details>`:'')):''}

// Lighter sets before the first lifts, on one line
const rampText=i=>[...warm(i).matchAll(/Do (\d+) easy reps with (.*?)\.<\/p>/g)].map(([,r,w])=>r+' × '+w.replace(/(\d+)% of your working weight/,(m,q)=>q<60?'light':q<80?'medium':'heavy')).join(' · ').replace(/ lb(?= ·)/g,'');
let capText=null;
// Shrink a number until it fits its box
const ruler=document.createElement('canvas').getContext('2d');
function fitText(){document.querySelectorAll('#view input:not([type]),#view input[inputmode],#sheet input[inputmode]').forEach(e=>{e.style.fontSize='';if(!e.value||!e.clientWidth)return;const c=getComputedStyle(e),size=parseFloat(c.fontSize);ruler.font=c.fontWeight+' '+size+'px '+c.fontFamily;const w=ruler.measureText(e.value).width,room=e.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)-10;if(w>room)e.style.fontSize=Math.floor(size*room/w)+'px'})}
document.addEventListener('input',e=>{if(!e.target.matches('input'))return;fitText();const c=$('#view button.cap');if(c&&capText&&e.target.dataset.k=='w')c.textContent=capText(+e.target.value||0)+' ›';
const r=$('#view .ramp span');if(r&&e.target.dataset.k=='w')r.textContent=rampText(p-1)});
// Back returns to the exercise you just came from, which supersets make different from the one above it in the list
let trail=[],at=0,backing=false;
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.go!='-1'||home||p<1||p>X.length)return;
if(trail.length){const to=trail.pop();backing=to!=p;p=to+1}else if(p==1&&warmed==DAY&&!S[0].sets.length){warmed='';p=2}},true);
function workout(v,nav){
const i=p-1,x=X[i],n=x[0],s=S[i],h=v.querySelector('h1');if(!h)return;
if(p==1&&!s.sets.length&&warmed!=DAY&&!isCardio(n)&&warmList()){v.innerHTML='<h1>Warm up</h1><p>Do these before your first lift.</p><div class="ex warm">'+warmList()+'</div>';nav.innerHTML='<button class="back" data-go="-1">Back</button><button class="main" id="warmed">Start first lift</button>';return}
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
const stepper=(k,label,ph)=>`<div class="hero-step"><button data-a="${i},${k},-1" aria-label="Less ${label}">−</button><input class="big" inputmode="decimal" data-i="${i}" data-k="${k}" aria-label="${label}" placeholder="${ph}" value="${+s[k]?s[k]:''}"${k=='r'&&!touched[i+':'+count]?' data-aim':''}><button data-a="${i},${k},1" aria-label="More ${label}">+</button></div>`;
const barCap=w=>{const b=barFor(n);return w<=b?(prior?b+' lb bar, no plates':'Empty bar. Add plates as needed.'):b+' lb bar and '+(w-b)/2+' lb on each side'};
capText=barCap;
if(reps){const t=!!touched[i+':'+count],lab=reps.querySelector('span');lab.textContent=t?(timed?'Seconds':'Reps'):timed?'Suggested seconds':'Suggested reps';if(!t)reps.querySelector('input').dataset.aim=''}
panel.replaceChildren(...(sheet?extra:[]));if(sheet){panel.insertAdjacentHTML('beforeend','<button id="shut">Close</button>');const how=[...panel.querySelectorAll('details')].find(d=>/How to/.test(d.textContent)),works=[...panel.children].find(e=>e.textContent.startsWith('Works:'));if(how&&works)how.append(works);
const warmup=[...panel.querySelectorAll('details')].find(d=>/Warm up/.test(d.textContent));if(warmup)warmup.querySelector('summary').textContent='Warm up';panel.querySelectorAll('button').forEach(b=>b.removeAttribute('style'))}
v.innerHTML=`<div class="top"><div><p>Exercise ${p} of ${X.length}</p><h1>${n}</h1><p>Target ${x[2]}${timed?' sec':isCardio(n)?'':' reps'}${prior?' · Last '+prior:''}</p></div><button id="more" aria-label="More: swap, how to, pain">⋯</button></div><div class="segs" role="img" aria-label="${count} of ${x[1]} sets done">${Array.from({length:x[1]},(_,k)=>`<i class="${k<count?'on':k==count?'now':''}"></i>`).join('')}</div>${full?'':`<p class="setno">Set ${count+1} of ${x[1]}</p>`}`;
if(!count&&!hurt[i]&&rampText(i))v.insertAdjacentHTML('beforeend',`<p class="ramp"><b>Warm-up:</b> <span>${rampText(i)}</span></p>`);
keep.forEach(e=>v.append(e));
if(!full&&!hurt[i]){
if(isCardio(n)){v.insertAdjacentHTML('beforeend',`<p>${x[3]} minutes, steady pace</p>`);if(reps)v.append(reps);if(done){done.textContent='Done';v.append(done)}}
else{v.insertAdjacentHTML('beforeend',weighted?stepper('w','weight','Set weight')+(BARBELL.test(n)?`<button class="text cap" id="more">${barCap(+s.w||0)} ›</button>`:`<p class="cap">${caption(n,+s.w||0)}</p>`):stepper('r',timed?'seconds':'reps','0')+`<p class="cap">${timed?'seconds':'reps'}</p>`);
if(weighted&&reps)v.append(reps);
if(ask&&four){ask.textContent=timed?'How did it feel? Tap to save.':'How many more could you do? Tap to save.';v.append(ask,four)}}}
else v.insertAdjacentHTML('beforeend',`<p class="aim">${full?'All sets done':'Skipped for today'}</p>`);
if(undo){undo.textContent='Undo last set';v.append(undo)}
const next=nav.querySelector('.main');if(next&&!full&&!hurt[i]){next.className='text';next.textContent=p==X.length?'Finish':'Skip exercise'}}

function today(v,nav){
const box=v.firstElementChild,go=$('#go');if(!box||!go)return;
const prof=rd('ironlog-prof',{}),cy=typeof cycle=='function'?cycle():null,done=S.reduce((a,s)=>a+s.sets.length,0),card_=id=>{const e=box.querySelector('#'+id);return e&&e.closest('.ex')};
const status=[...box.querySelectorAll('.ex')].find(e=>/^(Take a rest|Easy day)/.test(e.textContent)),safe=card_('cleared'),grad=card_('grad'),short=box.querySelector('#short');
const [name,phase]=title(NAME).split(' · '),list=expand?X:X.slice(0,3);
v.innerHTML=`<p>${NOW.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</p><h1>${name}</h1>${phase?`<p>${phase}</p>`:''}<p>${X.length} exercises${PL.minutes&&!SHORT?' · about '+PL.minutes+' min':''}${done?' · '+done+' of '+total+' sets done':''}</p>`;
if(status)v.append(status);if(grad){grad.querySelectorAll('.main').forEach(b=>b.classList.add('quiet'));v.append(grad)}
v.insertAdjacentHTML('beforeend',`<div class="plan">${list.map(x=>`<div><span>${x[0]}${isCardio(x[0])?'':`<small>${lastTime(x[0])}</small>`}</span><span>${isCardio(x[0])?x[3]+' min':x[1]+' × '+x[2]+secs(x[0])}</span></div>`).join('')}</div>${X.length>3?`<button class="text" id="expand">${expand?'Show less':'+ '+(X.length-3)+' more ▾'}</button>`:''}${!done&&(SHORT||short)?`<button class="text" id="${SHORT?'full':'short'}">${SHORT?'Do the full workout':'Short on time? Do 3 lifts'}</button>`:''}`);
nav.innerHTML='';if(safe){v.querySelector('h1').nextElementSibling.after(safe);safe.querySelector('.main').removeAttribute('style')}else{go.removeAttribute('style');nav.append(go)}}

// Progress: the win, this week, lifts, muscles, recent workouts
const label=d=>(H[d].workout?title(H[d].workout).split(' · ')[0]:'Lifting')+' · '+Object.values(H[d].ex).flat().length+(Object.values(H[d].ex).flat().length==1?' set':' sets');
const row=d=>`<details><summary>${day_(d)} · ${label(d)}</summary>${Object.entries(H[d].ex).map(([n,s])=>line(esc(n),s.map(([w,r])=>isCardio(n)?r+' min':(w?w+' lb × ':'')+r+(secs(n)||(w?'':' reps'))).join(', '))).join('')}</details>`;
const act=a=>line(`${day_(a.date)} · ${a.type} · ${a.min} min`,`<button data-del="${a.id}">${gone==a.id?'Tap to confirm':'Delete'}</button>`);
const recent=()=>[...Object.keys(H).map(d=>({d,h:row(d)})),...A.map(a=>({d:a.date,h:act(a)}))].sort((a,b)=>b.d.localeCompare(a.d));
function dashboard(){const days=Object.keys(H).sort(),week=days.filter(d=>ago(d)>=0&&ago(d)<7),lifts=lifted().map(l=>series(l.n));
let win=week.length?week.length+(week.length>1?' workouts':' workout')+' this week':days.length?'No workouts this week':'No workouts yet';
const gain=lifts.filter(s=>s.n!=HELP&&s.pts.length>1&&s.d>0&&ago(s.end.d)<7).sort((a,b)=>b.d-a.d)[0];if(gain)win=gain.n+' '+delta(gain);
const goal=schedule(P.goal=='both'?'muscle':P.goal,P.days,P.own,P.exp=='new').nums.length;
const dots=[6,5,4,3,2,1,0].map(k=>{const d=new Date(Date.parse(DAY)-k*864e5),key=d.toISOString().slice(0,10);return `<span><i class="${H[key]?'on':''}${k?'':' today'}" aria-label="${d.getUTCDate()}${H[key]?', completed':''}">${H[key]?'✓':d.getUTCDate()}</i>${d.toLocaleDateString('en-US',{weekday:'narrow',timeZone:'UTC'})}</span>`}).join('');
const item=s=>`<button class="liftrow" data-lift="${esc(s.n)}"><span>${esc(s.n)}<small>${span(s)}</small></span><b>›</b></button>`;
const map=progress().match(/<svg viewBox="0 0 240 250"[\s\S]*?<\/svg>/)[0].replace('max-width:340px','max-width:150px');
return `<div class="top"><h1>${esc(win)}</h1><button id="gear" aria-label="Settings">⚙</button></div><p>${week.length} of ${goal} workouts this week</p><div class="dots">${dots}</div>`
+(lifts.length?card('Your lifts',lifts.slice(0,3).map(item).join('')+(lifts.length>3?`<details><summary>See all ${lifts.length}</summary>${lifts.slice(3).map(item).join('')}</details>`:'')):'')
+card('Muscles this week',map+`<p><span style="color:var(--blue)">●</span> Trained</p><details><summary>Sets per muscle</summary>${weekly(week)}</details>`)
+(days.length||A.length?card('Recent',recent().slice(0,3).map(r=>r.h).join('')+'<button class="text" id="allh">All history ›</button>'):'')
+(P.goal=='weight_loss'?weightCard():'')}
function progressScreen(v,nav){
const keepers=['#wt','#bk','#rs','#prof','#mix'].map(q=>v.querySelector(q)).filter(Boolean).map(e=>e.closest('label')||e);nav.innerHTML='';
const back='<button class="text back-top" id="unsub">‹ Progress</button>';
if(gear){v.innerHTML=back+'<h1>Settings</h1><div class="rows"></div>';const r=v.querySelector('.rows');r.append(...keepers);
const rs=r.querySelector('#rs');if(rs){const l=rs.closest('label');l.className='file';l.replaceChildren('Restore backup',rs)}
const mix=r.querySelector('#mix');if(mix)mix.insertAdjacentHTML('afterend','<p>Changes some smaller lifts next time.</p>');
r.querySelectorAll('button').forEach(b=>b.removeAttribute('style'));v.insertAdjacentHTML('beforeend',`<p id="sync">${note}</p>`)}
else if(allHist){const month=d=>new Date(d+'T12:00').toLocaleDateString('en-US',{month:'long',year:'numeric'}),all=recent();
v.innerHTML=back+'<h1>All history</h1>'+all.map((r,k)=>(k&&month(all[k-1].d)==month(r.d)?'':`<p><b>${month(r.d)}</b></p>`)+r.h).join('')}
else if(lift){v.innerHTML=liftScreen()}
else v.innerHTML=dashboard()}

layers.push(()=>{const v=$('#view'),nav=$('#nav'),tabs=$('#tabs');
if(p!=at){if(!backing&&at>0&&p>0&&at<=X.length)trail.push(at);if(!p)trail=[];at=p}backing=false;nav.classList.remove('homenav');
if(building||step_>=0){if(building||step_||PR){v.insertAdjacentHTML('afterbegin','<button class="text back-top" id="obk">‹ Back</button>')}}
const inWorkout=!home&&!dash&&!past&&!acting&&!jl&&!building&&step_<0&&p>0&&p<=X.length;
if(!inWorkout){sheet=false;panel.replaceChildren();$('#coach').textContent=''}
let tab='';
if(step_>=0){nav.innerHTML=''}
else if(past||acting){tab='log';$('#bar').hidden=true;v.querySelector('h1').textContent='Add past training';
v.querySelector('h1').insertAdjacentHTML('afterend',`<div class="toggle"><button id="loglift" aria-pressed="${!acting}">Lifting</button><button id="logact" aria-pressed="${acting}">Activity</button></div>`);
[...v.querySelectorAll('p')].filter(e=>e.textContent=='One exercise at a time.').forEach(e=>e.remove());nav.querySelectorAll('#px,#acx').forEach(e=>e.remove())}
else if(building||jl){}
else if(dash){tab='progress';progressScreen(v,nav)}
else if(home){tab='today';today(v,nav)}
else if(inWorkout){$('#bar').hidden=true;workout(v,nav)}
else if(p==0){$('#bar').hidden=true;const h=nav.querySelector('#home');if(h)h.textContent='‹ Today';v.querySelectorAll('.plan span+span,section span+span').forEach(e=>{const n=e.previousElementSibling.textContent;if(secs(n)&&!/sec/.test(e.textContent))e.textContent+=' sec'})}
else{const s=v.querySelector('svg[viewBox="0 0 240 250"]');if(s)s.style.maxWidth='170px';[...v.querySelectorAll('p')].filter(e=>e.textContent.startsWith('Add body weight')).forEach(e=>e.remove());
const sets=S.reduce((a,s)=>a+s.sets.length,0),h=v.querySelector('h1');if(h&&sets*2<total){h.textContent='Ended early';h.nextElementSibling.textContent=sets+' of '+total+' sets · '+title(NAME).split(' · ')[0];v.querySelectorAll('.ex').forEach(e=>{if(!e.isConnected)return;if(/^Sets done/.test(e.textContent))e.parentElement.remove();else if(/^New bests/.test(e.textContent))e.remove()});
nav.innerHTML='<button class="back" id="home">Done</button><button class="main" id="resume">Resume</button>'}
else{const html=review();if(html){v.querySelectorAll('.ex').forEach(e=>{if(e.isConnected&&/^New bests/.test(e.textContent))e.remove()});const map_=v.querySelector('svg[viewBox="0 0 240 250"]');map_?map_.insertAdjacentHTML('beforebegin',html):v.insertAdjacentHTML('beforeend',html)}}}
const nx=nextSet();$('#nextset').textContent=nx;$('#nextset').hidden=!nx;$('#sheet').hidden=!sheet;tabs.hidden=!tab;tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.id=='tab-'+tab?'page':'false'));
fitText();fade()});
// Fade the bottom edge when there is more below, so nothing looks cut off
function fade(){const v=$('#view');v.classList.toggle('more',v.scrollHeight-v.scrollTop-v.clientHeight>4)}
$('#view').addEventListener('scroll',fade);
document.addEventListener('click',e=>{if(e.target.id=='sheet'){sheet=false;picking=-1;draw();return}
const b=e.target.closest('button');if(!b||b.dataset.dot!==undefined)return;const id=b.id,d=b.dataset,off=()=>{dash=past=acting=jl=gear=allHist=false};
if(d.a&&d.a.split(',')[1]=='r')touched[d.a.split(',')[0]+':'+S[d.a.split(',')[0]].sets.length]=1;
if(d.u!==undefined)delete touched[d.u+':'+S[d.u].sets.length];
if(id=='more30'){if(end){end+=30000;dur+=30000;tick()}return}
if(d.lift){lift=d.lift;kind=dot=null;$('#view').scrollTop=0}else if(d.kind){kind=d.kind;dot=null}else if(id=='unlift')lift=null;
else if(id=='expand')expand=!expand;
else if(id=='resume'){home=false;const k=X.findIndex((x,j)=>S[j].sets.length<x[1]&&!hurt[j]);p=k<0?1:k+1;save()}
else if(id.startsWith('tab-')){off();lift=null;home=true;if(id=='tab-progress')dash=true;if(id=='tab-log'){past=true;msg=''}$('#view').scrollTop=0}
else if(id=='loglift'){acting=false;past=true}else if(id=='logact'){past=false;acting=true;amsg='';G={}}
else if(id=='acs'){if(acting)return;past=false}
else if(id=='more')sheet=true;else if(id=='shut'){sheet=false;picking=-1}
else if(d.s!==undefined||d.h!==undefined||d.go)sheet=false;
else if(id=='warmed')warmed=DAY;
else if(id=='gear')gear=true;else if(id=='allh'){allHist=true;$('#view').scrollTop=0}else if(id=='unsub')gear=allHist=false;
else if(id=='prof')gear=false;
else if(id=='obk'){if(building){building=false;step_=Q.length-1}else step_--}
else if(id=='full'){if(!SHORT)return;localStorage.removeItem(KEY+'-short');['','-p'].forEach(k=>localStorage.removeItem(KEY+k));location.reload();return}
else if(d.pick===undefined&&d.fav===undefined&&d.forever===undefined&&!d.a&&!d.del&&id!='ssw')return;
draw()});
document.addEventListener('click',e=>{const k=e.target.dataset&&e.target.dataset.dot;if(k!==undefined){dot=+k;draw()}});
document.addEventListener('input',e=>{const d=e.target.dataset;if(d.k=='r'){touched[d.i+':'+S[d.i].sets.length]=1;delete e.target.dataset.aim}});
draw();

// Scale the whole app to the screen width and the phone's text size. 390 px at default text = 1
function fit(){const ios=CSS.supports('-webkit-touch-callout','none'),t=document.createElement('p');
t.style.cssText=(ios?'font:-apple-system-body':'font-size:medium')+';position:absolute;visibility:hidden';document.documentElement.append(t);
const text=parseFloat(getComputedStyle(t).fontSize)/(ios?17:16)||1;t.remove();
const w=innerWidth,size=Math.min(1.2,Math.max(.82,Math.min(w,480)/390)),z=Math.min(size*Math.min(1.35,Math.max(.9,text)),Math.max(.82,w/300));
document.body.style.zoom=Math.round(z*100)/100;fitText();fade()}
document.fonts.ready.then(fitText);
let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth!=wide){wide=innerWidth;fit()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fit()});
fit();
