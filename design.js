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
go.insertAdjacentHTML('beforebegin',trendCard()+`<p style="font-weight:700;font-size:20px;color:var(--ink);margin-top:20px">${cy&&cy.rest?'Rest day. Next: ':''}${title(NAME)}</p>${done?`<p>${done} of ${total} sets done</p>`:''}<div class="plan">${X.map(x=>`<div><span>${x[0]}</span><span>${isCardio(x[0])?x[3]+' min':x[1]+' × '+x[2]}</span></div>`).join('')}</div>`);
go.style.margin='0';nav.classList.add('homenav');nav.prepend(go);return}
const i=p-1,x=X[i],h=v.querySelector('h1');if(!x||!h||isCardio(x[0]))return;
const s=S[i],n=x[0],count=s.sets.length,full=count>=x[1],weighted=!BW.test(n)||+s.w>0,timed=EX[n]&&EX[n].unit=='seconds';
const old=Object.keys(H).filter(d=>d<DAY&&H[d].ex[n]).sort().pop(),prior=L[n]&&L[n].day!=DAY?L[n].t.split(', ')[0]:old?H[old].ex[n][0][0]+' × '+H[old].ex[n][0][1]:'None yet';
[...v.querySelectorAll('p')].filter(e=>e.textContent.startsWith('Last time:')).forEach(e=>e.remove());
h.insertAdjacentHTML('afterend',`<div class="segs" role="img" aria-label="${count} of ${x[1]} sets done">${Array.from({length:x[1]},(_,k)=>`<i class="${k<count?'on':k==count?'now':''}"></i>`).join('')}</div>${full||hurt[i]?'':`<b class="big">${weighted?+s.w||0:+s.r||0}</b><p class="cap">${weighted?caption(n,+s.w||0):timed?'seconds':'reps'}</p>`}<div class="pair"><div>Target ${timed?'seconds':'reps'}<b>${x[2]}</b></div><div>Last time<b>${prior}</b></div></div>`);
// Logging controls sit directly under the set summary; the reps-left buttons are the Log set action
let at=v.querySelector('.pair');
[...v.children].filter(e=>e.matches('[role=status],[role=alert],.row,#total,.four,[data-h],[data-u]')||(e.tagName=='P'&&e.textContent.startsWith('After set'))).forEach(e=>{if(e.tagName=='P'&&e.textContent.startsWith('After set'))e.textContent=`Log set ${count+1}: how many more reps could you do?`;at.after(e);at=e});
const next=nav.querySelector('.main');if(next&&!full)next.classList.add('quiet');
h.previousElementSibling&&(h.previousElementSibling.textContent=full?'All sets done':`Set ${count+1} of ${x[1]}, exercise ${p} of ${X.length}`)});
// Keep the large number in step while typing
document.addEventListener('input',e=>{const d=e.target.dataset,b=$('.big'),i=p-1;if(!b||(d.k===undefined&&d.side===undefined))return;const n=X[i][0],weighted=!BW.test(n)||+S[i].w>0;b.textContent=weighted?+S[i].w||0:+S[i].r||0;if(weighted)$('.cap').textContent=caption(n,+S[i].w||0)});
draw();
