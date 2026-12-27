const rd=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
let A=rd('ironlog-act',[]),WT=+rd('ironlog-wt',0),SS=rd('ironlog-ss',true),acting=false,amsg='',G={},gone='';
const PAIRS=pairs();
const mate=i=>{const q=SS&&PAIRS.find(q=>q.includes(i));return q?q[0]+q[1]-i:-1};
const dayAt=k=>new Date(Date.parse(DAY)-k*864e5).toISOString().slice(0,10);
// Approximate MET values (2024 Compendium); easy, moderate, hard
const MET={Walking:[3,3.8,4.8],Running:[7,9.3,11],Cycling:[4,7,10],'Rock climbing':[5.8,7,8.5],Other:[3.5,5,7]};
const kcal=(met,min)=>WT?Math.round(met*WT*.4536*min/60/10)*10:0;
function actCal(a){if(a.cal)return a.cal;let m=MET[a.type][a.effort-1];const v=a.dist?a.dist/(a.min/60):0;
if(v&&a.type=='Walking')m=v<2.5?3:v<3.5?3.8:4.8;if(v&&a.type=='Running')m=Math.min(16,Math.max(6,1.55*v));if(v&&a.type=='Cycling')m=v<12?6:v<14?8:10;return kcal(m,a.min)}
function liftCal(){const t=rd('ironlog-time-'+DAY),s=S.flatMap(x=>x.sets);if(!t||!s.length)return 0;const rir=s.reduce((a,x)=>a+x.rir,0)/s.length;return kcal(rir<1.5?6:rir<2.5?5:3.5,Math.min(150,(t.b-t.a)/6e4+5))}
const trained=d=>!!H[d]||A.some(a=>a.date==d&&(a.effort>1||a.min>=60));
// A 7-day cycle counted in days, not weekdays. A missed workout waits; rest days pass with the calendar.
function cycle(){const type=P.goal=='both'?'muscle':P.goal,{names:split,nums}=schedule(type,P.days,P.own);
const done=Object.keys(H).filter(d=>d<DAY&&H[d].done).sort(),k=nums.length;
// The slot in the week follows the workout when they match one to one, otherwise the count of sessions
const slotOf=(name,count)=>split.length==k&&new Set(split).size==k?Math.max(0,split.indexOf(renamed(name,split))):count%k;
if(H[DAY]&&H[DAY].done)return {day:nums[slotOf(NAME,done.length)],rest:false};
if(!done.length)return {day:1,rest:false};
const d=done[done.length-1],h=H[d],slot=slotOf(h.workout||(h.plan=='L'?'Lower A':'Upper A'),done.length-1);
const next=(slot+1)%k,gap=(nums[next]-nums[slot]+7)%7,since=Math.round((Date.parse(DAY)-Date.parse(d))/864e5);
return since<gap&&!S.some(s=>s.sets.length)?{day:(nums[slot]-1+since)%7+1,rest:true}:{day:nums[next],rest:false}}
function advice(){if(trained(DAY))return ['Trained today','Recover well: eat, sleep and take it easy.'];
if(cycle().rest)return ['Rest day','Recovery is part of the plan. Light walking or easy cardio is fine.'];
let row=0;while(row<7&&trained(dayAt(row+1)))row++;const week=[1,2,3,4,5,6].filter(k=>trained(dayAt(k))).length;
const hard=A.filter(a=>a.date==dayAt(1)&&(a.effort==3||a.min>=90));
if(!['5','6','own'].includes(P.days)&&(row>=3||week>=5))return ['Rest day suggested',`You trained ${row>=3?row+' days in a row':week+' of the last 6 days'}. Rest fully, or take an easy 20–30 minute walk.`];
if(!LOW&&hard.some(a=>a.type=='Rock climbing'))return ['Easy day suggested','Yesterday’s climb worked your back and grip. Try an easy walk or mobility, or go lighter on pulls.'];
if(LOW&&hard.some(a=>a.type=='Running'||a.type=='Cycling'))return ['Easy day suggested','Your legs worked hard yesterday. Try an easy walk or mobility, or go lighter today.'];
if(hard.length&&row>=2)return ['Easy day suggested','Yesterday was hard. Light walking or easy cycling is enough.'];
const big=n=>EX[n].muscle.replace('Upper chest','Chest'),y=H[dayAt(1)];
if(y){const hit=new Set(Object.keys(y.ex).filter(n=>EX[n]&&!isCardio(n)&&y.ex[n].length>=2).map(big));
const again=[...new Set(X.map(x=>x[0]).filter(n=>EX[n]&&!isCardio(n)).map(big).filter(m=>m!='Core'&&hit.has(m)))];
if(again.length)return ['Recovery check',`You trained ${again.join(', ').toLowerCase()} yesterday. If still sore or weak, rest today.`]}
return ['Ready to train',title(NAME)+' is next.']}
const opt=a=>a.map((v,i)=>`<option value="${v[0]}">${v[1]}</option>`).join('');
const field=(l,h)=>`<label class="f">${l}${h}</label>`;
layers.push(()=>{if(past)return;const v=$('#view'),over=p>X.length;
if(acting){$('#bar').hidden=true;$('#rest').hidden=true;v.style.cssText='';
v.innerHTML='<h1>Log activity</h1>'+field('Activity',`<select id="at">${opt(Object.keys(MET).map(k=>[k,k]))}</select>`)+field('Date',`<input type="date" id="ad" max="${DAY}" value="${DAY}">`)+field('Minutes','<input id="am" inputmode="numeric">')+field('How hard',`<select id="ae">${opt([[1,'Easy'],[2,'Moderate'],[3,'Hard']])}</select>`)+field('Miles (optional)','<input id="ax" inputmode="decimal">')+field('Calories from your watch (optional)','<input id="ac2" inputmode="numeric">')+`<p role="status">${amsg}</p>`;
Object.entries(G).forEach(([k,x])=>{const el=$('#'+k);if(el)el.value=x});
$('#nav').innerHTML='<button class="back" id="acx">Back</button><button class="main" id="acs">Save activity</button>';return}
if(dash){const mine=[...A].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,10);
const html=btn('ac','Log activity')+field('Body weight (lb), for calorie estimates',`<input id="wt" inputmode="decimal" value="${WT||''}">`)+card('Recent activities',mine.map(a=>line(`${a.type}, ${nice(a.date)}<br><small>${a.min} min${a.dist?', '+a.dist+' mi':''}${actCal(a)?', about '+actCal(a)+' cal':''}</small>`,`<button data-del="${a.id}">${gone==a.id?'Tap to confirm':'Delete'}</button>`)).join('')||'<p>None yet.</p>');
const bk=$('#bk');bk?bk.insertAdjacentHTML('beforebegin',html):v.insertAdjacentHTML('beforeend',html)}
else if(home){const[t,b]=advice();v.firstElementChild.insertAdjacentHTML('beforeend',card(t,`<p>${b}</p>`)+btn('ac','Log activity',1))}
else if(over){const c=liftCal();v.firstElementChild.insertAdjacentHTML('beforeend',`<p style="text-align:center">${c?'Estimated burn: about '+c+' calories':WT?'':'Add your body weight on the dashboard to see calories.'}</p>`)}
else if(p){const i=p-1,q=PAIRS.find(q=>q.includes(i)),h=v.querySelector('h1');if(q&&h)h.insertAdjacentHTML('afterend',`<p>${SS?'Superset with '+X[q[0]+q[1]-i][0]+'. Alternate one set of each.':'Straight sets.'}</p><button id="ssw" style="color:var(--blue);font-weight:600">${SS?'Unpair supersets':'Use supersets'}</button>`)}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.id,d=b.dataset;
if(d.l){const now=Date.now(),t=rd('ironlog-time-'+DAY,{a:now});t.b=now;wr('ironlog-time-'+DAY,t);
const i=+d.l.split(',')[0],j=mate(i);if(j<0)return;const open=k=>S[k].sets.length<X[k][1]&&!hurt[k];
if(open(j)){if(i<j)dur=45000;p=j+1;end=now+dur}else if(!open(i))p=Math.max(i,j)+1;else return}
else if(id=='ssw'){SS=!SS;wr('ironlog-ss',SS)}
else if(id=='ac'){acting=true;amsg='';G={}}else if(id=='acx')acting=false;
else if(d.del){if(gone!=d.del){gone=d.del}else A=A.filter(a=>a.id!=d.del);wr('ironlog-act',A)}
else if(id=='acs'){}
else if(id!='dash'&&id!='home'&&id!='back')return;
if(id=='dash'||id=='home'||id=='back')acting=false;save();draw();tick()});
document.addEventListener('click',e=>{if(e.target.id!='acs')return;const date=$('#ad').value,min=+$('#am').value;
if(!date||date>DAY||!(min>0)){amsg='Add a date and the minutes.';return}
A.push({id:Date.now(),date,type:$('#at').value,min,effort:+$('#ae').value,dist:+$('#ax').value||0,cal:+$('#ac2').value||0,src:'manual'});
if(wr('ironlog-act',A))acting=false;else{A.pop();amsg='Could not save on this phone.'}},true);
document.addEventListener('input',e=>{if(['at','ad','am','ae','ax','ac2'].includes(e.target.id))G[e.target.id]=e.target.value});
document.addEventListener('change',e=>{if(e.target.id=='wt'){WT=Math.max(0,+e.target.value||0);wr('ironlog-wt',WT);draw()}});
draw();
