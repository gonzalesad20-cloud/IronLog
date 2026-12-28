// Presentation only: reads the app's data and rearranges what is already on screen
const shown=n=>Object.keys(H).filter(d=>H[d].ex[n]).sort().map(d=>({d,top:H[d].ex[n].reduce((a,b)=>b[0]>a[0]||(b[0]==a[0]&&b[1]>a[1])?b:a)}));
function trendCard(){
const name=X.map(x=>x[0]).find(n=>!isCardio(n)&&shown(n).length)||Object.keys(Object.assign({},...Object.values(H).map(d=>d.ex))).find(n=>!isCardio(n));
if(!name)return '<div class="ex hero" style="padding:16px"><p>Log a workout to see your trend here.</p></div>';
const all=shown(name).slice(-6),last=all[all.length-1].top,weighted=last[0]>0,vals=all.map(s=>s.top[weighted?0:1]);
const head=weighted?`${last[0]} lb${isDB(name)&&!oneDB(name)?' each':''} for ${last[1]} reps`:`${last[1]} reps`;
let chart=`<p>Log ${esc(name.toLowerCase())} once more to see a trend.</p>`;
if(all.length>1){const lo=Math.min(...vals),span=Math.max(...vals)-lo||1,pt=vals.map((v,i)=>[8+i*326/(vals.length-1),112-(v-lo)/span*84]);
chart=`<svg viewBox="0 0 342 128" role="img" aria-label="${esc(name)} top set, last ${all.length} sessions: ${vals.join(', ')}"><path d="M0 40H342M0 80H342M0 120H342" stroke="var(--line)"/><polyline points="${pt.join(' ')}" fill="none" stroke="var(--blue)" stroke-width="4" stroke-linejoin="round"/><circle cx="${pt[pt.length-1][0]}" cy="${pt[pt.length-1][1]}" r="6" fill="var(--blue)"/></svg><p style="font-size:13px">Top ${weighted?'weight':'reps'}, last ${all.length} sessions</p>`}
return `<div class="hero"><p>${esc(name)}</p><h1>${head}</h1><div class="ex" style="padding:16px;margin-top:12px">${chart}</div></div>`}
function caption(n,w){if(BARBELL.test(n))return `lb: ${barFor(n)} bar + ${Math.max(0,(w-barFor(n))/2)} per side`;return n==HELP?'lb of help':isDB(n)&&P.gear!='band'?(oneDB(n)?'lb dumbbell':'lb each dumbbell'):'lb'}
layers.push(()=>{const v=$('#view'),nav=$('#nav');nav.classList.remove('homenav');
if(step_>=0||building||jl||past||acting||dash)return;
if(home){const box=v.firstElementChild,go=$('#go');if(!box||!go)return;
const h=box.querySelector('h1');if(h){h.nextElementSibling.remove();h.remove()}
const cy=typeof cycle=='function'?cycle():null,done=S.reduce((a,s)=>a+s.sets.length,0);
box.style.textAlign='left';
go.insertAdjacentHTML('beforebegin',trendCard()+`<p style="font-weight:700;font-size:20px;color:var(--ink);margin-top:20px">${cy&&cy.rest?'Rest day. Next: ':''}${title(NAME)}${PL.minutes?' · about '+PL.minutes+' min':''}</p>${done?`<p>${done} of ${total} sets done</p>`:''}<div class="plan">${X.map(x=>`<div><span>${x[0]}</span><span>${isCardio(x[0])?x[3]+' min':x[1]+' × '+x[2]}</span></div>`).join('')}</div>`);
go.style.margin='0';nav.classList.add('homenav');nav.prepend(go);return}
const i=p-1,x=X[i],h=v.querySelector('h1');if(!x||!h||isCardio(x[0]))return;
const s=S[i],n=x[0],count=s.sets.length,full=count>=x[1],weighted=!BW.test(n)||+s.w>0,timed=EX[n]&&EX[n].unit=='seconds';
const old=Object.keys(H).filter(d=>d<DAY&&H[d].ex[n]).sort().pop(),prior=L[n]&&L[n].day!=DAY?L[n].t.split(', ')[0]:old?H[old].ex[n][0][0]+' × '+H[old].ex[n][0][1]:'None yet';
[...v.querySelectorAll('p')].filter(e=>e.textContent.startsWith('Last time:')).forEach(e=>e.remove());
h.insertAdjacentHTML('afterend',`<div class="segs" role="img" aria-label="${count} of ${x[1]} sets done">${Array.from({length:x[1]},(_,k)=>`<i class="${k<count?'on':k==count?'now':''}"></i>`).join('')}</div>${full||hurt[i]?'':`<b class="big">${weighted?+s.w||0:+s.r||0}</b><p class="cap">${weighted?caption(n,+s.w||0):timed?'seconds':'reps'}</p>`}<div class="pair"><div>Target ${timed?'seconds':'reps'}<b>${x[2]}</b></div><div>Last time<b>${prior}</b></div></div>`);
// Logging controls sit directly under the set summary; the reps-left buttons are the Log set action
let at=v.querySelector('.pair');
[...v.children].filter(e=>e.matches('[role=status],[role=alert],.row,#total,.four,[data-h],[data-u]')||e.matches('.ask,[data-use],[data-ok]')).forEach(e=>{at.after(e);at=e});
const next=nav.querySelector('.main');if(next&&!full)next.classList.add('quiet');
h.previousElementSibling&&(h.previousElementSibling.textContent=full?'All sets done':`Set ${count+1} of ${x[1]}, exercise ${p} of ${X.length}`)});
// Keep the large number in step while typing
document.addEventListener('input',e=>{const d=e.target.dataset,b=$('.big'),i=p-1;if(!b||(d.k===undefined&&d.side===undefined))return;const n=X[i][0],weighted=!BW.test(n)||+S[i].w>0;b.textContent=weighted?+S[i].w||0:+S[i].r||0;if(weighted)$('.cap').textContent=caption(n,+S[i].w||0)});
draw();

// Coverage score: how much of each muscle's weekly set target was logged. Extra sets past the target add nothing.
function coverage(week){const t={Chest:0,Back:0,Quads:0,Hamstrings:0,Glutes:0,'Side delts':0,'Rear delts':0,Biceps:0,Triceps:0,Calves:0};
week.forEach(d=>Object.entries(H[d].ex).forEach(([n,s])=>{const e=EX[n];if(e)Object.entries(e.c||CONTRIB[e.pattern]||{}).forEach(([m,f])=>{if(m in t)t[m]+=f*s.length})}));
const goal=P.exp=='new'?4:['2','3'].includes(P.days)?6:10,r=Object.entries(t).map(([m,v])=>[m,Math.min(1,v/goal),v]);
return{score:Math.round(r.reduce((a,x)=>a+x[1],0)/r.length*100),gaps:r.filter(x=>x[1]<1).sort((a,b)=>a[1]-b[1]),goal}}
function scoreCard(week){if(!week.length)return '';const c=coverage(week),g=c.gaps[0];
return card('Muscle coverage',`<p style="font-size:40px;font-weight:700;color:var(--ink)">${c.score}<small style="font-size:16px"> / 100</small></p><p>${g?'Needs work: '+g[0].toLowerCase():'Every muscle hit its target.'}</p><details><summary>How it’s scored</summary><p>Aim: ${c.goal} sets per muscle in 7 days. Helper muscles count half. It builds up through the week.</p>${c.gaps.map(([m,,v])=>line(m,v+' of '+c.goal+' sets')).join('')}</details>`)}

// Dashboard: the win first, detail behind a tap, settings at the bottom
function dashboard(){const ago=d=>(Date.parse(DAY)-Date.parse(d))/864e5,days=Object.keys(H).sort(),week=days.filter(d=>ago(d)>=0&&ago(d)<7);
const lifts=[...new Set(days.flatMap(d=>Object.keys(H[d].ex)))].filter(n=>!isCardio(n)).map(n=>({n,s:shown(n)})).sort((a,b)=>b.s[b.s.length-1].d.localeCompare(a.s[a.s.length-1].d)||b.s.length-a.s.length);
let win=week.length?week.length+(week.length>1?' workouts':' workout')+' this week':days.length?'Good to have you back':'Your first win starts today',best=0;
lifts.forEach(({n,s})=>{if(n=='Assisted pull-up'||s.length<2)return;const a=s[s.length-2].top,b=s[s.length-1];if(ago(b.d)<7&&b.top[0]-a[0]>best){best=b.top[0]-a[0];win=n+' up '+best+' lb'}});
if(!best)for(const{n,s}of lifts){if(n=='Assisted pull-up'||s.length<2)continue;const a=s[s.length-2].top,b=s[s.length-1];if(ago(b.d)<7&&b.top[0]==a[0]&&b.top[1]>a[1]){win=n+': '+(b.top[1]-a[1])+' more reps';break}}
const goal=schedule(P.goal=='both'?'muscle':P.goal,P.days,P.own,P.exp=='new').nums.length;
const trend=({n,s})=>{const r=s.filter(x=>ago(x.d)<=28),last=s[s.length-1].top,w=last[0]>0&&n!='Assisted pull-up',v=r.map(x=>x.top[w?0:1]),lo=Math.min(...v),span=Math.max(...v)-lo||1,up=v.length>1?v[v.length-1]-v[0]:0;
return line(esc(n)+'<br><small>'+(s.length<2?'Do it again to see your trend':(last[0]?last[0]+' lb × ':'')+last[1]+(up>0?' · up '+up+(w?' lb':' reps'):''))+'</small>',v.length>1?`<svg width="64" height="24" aria-hidden="true"><polyline fill="none" stroke="var(--blue)" stroke-width="3" points="${v.map((y,i)=>(2+i*60/(v.length-1))+','+(22-(y-lo)/span*20)).join(' ')}"/></svg>`:'')};
const row=d=>`<details><summary>${nice(d)} · ${Object.keys(H[d].ex).length} exercises</summary>${Object.entries(H[d].ex).map(([n,s])=>line(esc(n),s.map(([w,r])=>isCardio(n)?r+' min':w?w+'×'+r:r).join(', '))).join('')}</details>`,hist=days.slice().reverse();
const map=progress().match(/<svg viewBox="0 0 240 250"[\s\S]*?<\/svg>/)[0];
return `<h1>${esc(win)}</h1><p id="sync">${note}</p>`+card('This week',`<p><b>${week.length} of ${goal} workouts</b></p>`)
+(lifts.length?card('Getting stronger',lifts.slice(0,3).map(trend).join('')+(lifts.length>3?`<details><summary>See all</summary>${lifts.slice(3).map(trend).join('')}</details>`:'')):'')
+scoreCard(week)+card('Muscles this week',map+`<details><summary>Sets per muscle</summary>${weekly(week)}</details>`)
+(hist.length?card('History',hist.slice(0,3).map(row).join('')+(hist.length>3?`<details><summary>See all</summary>${hist.slice(3).map(row).join('')}</details>`:'')):'')}
layers.push(()=>{if(!dash||past||acting||jl||building||step_>=0)return;const v=$('#view'),keepers=['#wt','#bk','#rs','#prof'].map(q=>v.querySelector(q)).filter(Boolean).map(e=>e.closest('label')||e);
const acts=[...v.querySelectorAll('#ac,.ex')].filter(e=>e.id=='ac'||e.textContent.startsWith('Recent activities'));
v.innerHTML=dashboard();v.append(...acts);const box=document.createElement('details');box.innerHTML='<summary>Settings</summary>';box.append(...keepers);v.append(box)});
draw();
