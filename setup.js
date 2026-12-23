// Adjust starting weights from history: long break or three sessions without progress
const WHYW={};X.forEach((x,i)=>{const n=x[0],l=L[n],s=S[i];if(!l||!+l.w||s.sets.length||+s.w!=+l.w||n=='Assisted pull-up')return;
const best=Object.keys(H).filter(d=>d<DAY&&H[d].ex[n]).sort().slice(-4).map(d=>Math.max(...H[d].ex[n].map(score)));
const why=(Date.parse(DAY)-Date.parse(l.day))/864e5>14?'Lighter today after a break.':best.length==4&&Math.max(...best.slice(1))<=best[0]?'Progress has stalled, so go a bit lighter and build back up.':'';
if(why){s.w=Math.round(l.w*.9/5)*5;WHYW[i]=why;return}
// Go up only when every set last time reached the target; 2 extra reps if the jump is over 10%
const d=Object.keys(H).filter(d=>d<DAY&&H[d].ex[n]).sort().pop();if(!d||BW.test(n))return;
const sets=H[d].ex[n],u=inc(n),w=sets[0][0],goal=+x[2].split('–')[1]+(u>w*.1?2:0);
if(w&&sets.length>=x[1]&&sets.every(t=>t[0]==w&&t[1]>=goal)){s.w=Math.max(+l.w,w+u);WHYW[i]=`Up ${u} lb: you hit ${goal}+ reps on every set last time.`}});
const Q=[['goal','What is your goal?',[['both','Muscle and strength'],['strength','Strength'],['muscle','Muscle'],['general','General fitness'],['weight_loss','Lose weight']]],['gear','What can you train with?',[['gym','Full gym'],['db','Dumbbells and a bench'],['band','Bands and bodyweight']]],['exp','How much have you lifted?',[['new','New or coming back'],['some','I train regularly']]]];
let step_=PR?-1:0,ans={},jl=false,jmsg='',jtext='';
const last_=draw;draw=()=>{last_();const v=$('#view');
if(step_>=0){const[k,t,o]=Q[step_];$('#bar').hidden=true;$('#rest').hidden=true;v.style.cssText='';
v.innerHTML=`<p>Step ${step_+1} of ${Q.length}</p><h1>${t}</h1>`+o.map(([a,l])=>`<button class="ex" data-q="${k}" data-v="${a}" style="display:block;width:100%;text-align:left;padding:18px 16px;font-weight:600${P[k]==a?';outline:2px solid var(--blue);outline-offset:-2px':''}">${l}</button>`).join('');$('#nav').innerHTML='';return}
if(jl){$('#bar').hidden=true;$('#rest').hidden=true;v.style.cssText='';
v.innerHTML=`<h1>Log a workout</h1><p>One exercise per line: name, weight x reps. Dumbbells: weight of one. Barbells: total.</p><textarea id="jt" rows="9" aria-label="Workout" placeholder="Bench press 135 x 10, 10, 8&#10;Push-up 15, 12" style="width:100%;font:inherit;padding:12px;margin-top:12px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink)">${esc(jtext)}</textarea><p role="status">${esc(jmsg)}</p>`;
$('#nav').innerHTML='<button class="back" id="jx">Back</button><button class="main" id="js">Save workout</button>';return}
if(past||acting)return;
if(home&&!dash)v.firstElementChild.insertAdjacentHTML('beforeend',btn('jl','Just log a workout',1));
else if(dash)v.insertAdjacentHTML('beforeend',btn('prof','Change goal and equipment',1));
else if(p&&WHYW[p-1]&&!S[p-1].sets.length){const h=v.querySelector('h1');if(h)h.insertAdjacentHTML('afterend',`<p><b>${WHYW[p-1]}</b></p>`)}
if(home&&!dash&&P.goal=='weight_loss')v.firstElementChild.insertAdjacentHTML('beforeend','<p>Weekly goal: 150–300 cardio minutes.</p>');};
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
document.addEventListener('input',e=>{if(e.target.id=='jt')jtext=e.target.value});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.q){ans[d.q]=d.v;if(++step_==Q.length){wr('ironlog-prof',ans);if(!S.some(s=>s.sets.length)){localStorage.removeItem(KEY);localStorage.removeItem(KEY+'-swap');localStorage.removeItem(KEY+'-plan')}location.reload();return}}
else if(b.id=='prof'){dash=false;step_=0;ans={}}else if(b.id=='jl'){jl=true;jmsg=''}else if(b.id=='jx')jl=false;
else if(b.id=='js'){jmsg=logText();if(!jmsg){jl=false;jtext=''}}else return;draw()});
draw();
