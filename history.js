let dash=false,H={},col=null,timer;
try{H=JSON.parse(localStorage.getItem('ironlog-hist'))||{}}catch(e){}
// An early version added this sample workout to every user. Ask before removing it: for one person it is real.
const SEED_DAY='2026-12-19',SEED={plan:'L',done:true,ex:{'Leg press':[[170,15],[170,15],[170,15]],'Smith squat':[[135,12],[135,10]],'Seated leg curl':[[70,15],[70,15],[70,15]],'Leg extension':[[70,12],[70,15]],'Smith calf raise':[[105,15],[105,12],[105,12]],'Banded hip abduction':[[0,15]]}};
const seeded=()=>!!H[SEED_DAY]&&JSON.stringify(H[SEED_DAY].ex)==JSON.stringify(SEED.ex);
function dropSeed(){delete H[SEED_DAY];keep();Object.keys(L).forEach(n=>{if(L[n].day==SEED_DAY)delete L[n]});try{localStorage.setItem('ironlog-last',JSON.stringify(L))}catch(e){}return col?col.doc(SEED_DAY).delete().catch(()=>{}):Promise.resolve()}
const esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const keep=()=>{try{localStorage.setItem('ironlog-hist',JSON.stringify(H))}catch(e){}};
function record(clear){const ex={};X.forEach((x,i)=>{S[i].sets.forEach(t=>(ex[t.n||x[0]]=ex[t.n||x[0]]||[]).push([+t.w||0,+t.r||0,t.rir??2]))});
const had=H[DAY],extra=had&&had.extra;Object.entries(extra||{}).forEach(([n,v])=>{if(!ex[n])ex[n]=v});if(Object.keys(ex).length)H[DAY]={plan:LOW?'L':'U',...(S.some(s=>s.sets.length)?{workout:NAME,phase:PL.phase,spill:PL.spill}:had&&had.workout?{workout:had.workout}:{}),done:p>X.length||Object.values(ex).flat().length*2>=total||!!(had&&had.done),ex,...(extra?{extra}:{})};else if(clear)delete H[DAY];
keep();clearTimeout(timer);if(col&&(H[DAY]||had))timer=setTimeout(()=>(H[DAY]?col.doc(DAY).set(H[DAY]):col.doc(DAY).delete()).then(()=>status('Saved online'),()=>status('Saved on this phone only')),800)}
let note='Saved on this phone';function status(t){note=t;const el=$('#sync');if(el)el.textContent=t}
const ALT={};
const PLAN=X.map(x=>x[0]),PCUE=CUE.slice();let SW={},picking=-1;
PLAN.forEach(n=>{const t=P.goal=='both'?'muscle':P.goal;ALT[n]=DB.exercises.filter(e=>e.name!=n&&e.pattern==EX[n].pattern&&e.equipment.includes(P.gear)&&e.types.includes(t)&&(e.level<2||!(P.exp=='new'||P.days=='2'||P.days=='3'))).map(e=>e.name)});
try{SW=JSON.parse(localStorage.getItem(KEY+'-swap'))||{}}catch(e){}
const REPS=X.map(x=>[x[2],x[3]]),OWN={'Push-up':['8–20',12],'Incline push-up':['8–20',12],'Dumbbell bench press':['6–10',8],'Machine chest press':['6–10',8],'One-arm dumbbell row':['8–12',10],'Seated cable row':['8–12',10],'Assisted pull-up':['6–10',8],'Barbell squat':['6–10',8],'Goblet squat':['8–15',12],'Dumbbell split squat':['8–12',10],'Bodyweight squat':['12–20',15],'Split squat':['8–15',10],'Sliding leg curl':['8–15',10],'Single-leg calf raise':['10–20',12]};
function swap(i,n){X[i][0]=n;const g=n==PLAN[i]?REPS[i]:(/push-up|band|bodyweight|side-lying|pull-up/i.test(n)&&OWN[n])||(/band|side-lying/i.test(n)?['12–20',15]:REPS[i]);let[rg,mid]=g;
if(EX[n]&&EX[PLAN[i]]&&EX[n].unit!=EX[PLAN[i]].unit){rg=EX[n].reps.join('–');mid=Math.round((EX[n].reps[0]+EX[n].reps[1])/2)}
if(P.exp=='new'&&EX[n]&&EX[n].unit=='reps'){const[lo,hi]=rg.split('–').map(Number),a=Math.max(lo,8),b=Math.max(hi||lo,12);rg=a+'–'+b;mid=Math.round((a+b)/2)}
X[i][2]=rg;X[i][3]=mid;if(!S[i].sets.length)S[i].r=mid;CUE[i]=n==PLAN[i]?PCUE[i]:EX[n]?EX[n].cue:'This trains the same area as the planned lift. Watch a video before your first set.';if(!S[i].sets.length)S[i].w=L[n]?L[n].w:''}



try{localStorage.setItem(KEY+'-swap',JSON.stringify(SW))}catch(e){}
Object.entries(SW).forEach(([i,n])=>swap(+i,n));
const score=([w,r])=>w?w*(1+r/30):r,nice=d=>new Date(d+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric'});
const count=d=>Object.values(H[d].ex).flat().length;
const tiles=a=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0">${a.map(([l,v])=>`<div class="ex" style="padding:12px 14px;margin:0"><p>${l}</p><b style="font-size:28px">${v}</b></div>`).join('')}</div>`;
const card=(t,b)=>`<section class="ex" style="padding:12px 14px"><b>${t}</b>${b}</section>`;
const line=(a,b)=>`<div class="row" style="gap:12px;padding:8px 0"><span>${a}</span><span style="color:var(--dim);text-align:right">${b}</span></div>`;
const btn=(id,t,alt)=>`<button class="main" id="${id}" style="margin:8px 0 0${alt?';background:var(--card);color:var(--blue);border:1px solid var(--line)':''}">${t}</button>`;
function weekly(days){const t={};['Chest','Back','Quads','Hamstrings','Glutes','Front delts','Side delts','Rear delts','Biceps','Triceps','Calves','Core'].forEach(m=>t[m]=0);
days.forEach(d=>Object.entries(H[d]?H[d].ex:{}).forEach(([n,s])=>{const e=EX[n];if(e)Object.entries(e.c||CONTRIB[e.pattern]||{}).forEach(([m,f])=>t[m]+=f*s.length)}));
const lo=P.days=='2'||P.days=='3'?6:10;
return `<p>Helper muscles count half. Aim for ${lo}–20.</p>`+Object.entries(t).map(([m,v])=>line(m,v+' · '+(v<lo?'below '+lo:v<=20?'in range':'high'))).join('')}
function progress(only){const days=Object.keys(H).sort(),by={};days.forEach(d=>Object.entries(H[d].ex).forEach(([n,s])=>{const b=s.reduce((a,c)=>score(c)>score(a)?c:a);(by[n]=by[n]||[]).push({b,v:score(b)})}));
const last7=[6,5,4,3,2,1,0].map(k=>new Date(Date.parse(DAY)-k*864e5).toISOString().slice(0,10));
const dots=`<div style="display:flex;justify-content:space-between;text-align:center;margin-top:10px">${last7.map(d=>`<div><i style="display:block;width:34px;height:34px;line-height:34px;border-radius:50%;font-style:normal;background:${H[d]?'var(--blue)':'var(--line)'};color:var(--on)">${H[d]?'✓':''}</i><small>${new Date(d+'T12:00').toLocaleDateString('en-US',{weekday:'narrow'})}</small></div>`).join('')}</div>`;
let left=(only||last7).flatMap(d=>Object.entries(H[d]?H[d].ex:{})).filter(([n])=>!isCardio(n));
const REGION={'Front delts':'Shoulders','Side delts':'Shoulders','Rear delts':'Shoulders'};
const tot={Calves:0,Hamstrings:0,Glutes:0,Quads:0,Shoulders:0,Triceps:0,Biceps:0,Back:0,Chest:0,Core:0};
left.forEach(([n,s])=>Object.entries(EX[n]&&EX[n].c||CONTRIB[EX[n].pattern]||{}).forEach(([k,f])=>{if(f==1)tot[REGION[k]||k]+=s.length}));
const m=Object.entries(tot).sort((a,b)=>b[1]-a[1]),max=Math.max(10,...m.map(x=>x[1]));
const bars=m.map(([t,c])=>`<div style="display:grid;grid-template-columns:90px 1fr 24px;gap:8px;align-items:center;margin-top:8px;font-size:14px"><span>${t}</span><span style="height:12px;border-radius:6px;background:var(--line)"><i style="display:block;height:100%;width:${c/max*100}%;border-radius:6px;background:var(--blue)"></i></span><span>${c}</span></div>`).join('');
const C=Object.fromEntries(m);
const body='M60 29H54C54 38 50 40 42 42C29 44 26 51 25 63C24 76 21 84 19 94C16 108 13 118 11 128C9 138 15 141 18 133C22 123 27 111 30 100C33 90 35 81 38 73C40 85 43 96 43 108C40 122 39 132 40 145C41 162 45 174 46 182C42 196 46 208 49 221L47 231H56L55 219C58 204 59 194 57 182C59 165 60 146 60 130Z';
const delt='M43 43C32 44 27 51 27 65C34 63 41 55 46 46Z',arm='M29 67C34 62 38 65 36 74C34 83 31 90 26 92C23 84 25 75 29 67Z',fore='M24 96C29 93 32 98 29 105L18 128L14 127C16 115 19 103 24 96Z';
const front=[[delt,'Shoulders'],['M59 47L47 46C43 52 39 59 39 66C44 75 55 75 59 70Z','Chest'],[arm,'Biceps'],[fore],['M59 75L49 77C47 90 49 106 54 118L59 122Z'],['M43 107C47 108 50 113 50 120L41 134C41 125 42 115 43 107Z','Glutes'],['M51 122C57 132 58 152 56 176C52 181 47 179 45 171C40 154 41 139 51 122Z','Quads'],['M46 186C51 183 56 188 55 198L53 217H50C46 206 44 196 46 186Z']];
const back=[['M59 31L54 33C53 40 48 43 43 43C50 50 55 62 59 79Z','Back'],['M40 58C45 59 54 72 58 89V101C50 99 45 91 42 81C40 73 39 66 40 58Z','Back'],[delt,'Shoulders'],[arm,'Triceps'],[fore],['M59 106C50 102 42 108 41 123C43 135 53 136 59 130Z','Glutes'],['M58 137C53 141 46 139 42 136C40 151 44 168 46 177C50 179 55 179 57 176C58 164 59 150 58 137Z','Hamstrings'],['M46 184C52 179 58 187 56 198C55 206 53 210 52 217H50C47 206 42 196 46 184Z','Calves']];
const half=parts=>`<path d="${body}" style="fill:var(--bg);stroke:var(--dim)" stroke-width=".7"/>`+parts.map(([d,k])=>`<path d="${d}" style="fill:var(--${C[k]?'blue':'line'});stroke:var(--card)" stroke-width="1" fill-opacity="${C[k]?Math.min(1,.45+C[k]/11):1}"/>`).join('');
const fig=(x,parts,t)=>`<g transform="translate(${x})">${half(parts)}<g transform="matrix(-1 0 0 1 120 0)">${half(parts)}</g><ellipse cx="60" cy="16" rx="11" ry="13" style="fill:var(--bg);stroke:var(--dim)" stroke-width=".7"/><text x="60" y="246" text-anchor="middle" font-size="12" style="fill:var(--dim)">${t}</text></g>`;
const map=`<svg viewBox="0 0 240 250" width="100%" style="max-width:340px;display:block;margin:10px auto 0" role="img" aria-label="Muscles worked: ${m.filter(x=>x[1]).map(x=>x[0]).join(', ')||'none'}">`+fig(0,front,'Front')+fig(120,back,'Back')+'</svg>';
return `<h1>Dashboard</h1><p id="sync">${note}</p>`+card('Last 7 days',dots)+card('Muscles worked, last 7 days',map)+card('Weekly sets, last 7 days',weekly(last7))
+`<details><summary>Past workouts</summary>${days.slice().reverse().map(d=>`<b style="display:block;padding-top:10px">${nice(d)}</b>`+Object.entries(H[d].ex).map(([n,s])=>line(esc(n),s.map(([w,r])=>isCardio(n)?r+' min':w?w+'×'+r:r).join(', '))).join('')).join('')}</details>`}
function finish(){const t=H[DAY],best=t?Object.entries(t.ex).filter(([n,s])=>{const old=Object.keys(H).filter(d=>d<DAY&&H[d].ex[n]).flatMap(d=>H[d].ex[n]);return old.length&&Math.max(...s.map(c=>n=='Assisted pull-up'?c[1]-c[0]*1000:score(c)))>Math.max(...old.map(c=>n=='Assisted pull-up'?c[1]-c[0]*1000:score(c)))}):[];
return `<div style="text-align:center;padding-top:20px"><div style="width:80px;height:80px;border-radius:50%;background:var(--blue);color:var(--on);font-size:44px;line-height:80px;margin:auto">✓</div><h1>${t?'Done for today':'Workout ended'}</h1><p>${title(NAME)}, ${nice(DAY)}</p></div>`+tiles([['Sets done',(t?count(DAY):0)+' of '+total],['Exercises done',t?Object.keys(t.ex).length:0]])
+(best.length?card('New bests today',best.map(([n])=>line(esc(n),'▲')).join('')):'')+(t?progress([DAY]).match(/<svg viewBox="0 0 240 250"[\s\S]*?<\/svg>/)[0].replace('max-width:340px','max-width:270px'):'')+`<p style="text-align:center;margin-top:10px">Next up: ${title(NEXT)}. Rest well.</p>`}
let home=true;
document.addEventListener('click',e=>{const id=e.target.id;if(id!='seedkeep'&&id!='seeddrop')return;localStorage.setItem('ironlog-seed',id=='seeddrop'?'removed':'kept');
if(id=='seedkeep'){draw();return}
dropSeed().then(()=>{if(!S.some(s=>s.sets.length))['-plan','','-p','-swap'].forEach(k=>localStorage.removeItem(KEY+k));location.reload()})});
layers.push(()=>{const over=p>X.length;$('#view').style.cssText=(home||over)&&!dash?'flex:1;display:flex;flex-direction:column':'';$('#bar').hidden=home||dash||over;if(home||dash||over)$('#rest').hidden=true;else $('#rest').hidden=false;
if(dash){$('#view').innerHTML=progress();$('#nav').innerHTML=btn('back','Back')}
else if(home){const cy=typeof cycle=='function'?cycle():null,rest=!!cy&&cy.rest,h=new Date().getHours(),done=S.reduce((a,s)=>a+s.sets.length,0),C=2*Math.PI*88;
$('#view').innerHTML=`<div style="margin:auto 0;text-align:center"><p>${NOW.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}${cy?' · Day '+cy.day+' of 7':''}</p><h1>${h<12?'Good morning':h<18?'Good afternoon':'Good evening'}</h1><div style="position:relative;width:clamp(176px,26vh,240px);margin:12px auto"><svg viewBox="0 0 200 200" width="100%" aria-hidden="true"><circle cx="100" cy="100" r="88" fill="var(--card)" stroke="var(--line)" stroke-width="12"/>${done?`<circle cx="100" cy="100" r="88" fill="none" stroke="var(--blue)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${Math.min(1,done/total)*C} ${C}" transform="rotate(-90 100 100)"/>`:''}</svg><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center"><svg viewBox="0 0 48 24" width="64" height="32" aria-hidden="true" fill="var(--blue)"><rect x="2" y="6" width="5" height="12" rx="2"/><rect x="8" y="2" width="6" height="20" rx="2"/><rect x="14" y="10" width="20" height="4"/><rect x="34" y="2" width="6" height="20" rx="2"/><rect x="41" y="6" width="5" height="12" rx="2"/></svg><b style="font:700 22px/1.15 'Inter Tight',sans-serif;max-width:80%">${rest?'Rest day':title(NAME)}</b><p>${done?done+' of '+total+' sets':rest?'Next: '+title(NAME):X.length+' exercises'}</p></div></div>`+btn('go',over?'See workout summary':p?'Resume workout':rest?'Train anyway':'Start workout')+`<div style="display:flex;gap:8px">`+btn('plan','Preview plan',1)+btn('dash','My dashboard',1)+'</div></div>';$('#nav').innerHTML=''}
else if(over){$('#view').innerHTML='<div style="margin:auto 0">'+finish()+'</div>';$('#nav').innerHTML=btn('dash','See dashboard',1)+btn('home','Done')}
else{const list=p?[p-1]:[];const h1=$('#view h1');if(h1)h1.insertAdjacentHTML('afterend',list.filter(i=>S[i].sets.length<X[i][1]).map(i=>picking==i?card('Instead of '+X[i][0],[PLAN[i],...(ALT[PLAN[i]]||[])].filter(n=>n!=X[i][0]).map(n=>`<button class="main" data-s="${i}" data-n="${n}">${n}</button>`).join('')):btn('', 'Swap '+(p?'this exercise':X[i][0]),1).replace('id=""',`data-pick="${i}"`)).join(''));
if(!p)$('#nav').insertAdjacentHTML('afterbegin','<button class="back" id="home">Home</button>')}});
layers.push(()=>{if(!home||dash||!seeded())return;const a=localStorage.getItem('ironlog-seed');if(a=='removed'){dropSeed();return}if(a)return;
$('#view').firstElementChild.insertAdjacentHTML('beforeend',card('Did you train on Dec 19?','<p>A leg workout may have been added by mistake.</p>'+btn('seedkeep','Yes, keep it',1)+btn('seeddrop','No, remove it',1)))});
layers.push(()=>{if(home||dash||past||!p||p>X.length)return;const i=p-1,h=$('#view h1');if(h&&X[i][0]!=PLAN[i]&&(PL.slots||[]).includes(PLAN[i]))$('#view').insertAdjacentHTML('beforeend',btn('','Use this from now on',1).replace('id=""',`data-forever="${i}"`))});
document.addEventListener('click',e=>{const i=e.target.dataset.forever;if(i===undefined)return;let l={};try{l=JSON.parse(localStorage.getItem('ironlog-lineup'))||{}}catch(x){}const k=PL.slots.indexOf(PLAN[i]);(l[NAME]=l[NAME]||[...PL.slots])[k]=X[i][0];localStorage.setItem('ironlog-lineup',JSON.stringify(l));e.target.textContent='Saved for next time';e.target.disabled=true});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.id=='copy')return;const d=b.dataset;if(b.id=='dash')dash=true;else if(b.id=='back')dash=false;else if(b.id=='home')home=true;else if(b.id=='plan'){home=false;p=0}else if(b.id=='go'){home=false;if(!p)p=1}
if(d.pick!==undefined)picking=+d.pick;if(d.s!==undefined){const j=+d.s;S[j].sets.forEach(t=>t.n=t.n||X[j][0]);swap(j,d.n);S[j].w=L[d.n]?L[d.n].w:'';S[j].r=X[j][3];end=0;SW[d.s]=d.n;picking=-1;try{localStorage.setItem(KEY+'-swap',JSON.stringify(SW))}catch(e){}save()}
if(d.go){picking=-1}record((b.id=='reset'&&!sure)||d.u!==undefined);draw();if(b.id=='go'||b.id=='plan'||b.id=='dash'||b.id=='home'||d.go)$('#view').scrollTop=0});
document.addEventListener('input',e=>{if(e.target.dataset.k)record()});
(async()=>{try{const db=await window.claude?.use('db'),user=await window.claude?.use('user'),id=await user?.id();if(!db||!id)return;const c=db.collection('data/users/'+id),q=await c.get();
const had_=Object.keys(H);q.docs.forEach(d=>{if(d.id!=DAY||!H[DAY])H[d.id]=JSON.parse(JSON.stringify(d.data()))});keep();col=c;status('Saved online');
if(H[DAY])X.forEach((x,i)=>{const t=H[DAY].ex[x[0]];if(t&&!S[i].sets.length)S[i].sets=t.map(([w,r,rir=2])=>({w,r,rir}))});
for(const d of Object.keys(H))if(!q.docs.some(x=>x.id==d))await c.doc(d).set(H[d]);
Object.keys(H).sort().forEach(d=>Object.entries(H[d].ex).forEach(([n,s])=>{if(!L[n]||L[n].day<d)L[n]={day:d,w:s[s.length-1][0],t:s.map(v=>v[0]+' × '+v[1]).join(', ')}}));
X.forEach((x,i)=>{if(S[i].w===''&&L[x[0]])S[i].w=L[x[0]].w});
if(q.docs.some(x=>!had_.includes(x.id))&&!S.some(s=>s.sets.length)){localStorage.removeItem(KEY+'-plan');location.reload()}draw()}catch(e){status('Saved on this phone only')}})();
record();draw();
