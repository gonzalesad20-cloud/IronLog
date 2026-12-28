// Adjust starting weights from history: an increase you earned
const WHYW={};
// Strength and volume keep separate working weights
const avgReps=t=>t.reduce((a,x)=>a+x[1],0)/t.length;
X.forEach((x,i)=>{const n=x[0],s=S[i];if(s.sets.length||isCardio(n)||BW.test(n)||n==HELP)return;
const past=Object.keys(H).filter(d=>d<DAY&&H[d].ex[n]).sort();if(!past.length)return;
const ph=PL.phase,same=ph?past.filter(d=>(H[d].phase||(avgReps(H[d].ex[n])<=7?'strength':'volume'))==ph).pop():past[past.length-1];
const sets=H[same||past[past.length-1]].ex[n],top=Math.max(...sets.map(t=>t[0])),hi=+x[2].split('–')[1];if(!top)return;
if(!same){s.w=Math.round(top*(1+avgReps(sets)/30)/(1+hi/30)/5)*5;WHYW[i]='Starting weight estimated from your other rep range. Adjust if needed.';return}
s.w=sets[sets.length-1][0];
if(COMEBACK){WHYW[i]='Easing back in: same weight, fewer sets.';return}
const u=inc(n),goal=hi+(u>top*.1?2:0);
if(sets.length>=x[1]&&sets.every(t=>t[1]>=goal)&&sets.every(t=>t[0]<top||(t[2]??1)>=1)){s.w=top+u;WHYW[i]=`Up ${u} lb: you hit ${goal}+ reps on every set with effort to spare.`}});
const Q=[['goal','What is your goal?',[['both','Muscle and strength'],['strength','Strength'],['muscle','Muscle'],['general','General fitness'],['weight_loss','Lose weight']]],['gear','What can you train with?',[['gym','Full gym'],['db','Dumbbells and a bench'],['band','Bands and bodyweight']]],['exp','How much have you lifted?',[['new','New or coming back'],['some','I train regularly']]],['days','How many days a week can you lift?',[['2','2'],['3','3'],['4','4'],['5','5'],['6','6'],['own','I have my own split']]],['sex','Are you male or female?',[['m','Male'],['f','Female']]]];
let building=false,step_=PR?-1:0,ans={},jl=false,jmsg='',jtext='';
layers.push(()=>{const v=$('#view');
if(building){$('#bar').hidden=true;$('#rest').hidden=true;v.style.cssText='';
v.innerHTML='<h1>Your split</h1><p>Pick what you train on each day of your week.</p>'+[1,2,3,4,5,6,7].map((n,i)=>`<label class="f">Day ${n}<select data-own="${i}">${['Rest',...Object.keys(OWN_DAYS)].map(o=>`<option${(ans.own||P.own||[])[i]==o?' selected':''}>${o}</option>`).join('')}</select></label>`).join('')+`<p role="status">${jmsg}</p>`;
$('#nav').innerHTML='<button class="main" id="ownsave">Use this split</button>';return}
if(step_>=0){const[k,t,o]=Q[step_];$('#bar').hidden=true;$('#rest').hidden=true;v.style.cssText='';
v.innerHTML=`<p>Step ${step_+1} of ${Q.length}</p><h1>${t}</h1>`+o.map(([a,l])=>`<button class="ex" data-q="${k}" data-v="${a}" style="display:block;width:100%;text-align:left;padding:18px 16px;font-weight:600${P[k]==a?';outline:2px solid var(--blue);outline-offset:-2px':''}">${l}</button>`).join('');$('#nav').innerHTML='';return}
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
return card('Cardio this week',`<p><b>${min} of 150 minutes</b></p><p>${min<150?'Build up slowly. Brisk walks count.':'Goal hit. Up to 300 can help more.'}</p>`)
+'<details style="text-align:left"><summary>Weight loss basics</summary><p>Aim to lose 5–10% of your weight.</p><p>Slow is good: about 1–2 lb a week.</p><p>Food matters most. Activity adds to it.</p><p>Lift at least 2 days a week.</p><p>Sleep 7 or more hours and manage stress.</p><p>Health condition, pregnancy or medicines? Check with a doctor first.</p><p>For a food plan, see a doctor or dietitian.</p></details>'}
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
