if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
document.addEventListener('visibilitychange',()=>{const n=new Date();if(!document.hidden&&n.toDateString()!=NOW.toDateString())location.reload()});
const inner=draw;draw=()=>{inner();if(dash)$('#view').insertAdjacentHTML('beforeend','<button class="main" id="bk">Save a backup</button><label>Restore a backup <input type="file" id="rs" accept=".json"></label>')};
document.addEventListener('click',e=>{if(e.target.id!='bk')return;const o={};Object.keys(localStorage).filter(k=>k.startsWith('ironlog')).forEach(k=>o[k]=localStorage.getItem(k));const f=new File([JSON.stringify(o)],'ironlog-backup-'+DAY+'.json',{type:'application/json'});
if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}});
document.addEventListener('change',async e=>{if(e.target.id!='rs')return;try{const o=JSON.parse(await e.target.files[0].text());Object.entries(o).forEach(([k,v])=>{if(k.startsWith('ironlog'))localStorage.setItem(k,v)});location.reload()}catch(x){e.target.parentNode.textContent='That file could not be read.'}});;
let past=false,pd=DAY,msg='',F={};
const LEGS=DB.exercises.filter(e=>['squat','lunge','hinge','quad_iso','ham_iso','calf','hips'].includes(e.pattern)).map(e=>e.name),NAMES=DB.exercises.map(e=>e.name).filter(n=>!LEGS.includes(n));

const under=draw;draw=()=>{under();if(past){$('#bar').hidden=true;$('#view').style.cssText='';const all=[...new Set([...NAMES,...LEGS,...Object.values(H).flatMap(d=>Object.keys(d.ex))])];
$('#view').innerHTML=`<h1>Add a workout</h1><p>One exercise at a time.</p><label class="f">Date<input type="date" id="pd" max="${DAY}" value="${pd}"></label><label class="f">Exercise<input id="pn" value="${esc(F.pn||'')}" list="names" autocomplete="off"></label><datalist id="names">${all.map(n=>`<option value="${esc(n)}">`).join('')}</datalist><label class="f">Weight (lb)<input id="pw" value="${esc(F.pw||'')}" inputmode="decimal" placeholder="0 for bodyweight or band"></label><label class="f">Reps for each set<input id="pr" value="${esc(F.pr||'')}" placeholder="12, 10, 9"></label><p role="status">${esc(msg)}</p>`;
$('#nav').innerHTML='<button class="back" id="px">Back</button><button class="main" id="sv">Save exercise</button>'}else if(home||dash)$('#nav').insertAdjacentHTML('afterbegin','<button class="back" id="add">Add past</button>')};
document.addEventListener('click',e=>{const id=e.target.id;if(id=='add'){past=true;msg=''}else if(id=='px')past=false;else if(id=='sv'){
pd=$('#pd').value;const n=$('#pn').value.trim(),w=Math.max(0,parseFloat($('#pw').value)||0),reps=($('#pr').value.match(/\d+/g)||[]).map(Number).filter(v=>v>0);
if(!pd||pd>DAY||!n||!reps.length){msg='Add a date, an exercise and reps.';return}
const day=H[pd]||{plan:LEGS.includes(n)?'L':'U',done:true,ex:{}},sets=reps.map(v=>[w,v]);day.ex[n]=sets;day.extra={...day.extra,[n]:sets};H[pd]=day;keep();
if(!L[n]||L[n].day<=pd){L[n]={day:pd,w,t:reps.map(v=>w+' \u00d7 '+v).join(', ')};const i=X.findIndex(x=>x[0]==n);if(i>=0&&!S[i].sets.length)S[i].w=w}

F={};save();msg='Saved '+n+'. Add another or go back.'}else return;draw()},true);
document.addEventListener('input',e=>{if(['pn','pw','pr'].includes(e.target.id))F[e.target.id]=e.target.value;if(e.target.id=='pd')pd=e.target.value});
draw();
