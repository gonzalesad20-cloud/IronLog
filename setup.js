// Adjust starting weights from history: an increase you earned
const WHYW={};
// Strength and volume keep separate working weights
const avgReps=t=>t.reduce((a,x)=>a+x[1],0)/t.length;
X.forEach((x,i)=>{const n=x[0],s=S[i];if(s.sets.length||isCardio(n)||BW.test(n)||n==HELP)return;
const past=Object.keys(H).filter(d=>d<DAY&&H[d].ex[n]).sort();if(!past.length)return;
const ph=PL.phase,same=ph?past.filter(d=>(H[d].phase||(avgReps(H[d].ex[n])<=7?'strength':'volume'))==ph).pop():past[past.length-1];
const sets=H[same||past[past.length-1]].ex[n],top=Math.max(...sets.map(t=>t[0])),hi=+x[2].split('–')[1];if(!top)return;
if(!same){s.w=Math.round(top*(1+avgReps(sets)/30)/(1+hi/30)/5)*5;WHYW[i]='This weight is a guess, so change it if it feels wrong.';return}
s.w=sets[sets.length-1][0];
if(COMEBACK){WHYW[i]='You’ve had a break, so do fewer sets at the same weight.';return}
const u=inc(n),goal=hi+(u>top*.1?2:0);
if(sets.length>=x[1]&&sets.every(t=>t[1]>=goal)&&sets.every(t=>t[0]<top||(t[2]??1)>=1)){s.w=top+u;WHYW[i]=`We added ${u} lb because you hit your reps last time.`}});
const Q=[['goal','What’s your goal?',[['both','Muscle and strength'],['strength','Strength'],['muscle','Muscle'],['general','General fitness'],['weight_loss','Lose weight']]],['gear','What equipment do you have?',[['gym','Full gym'],['db','Dumbbells and a bench'],['band','Bands and bodyweight']]],['exp','Have you lifted before?',[['new','New, or back after a break'],['some','Yes, I train often']]],['days','How many days a week?',[['2','2'],['3','3'],['4','4'],['5','5'],['6','6'],['own','I have my own split']]],['safe','Do you have a heart condition, chest pain, dizziness, or a doctor’s limit on exercise?',[['no','No'],['yes','Yes']]],['sex','Are you male or female?',[['m','Male'],['f','Female']]]];
let building=false,step_=PR?-1:0,ans={},jl=false,jmsg='',jtext='';
layers.push(()=>{const v=$('#view');
if(building){$('#bar').hidden=true;$('#rest').hidden=true;v.style.cssText='';
v.innerHTML='<h1>Your split</h1><p>Pick what you train on each day of your week.</p>'+[1,2,3,4,5,6,7].map((n,i)=>`<label class="f">Day ${n}<select data-own="${i}">${['Rest',...Object.keys(OWN_DAYS)].map(o=>`<option${(ans.own||P.own||[])[i]==o?' selected':''}>${o}</option>`).join('')}</select></label>`).join('')+`<p role="status">${jmsg}</p>`;
$('#nav').innerHTML='<button class="main" id="ownsave">Use this split</button>';return}
if(step_>=0){const[k,t,o]=Q[step_];$('#bar').hidden=true;$('#rest').hidden=true;v.style.cssText='';
v.innerHTML=`<p>Step ${step_+1} of ${Q.length}</p><h1>${t}</h1>`+o.map(([a,l])=>`<button class="ex" data-q="${k}" data-v="${a}" style="display:block;width:100%;text-align:left;padding:18px 16px;font-weight:600${(ans[k]||(PR&&P[k]))==a?';outline:2px solid var(--blue);outline-offset:-2px':''}">${l}</button>`).join('');$('#nav').innerHTML='';return}
if(jl){$('#bar').hidden=true;$('#rest').hidden=true;v.style.cssText='';
v.innerHTML=`<h1>Log a workout</h1><p>One exercise per line: name, weight x reps. Dumbbells: weight of one. Barbells: total.</p><textarea id="jt" rows="9" aria-label="Workout" placeholder="Bench press 135 x 10, 10, 8&#10;Push-up 15, 12" style="width:100%;font:inherit;padding:12px;margin-top:12px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink)">${esc(jtext)}</textarea><p role="status">${esc(jmsg)}</p>`;
$('#nav').innerHTML='<button class="back" id="jx">Back</button><button class="main" id="js">Save workout</button>';return}
if(past||acting)return;
if(home&&!dash)v.firstElementChild.insertAdjacentHTML('beforeend',btn('jl','Just log a workout',1));
else if(dash)v.insertAdjacentHTML('beforeend',btn('prof','Change goal and equipment',1));
else if(p&&WHYW[p-1]&&!S[p-1].sets.length){const h=v.querySelector('h1');if(h)h.insertAdjacentHTML('afterend',`<p><b>${WHYW[p-1]}</b></p>`)}
if(home&&!dash&&P.goal=='weight_loss')v.firstElementChild.insertAdjacentHTML('beforeend',weightCard());});
// Weight-loss guidance: ACSM 2024 consensus statement and CDC. No calorie or diet numbers here; those are personal.
function weightCard(){const week=d=>{const k=(Date.parse(DAY)-Date.parse(d))/864e5;return k>=0&&k<7};
// Moderate minutes count once, hard minutes twice, easy ones not at all
let min=A.filter(a=>week(a.date)).reduce((t,a)=>t+(a.effort==3?2:a.effort==2?1:0)*a.min,0);
Object.keys(H).filter(week).forEach(d=>Object.entries(H[d].ex).forEach(([n,s])=>{if(isCardio(n))min+=s.reduce((t,x)=>t+x[1],0)}));
return card('Cardio this week',`<p><b>${min} of 150 minutes</b></p><p>${min<150?'Build up slowly. Brisk walks count.':'You’ve reached 150 minutes. Up to 300 can help more.'}</p>`)
+'<details style="text-align:left"><summary>Weight loss basics</summary><p>Aim to lose 5–10% of your weight, at about 1–2 lb a week. Food matters most, and activity adds to it. Lift at least twice a week, sleep 7 hours or more and manage stress.</p><p>If you have a health condition, are pregnant or take medicines, check with a doctor first. For a food plan, see a doctor or dietitian.</p></details>'}
function logText(){const rows=[];for(const l of jtext.split('\n').map(t=>t.trim()).filter(Boolean)){
const m=l.match(/^(.*?[A-Za-z)])[\s:]+(?:([\d.]+)\s*(?:lbs?)?\s*[x×@]\s*)?(\d+(?:[\s,]+\d+)*)$/i);if(!m)return 'Check this line: '+l;
const all=[...NAMES,...LEGS],n=all.find(a=>a.toLowerCase()==m[1].toLowerCase())||m[1];
if(X.some((x,i)=>x[0]==n&&S[i].sets.length))return n+' is already logged in today’s plan.';
rows.push([n,+m[2]||0,m[3].match(/\d+/g).map(Number)])}
if(!rows.length)return 'Add at least one exercise.';
const day=H[DAY]||{plan:LEGS.includes(rows[0][0])?'L':'U',ex:{}};day.done=true;
rows.forEach(([n,w,r])=>{const sets=[...((day.extra||{})[n]||[]),...r.map(k=>[w,k])];day.ex[n]=sets;day.extra={...day.extra,[n]:sets};L[n]={day:DAY,w,t:r.map(k=>w+' × '+k).join(', ')}});
H[DAY]=day;keep();
save();record();return ''}
document.addEventListener('change',e=>{const i=e.target.dataset.own;if(i===undefined)return;ans.own=[...(ans.own||P.own||Array(7).fill('Rest'))];ans.own[i]=e.target.value});
document.addEventListener('input',e=>{if(e.target.id=='jt')jtext=e.target.value});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
const finishSetup=()=>{wr('ironlog-prof',ans);localStorage.removeItem('ironlog-lineup');if(!S.some(s=>s.sets.length)){['','-swap','-plan','-p'].forEach(k=>localStorage.removeItem(KEY+k))}location.reload()};
if(d.q){ans[d.q]=d.v;if(++step_==Q.length){step_=-1;if(ans.days=='own'){building=true;jmsg=''}else{finishSetup();return}}}
else if(b.id=='ownsave'){ans.own=ans.own||P.own||Array(7).fill('Rest');if(ans.own.every(x=>x=='Rest'))jmsg='Pick at least one training day.';else{finishSetup();return}}
else if(b.id=='prof'){dash=false;step_=0;ans={}}else if(b.id=='jl'){jl=true;jmsg=''}else if(b.id=='jx')jl=false;
else if(b.id=='js'){jmsg=logText();if(!jmsg){jl=false;jtext=''}}else return;draw()});
draw();

// Starting out: safety, short days, how it felt, and when to move on
const starts=()=>Object.values(H).filter(d=>/^Starter/.test(d.workout||'')&&d.done).length;
layers.push(()=>{if(past||acting||jl||building||step_>=0||dash)return;const v=$('#view'),prof=rd('ironlog-prof',{}),done=Object.values(H).filter(d=>d.done).length,add=h=>v.firstElementChild&&v.firstElementChild.insertAdjacentHTML('beforeend',h);
if(home){if(prof.safe=='yes')v.firstElementChild.insertAdjacentHTML('afterbegin',card('Check with a doctor first','<p>Ask your doctor before you start training.</p>'+btn('cleared','I’m cleared',1)));
if(!SHORT&&X.length>3&&!S.some(s=>s.sets.length))add(btn('short','Short on time? Do 3 lifts',1));
if(P.exp=='new'&&starts()>=Math.max(12,+rd('ironlog-grad',0)))add(card('You’ve been consistent',`<p>Do you want to add more?</p>`+btn('grad',P.stage=='build'?'Try the full plan':'Add a few exercises')+btn('wait','Not yet',1)))}
else if(p>X.length){if(P.exp=='new'){if(done>0&&done<=3&&rd('ironlog-asked','')!=DAY)add(card('How did that workout feel?',btn('easy','Easy',1)+btn('right','Just right',1)+btn('much','Too much',1)));if(P.goal!='weight_loss')add('<p style="text-align:center">If you have time, take a 10-minute walk.</p>')}}});
document.addEventListener('click',e=>{const id=e.target.id,prof=rd('ironlog-prof',{}),redo=()=>{if(!S.some(s=>s.sets.length))['-plan','','-p','-swap','-short'].forEach(k=>localStorage.removeItem(KEY+k));location.reload()};
if(id=='cleared'){wr('ironlog-prof',{...prof,safe:'cleared'});draw()}
else if(id=='short'){localStorage.setItem(KEY+'-short','1');['','-p'].forEach(k=>localStorage.removeItem(KEY+k));location.reload()}
else if(id=='easy'||id=='right'||id=='much'){localStorage.setItem('ironlog-feel',id=='much'?'less':'');wr('ironlog-asked',DAY);draw()}
else if(id=='grad'){if(prof.stage=='build'){const{stage,...rest}=prof;wr('ironlog-prof',{...rest,exp:'some'})}else{wr('ironlog-prof',{...prof,stage:'build'});wr('ironlog-grad',starts()+12)}localStorage.removeItem('ironlog-lineup');redo()}
else if(id=='wait'){wr('ironlog-grad',starts()+6);draw()}});
draw();
layers.push(()=>{if(dash&&!past&&!acting&&!jl&&!building&&step_<0&&!(P.exp=='new'&&P.days!='own')){const box=[...$('#view').querySelectorAll('details')].pop();if(box)box.insertAdjacentHTML('beforeend',btn('mix','Try new exercises',1))}});
document.addEventListener('click',e=>{if(e.target.id!='mix')return;const used=rd('ironlog-lineup',{}),next={};
Object.entries(used).forEach(([w,list])=>next[w]=list.map((n,i)=>{const a=EX[n];if(!a||i<2||FAV.includes(n))return n;const o=DB.exercises.filter(b=>b.pattern==a.pattern&&b.name!=n&&!list.includes(b.name)&&b.equipment.includes(P.gear)&&b.level<=(P.days=='2'||P.days=='3'?1:2)&&b.pattern!='cardio');return o.length?o[Math.floor(Math.random()*o.length)].name:n}));
wr('ironlog-lineup',next);if(!S.some(s=>s.sets.length))['-plan','','-p','-swap'].forEach(k=>localStorage.removeItem(KEY+k));e.target.textContent='Your next workout will have new exercises.';e.target.disabled=true});
draw();
