const X=[];
const NOW=new Date(),DAY=[NOW.getFullYear(),String(NOW.getMonth()+1).padStart(2,'0'),String(NOW.getDate()).padStart(2,'0')].join('-');
const KEY='ironlog-'+DAY;let S=null,L={};
try{L=JSON.parse(localStorage.getItem('ironlog-last'))||{}}catch(e){}

let LOW=false,NAME='';

let PR=null;try{PR=JSON.parse(localStorage.getItem('ironlog-prof'))}catch(e){}
const P=PR||{goal:'both',gear:'gym',exp:'new'};
const EX=Object.fromEntries(DB.exercises.map(e=>[e.name,e])),isCardio=n=>!!EX[n]&&EX[n].pattern=='cardio';
let FAV=[];try{FAV=JSON.parse(localStorage.getItem('ironlog-fav'))||[]}catch(e){}
let PL=null,NEXT='';
try{PL=JSON.parse(localStorage.getItem(KEY+'-plan'));const old=JSON.parse(localStorage.getItem(KEY));
// A session started before the database: keep its logged sets in history and make a new plan
if(!PL&&old&&old.some(s=>s.sets.length)){const h=JSON.parse(localStorage.getItem('ironlog-hist'));if(h&&h[DAY]){h[DAY].extra={...h[DAY].ex};localStorage.setItem('ironlog-hist',JSON.stringify(h))}['','-p','-swap'].forEach(k=>localStorage.removeItem(KEY+k))}}catch(e){}
if(PL&&PL.v!=14){const o=JSON.parse(localStorage.getItem(KEY)||'null');if(!o||!o.some(s=>s.sets.length)){PL=null;['','-p','-swap'].forEach(k=>localStorage.removeItem(KEY+k))}}
if(!PL){let h={};try{h=JSON.parse(localStorage.getItem('ironlog-hist'))||{}}catch(e){}
const history=Object.entries(h).map(([date,v])=>({date,workout:v.done?v.workout||(v.plan=='L'?'Lower A':'Upper A'):'',exercises:Object.keys(v.ex),spill:v.spill}));
let lineup={};try{lineup=JSON.parse(localStorage.getItem('ironlog-lineup'))||{}}catch(e){}
PL=getWorkout(DB,{novice:P.exp=='new',stage:P.stage,fav:FAV,lineup,goal:P.goal,equipment:P.gear,level:P.exp=='new'||P.days=='2'||P.days=='3'?1:2,history,date:DAY,days:P.days,own:P.own});try{lineup[PL.workout]=PL.slots;localStorage.setItem('ironlog-lineup',JSON.stringify(lineup));localStorage.setItem(KEY+'-plan',JSON.stringify(PL))}catch(e){}}
const LESS=P.exp=='new'&&localStorage.getItem('ironlog-feel')=='less',SHORT=!!localStorage.getItem(KEY+'-short');
X.splice(0,X.length,...(SHORT?PL.exercises.slice(0,3):PL.exercises).map(e=>{const a=e.reps[0],b=e.reps[1]||a;return[e.name,LESS&&e.unit!='minutes'?Math.max(1,e.sets-1):e.sets,a+'–'+b,Math.round((a+b)/2)]}));NAME=PL.workout;LOW=/^(Lower|Legs)/.test(NAME)
NEXT=(PL&&PL.next)||'';

// After more than two weeks off: same weights, sets build back over two weeks
let COMEBACK=0;{let d=[];try{d=Object.keys(JSON.parse(localStorage.getItem('ironlog-hist'))||{}).filter(k=>k<DAY).sort()}catch(e){}
if(d.length){d.push(DAY);for(let k=d.length-1;k>0;k--)if((Date.parse(d[k])-Date.parse(d[k-1]))/864e5>14){const days=(Date.parse(DAY)-Date.parse(d[k]))/864e5;COMEBACK=days<7?1:days<14?2:0;break}}}
if(COMEBACK)X.forEach((x,i)=>{if(COMEBACK==1||i>1)x[1]=Math.min(x[1],2)});
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S)S=X.map(x=>({sets:[],w:'',r:x[3],rir:2}));
if(S.length!=X.length)S=X.map(x=>({sets:[],w:'',r:x[3],rir:2}));


const CUE=[];
const BW=/push-up|band|side-lying/i,HELP='Assisted pull-up';
// Equipment: barbells store the total; dumbbells store the weight of one
const BARBELL=/^(Barbell|Bench press|Incline barbell|Overhead barbell|Romanian|Deadlift|Trap bar|Smith)/,isDB=n=>!(P.gear=='band'&&/^(Split squat|Reverse lunge)$/.test(n))&&/dumbbell|goblet|hammer curl|split squat|step-up|reverse lunge/i.test(n),oneDB=n=>/goblet|one-arm|overhead dumbbell|pullover|dumbbell leg curl/i.test(n);
const ISO=/curl|lateral|triceps|pushdown|extension|fly|face pull|pec deck/i;
const stepFor=n=>isDB(n)&&ISO.test(n)?2.5:5;
// Smallest sensible jump: bigger for heavy leg and calf lifts, smaller for arm and shoulder isolation
const inc=n=>/calf|leg press|hack|deadlift|squat|hip thrust/i.test(n)&&!isDB(n)?10:stepFor(n);
const barFor=n=>{let b={};try{b=JSON.parse(localStorage.getItem('ironlog-bars'))||{}}catch(e){}return b[n]??(/^Smith/.test(n)?25:/^Trap/.test(n)?60:45)};
function weightRows(i){const n=X[i][0];if(!BARBELL.test(n))return step(i,'w',n==HELP?'Help (lb)':isDB(n)&&P.gear!='band'?(oneDB(n)?'Dumbbell weight (lb)':'Each dumbbell (lb)'):'Weight (lb)');
const b=barFor(n);if(S[i].w==='')S[i].w=b;
return `<div class="row"><span>Bar (lb)</span><select data-bar="${i}" aria-label="Bar weight" style="min-height:44px;min-width:88px;font:inherit;padding:0 10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink)">${[0,15,20,25,35,45,60].map(v=>`<option${v==b?' selected':''}>${v}</option>`).join('')}</select></div><div class="row"><span>Plates, each side</span><div class="step"><button data-a="${i},w,-1" aria-label="Less plate">−</button><input inputmode="decimal" data-side="${i}" aria-label="Plates on each side" value="${Math.max(0,(S[i].w-b)/2)}"><button data-a="${i},w,1" aria-label="More plate">+</button></div></div><p id="total">Total: ${S[i].w} lb</p>`}
document.addEventListener('input',e=>{const i=e.target.dataset.side;if(i===undefined)return;S[i].w=barFor(X[i][0])+2*(parseFloat(e.target.value)||0);$('#total').textContent='Total: '+S[i].w+' lb';save()});
document.addEventListener('change',e=>{const i=e.target.dataset.bar;if(i===undefined)return;const n=X[i][0],side=Math.max(0,(S[i].w-barFor(n))/2);let b={};try{b=JSON.parse(localStorage.getItem('ironlog-bars'))||{}}catch(x){}b[n]=+e.target.value;localStorage.setItem('ironlog-bars',JSON.stringify(b));S[i].w=b[n]+2*side;save();draw()});
// -1 lower the number, 1 raise it, 0 keep it (for assisted pull-ups the number is help)
function nudge(i){const s=S[i],t=s.sets[s.sets.length-1],n=X[i][0];if(!t||(t.n&&t.n!=n)||isCardio(n))return 0;const[lo,hi]=X[i][2].split('–').map(Number),d=+t.r<lo?-1:+t.r>=hi&&+t.rir>=3?1:0;return n==HELP?-d:BW.test(n)||!+t.w?0:d}
function coach(i){const s=S[i],t=s.sets[s.sets.length-1],nm=X[i][0];if(!t||(t.n&&t.n!=nm)||isCardio(nm))return '';const[lo,hi]=X[i][2].split('–').map(Number),d=inc(nm)+' lb',light=BW.test(nm)||!+t.w,u=EX[nm]&&EX[nm].unit=='seconds'?'seconds':'reps';
if(+t.r<lo)return nm==HELP?'That was hard, so add 5 lb of help.':light?'That was hard. Do fewer '+u+' or swap to an easier exercise.':'That was too heavy, so take off '+d+'.';
if(+t.r>=hi&&+t.rir>=3)return light?'That was easy, so try a few more '+u+'.':'Get '+hi+' '+u+' on every set and the '+(nm==HELP?'help goes down.':'weight goes up.');
if(+t.rir<1)return 'That was hard, so stay at this weight.';
return +t.r>=hi?(light?'Do that on every set.':'Do that on every set and the '+(nm==HELP?'help goes down.':'weight goes up.')):light?'Try for one more '+u.slice(0,-1)+'.':'Keep this weight and try for one more rep.'}
// Headings, groups, supersets and warm-up follow today's exercises, including swaps
function title(n){const t=/^Fat/.test(n)?'Full Body Fat Loss':/^(Full|Start)/.test(n)?'Full Body':/^Legs/.test(n)?'Legs':n.replace(/^(Upper|Lower) [AB]$/,'$1 Body');return n==NAME&&PL.phase?t+' · '+(PL.phase=='strength'?'Heavier':'Higher reps'):t}
const pat=i=>EX[X[i][0]]?EX[X[i][0]].pattern:'';
const tier=i=>pat(i)=='cardio'?'Cardio':COMPOUND.includes(pat(i))?(i<2?'Main lifts':'Other lifts'):'Smaller lifts';
const groups=()=>['Main lifts','Other lifts','Smaller lifts','Cardio'].map(t=>[t,X.map((x,i)=>i).filter(i=>tier(i)==t)]).filter(g=>g[1].length);
function pairs(){const a=X.map((x,i)=>i).filter(i=>tier(i)=='Smaller lifts'),out=[];for(let k=0;k+1<a.length;k+=2)if(EX[X[a[k]][0]].muscle!=EX[X[a[k+1]][0]].muscle)out.push([a[k],a[k+1]]);return out}
const warmList=()=>{const today=X.flatMap((x,i)=>AREAS[pat(i)]||[]);return WARMUPS.filter(w=>(P.gear=='band'||!/Band/.test(w[0]))&&w[2].some(a=>today.includes(a))).slice(0,P.exp=='new'?3:6).map(w=>`<p>${w[0]}: ${w[1]}</p>`).join('')};
function warm(i){if(i>1||S[i].sets.length)return '';const n=X[i][0],w=+S[i].w;let ramp='';
if(!/push-up|band|bodyweight|assisted|pull-up/i.test(n)&&COMPOUND.includes(pat(i))){const heavy=+X[i][2].split('–')[1]<=6,f=q=>w&&!(BARBELL.test(n)&&w<=barFor(n))?Math.max(BARBELL.test(n)?barFor(n):5,Math.round(w*q/5)*5)+' lb':Math.round(q*100)+'% of your working weight';
ramp='<p><b>Ramp-up sets</b></p>'+(heavy?[[8,.5],[5,.7],[2,.85]]:[[8,.5],[4,.75]]).map(([r,q])=>`<p>Do ${r} easy reps with ${f(q)}.</p>`).join('')+'<p>You don’t have to log these.</p>'}
const moves=i?'':warmList();return moves||ramp?`<details open><summary>Warm up first</summary>${moves}${ramp}</details>`:''}


X.forEach((x,i)=>{if(S[i].w===''&&L[x[0]])S[i].w=L[x[0]].w});
let p=0,end=0,dur=1,sure=0,HURT={};
try{HURT=JSON.parse(localStorage.getItem('ironlog-hurt'))||{}}catch(e){}
const hurt=new Proxy({},{get:(_,i)=>!!X[i]&&HURT[X[i][0]]==DAY}),keepHurt=()=>{try{localStorage.setItem('ironlog-hurt',JSON.stringify(HURT))}catch(e){}};
try{p=+localStorage.getItem(KEY+'-p')||0}catch(e){}
const $=q=>document.querySelector(q),save=()=>{X.forEach((x,i)=>{const s=S[i];const m=s.sets.filter(t=>!t.n||t.n==x[0]);if(m.length)L[x[0]]={day:DAY,w:s.w,t:m.map(t=>(t.w||0)+' × '+t.r).join(', ')}});try{localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem(KEY+'-p',p);localStorage.setItem('ironlog-last',JSON.stringify(L));}catch(e){}};
const total=X.reduce((a,x)=>a+x[1],0);

const M=[];

{CUE.splice(0,CUE.length,...X.map(x=>EX[x[0]].cue));M.splice(0,M.length,...X.map(x=>[EX[x[0]].muscle,'']))}
function step(i,k,l){return `<div class="row"><span>${l}</span><div class="step"><button data-a="${i},${k},-1" aria-label="Less ${l}">−</button><input inputmode="decimal" data-i="${i}" data-k="${k}" aria-label="${l}" placeholder="0" value="${S[i][k]}"><button data-a="${i},${k},1" aria-label="More ${l}">+</button></div></div>`}
const layers=[];
function draw(){drawWorkout();layers.forEach(f=>f())}
function drawWorkout(){const n=S.reduce((a,s)=>a+s.sets.length,0),N=X.length;
$('#bar').innerHTML=X.map((x,j)=>`<i class="${S[j].sets.length>=x[1]?'on':''}"></i>`).join('');
let v,nx;
if(p==0){v=`<p>${NOW.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</p><h1>${title(NAME)}</h1><p>${N} exercises, ${total} sets${PL.minutes?' · about '+PL.minutes+' min':''}</p>${[['Warm up',[]],...groups()].map(([t,g])=>`<section class="ex" style="padding:10px 14px;margin:10px 0 0"><b>${t}</b>${g.length?g.map(j=>`<div style="display:flex;justify-content:space-between;gap:12px;padding-top:6px"><span>${X[j][0]}</span><span style="white-space:nowrap;color:var(--dim)">${isCardio(X[j][0])?X[j][3]+' min':X[j][1]+' × '+X[j][2]}</span></div>`).join(''):warmList()}</section>`).join('')}${n?`<button id="reset">${sure?'Tap again to erase today':'Start today over'}</button>`:''}`;nx='Start workout'}
else if(p>N){v=`<h1>Done for today</h1><p>${n} of ${total} sets. Your next workout is ${title(NEXT)}.</p>`+X.map((x,j)=>`<div class="row"><span>${x[0]}</span><span>${S[j].sets.map(t=>(t.w||0)+'×'+t.r).join(', ')||'skipped'}</span></div>`).join('')+'<button class="main" id="copy">Copy results</button><textarea id="out" hidden rows="9" style="width:100%"></textarea>'}
else{const i=p-1,x=X[i],s=S[i],full=s.sets.length>=x[1],last=s.sets[s.sets.length-1];
v=`<p>Exercise ${p} of ${N}</p><h1>${x[0]}</h1><p>${isCardio(x[0])?X[i][3]+' minutes, steady pace':x[1]+' sets of '+x[2]+(EX[x[0]]&&EX[x[0]].unit=='seconds'?' seconds':' reps. Leave 2–3 in the tank')}</p>${L[x[0]]&&L[x[0]].day!=DAY?`<p>Last time: ${L[x[0]].t}</p>`:!s.w&&!s.sets.length&&!isCardio(x[0])?'<p>Start light. You can go up.</p>':''}<p style="margin-top:8px"><b>Works:</b> ${M[i][0].toLowerCase()}</p>
<details><summary>How to do it</summary><p>${CUE[i]}</p><p><a target="_blank" rel="noopener" href="${VIDEOS[x[0]]||'https://www.youtube.com/results?search_query='+encodeURIComponent(x[0]+' proper form')}">${VIDEOS[x[0]]?'Watch how to do it':'Search YouTube'}</a></p></details>${warm(i)}
${last?`<p role="status"><b>Coach:</b> Set ${s.sets.length} saved${isCardio(x[0])?', '+last.r+' min':', '+(last.w||0)+(isDB(x[0])&&!oneDB(x[0])?' lb each × ':' lb × ')+last.r}. ${full?'All sets done.':coach(i)}</p>${!full&&+last.w&&+s.w==+last.w&&nudge(i)==(x[0]==HELP?1:-1)?`<button class="main" data-use="${i},${Math.max(0,+last.w+nudge(i)*inc(x[0]))}">Use ${Math.max(0,+last.w+nudge(i)*inc(x[0]))} lb</button>`:''}`:''}
${!hurt[i]&&HURT[x[0]]&&!full?`<p role="alert">This one hurt last time. If it’s still sore, swap it.</p><button data-ok="${i}">No, it feels fine</button>`:''}
${hurt[i]?'<p role="alert"><b>Stop this exercise.</b> Sharp pain or swelling? See a doctor. Chest pain, fainting or unusual breathlessness? Stop and call emergency services.</p>':full?'':isCardio(x[0])?step(i,'r','Minutes done')+`<button class="main" data-l="${i},2">Done</button>`:weightRows(i)+step(i,'r',EX[x[0]]&&EX[x[0]].unit=='seconds'?'Seconds held':'Reps done')+`<p class="ask" style="margin:8px 0">${EX[x[0]].unit=='seconds'?'How did that feel?':'How many more reps could you have done?'}</p><div class="four">${(EX[x[0]].unit=='seconds'?[[3,'Easy'],[2,'Solid'],[0,'Hard']]:[[0,0],[1,1],[2,2],[3,'3+']]).map(([k,t])=>`<button data-l="${i},${k}">${t}</button>`).join('')}</div><button data-h="${i}">Something hurts</button>`}
${s.sets.length?`<button data-u="${i}">Undo last set</button>`:''}`;nx=p==N?'Finish workout':full?'Next exercise':'Skip for now'}
$('#view').innerHTML=v;
$('#nav').innerHTML=(p?'<button class="back" data-go="-1">Back</button>':'')+(nx?`<button class="main" data-go="1">${nx}</button>`:'')}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.go){p+=+d.go;end=0;$('#view').scrollTop=0}
else if(d.a){const[i,k,v]=d.a.split(',');S[i][k]=Math.max(0,(+S[i][k]||0)+v*(k=='w'?(BARBELL.test(X[i][0])?5:stepFor(X[i][0])):1))}
else if(d.l){const[i,k]=d.l.split(',').map(Number),s=S[i];s.rir=k;s.sets.push({w:s.w,r:s.r,rir:k});dur=PL.exercises[i].restSeconds*1000;end=s.sets.length<X[i][1]||i<X.length-1?Date.now()+dur:0}
else if(d.h){HURT[X[d.h][0]]=DAY;keepHurt();end=0}
else if(d.ok!==undefined){delete HURT[X[d.ok][0]];keepHurt()}
else if(d.use){const[i,w]=d.use.split(',').map(Number);S[i].w=w}
else if(d.u){S[d.u].sets.pop();end=0}
else if(b.id=='skip')rested();
else if(b.id=='copy'){const t='IronLog '+DAY+' (lb)\n'+X.map((x,j)=>x[0]+': '+(S[j].sets.map(s=>(s.w||0)+'x'+s.r).join(', ')||'skipped')).join('\n'),o=$('#out');o.value=t;o.hidden=false;o.select();navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>b.textContent='Copied').catch(()=>{});return}
else if(b.id=='reset'){if(sure){S.forEach((s,i)=>{s.sets=[];s.r=X[i][3];});sure=0}else sure=1}
save();draw();tick()});
document.addEventListener('input',e=>{const d=e.target.dataset;if(d.k){S[d.i][d.k]=e.target.value.replace(/[^\d.]/g,'');save()}});
function rested(){end=0;const i=p-1;if(X[i]&&S[i].sets.length>=X[i][1]){p++;$('#view').scrollTop=0}}
function tick(){if(end&&Date.now()>=end){rested();save();draw()}const o=$('#rest');o.classList.toggle('on',!!end);if(!end)return;const t=Math.ceil((end-Date.now())/1000),i=p-1;
$('#clock').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');$('#ring').style.strokeDashoffset=565.5*(1-Math.max(0,end-Date.now())/dur);
$('#after').textContent=X[i]?(S[i].sets.length<X[i][1]?'Next: set '+(S[i].sets.length+1)+' of '+X[i][0]:(X[p]?'Next: '+X[p][0]:'Last set done')):''}
setInterval(tick,500);draw();
