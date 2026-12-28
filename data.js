const DB={"version":3,"workouts":[{"name":"Full body A","types":["muscle","strength","general"],"slots":["squat","h_push","h_pull","ham_iso","side_delt","core"]},{"name":"Full body B","types":["muscle","strength","general"],"slots":["hinge","v_push","v_pull","lunge","biceps","triceps"]},{"name":"Upper A","types":["muscle","strength"],"slots":["h_push","h_pull","v_push","v_pull","incline_push","side_delt","biceps","triceps","rear_delt"]},{"name":"Upper B","types":["muscle","strength"],"slots":["v_pull","incline_push","h_pull","v_push","chest_iso","rear_delt","triceps","biceps","side_delt"]},{"name":"Lower A","types":["muscle","strength"],"slots":["squat","hinge","ham_iso","quad_iso","calf","hips","core"]},{"name":"Lower B","types":["muscle","strength"],"slots":["hinge","lunge","squat","ham_iso","calf","core"]},{"name":"Legs","types":["muscle"],"slots":["squat","hinge","lunge","ham_iso","quad_iso","calf"]},{"name":"Fat loss A","types":["weight_loss"],"slots":["squat","h_push","h_pull","hinge","core","cardio"]},{"name":"Fat loss B","types":["weight_loss"],"slots":["hinge","v_push","v_pull","lunge","core","cardio"]},{"name":"Fat loss C","types":["weight_loss"],"slots":["lunge","h_push","h_pull","squat","core","cardio"]},{"name":"Full Body C","types":["muscle","strength"],"slots":["hinge","incline_push","v_pull","lunge","v_push","h_pull","side_delt","rear_delt","calf","core"]},{"name":"Push Focus","types":["muscle","strength"],"slots":["h_push","v_push","incline_push","h_pull","side_delt","rear_delt","triceps"]},{"name":"Legs A","types":["muscle","strength"],"slots":["squat","hinge","lunge","ham_iso","calf","core"]},{"name":"Pull Focus","types":["muscle","strength"],"slots":["v_pull","h_pull","incline_push","rear_delt","side_delt","biceps","core"]},{"name":"Legs B","types":["muscle","strength"],"slots":["hinge","squat","quad_iso","ham_iso","calf","core"]},{"name":"Chest and Back","types":["muscle","strength"],"slots":["incline_push","v_pull","h_push","h_pull","chest_iso","rear_delt","core","calf"]},{"name":"Arms and Shoulders","types":["muscle","strength"],"slots":["v_push","side_delt","biceps","triceps","rear_delt","biceps","triceps","calf","core"]},{"name":"Start A","types":["muscle","strength"],"slots":["squat","h_push","h_pull","incline_push","v_pull","ham_iso","side_delt","calf","core"]},{"name":"Start B","types":["muscle","strength"],"slots":["hinge","h_push","v_pull","lunge","h_pull","v_push","rear_delt","calf","core"]},{"name":"Upper Mix","types":["muscle","strength"],"slots":["incline_push","h_pull","chest_iso","v_pull","rear_delt","side_delt","biceps","triceps","core"]}],"exercises":[{"name":"Barbell squat","pattern":"squat","muscle":"Quads","equipment":["gym"],"level":2,"reps":[6,10],"unit":"reps","cue":"Brace, sit down between hips, drive up.","types":["muscle","strength","general"]},{"name":"Smith squat","pattern":"squat","muscle":"Quads","equipment":["gym"],"level":1,"reps":[6,10],"unit":"reps","cue":"Feet slightly forward, lower with control.","types":["muscle","strength","general"]},{"name":"Hack squat","pattern":"squat","muscle":"Quads","equipment":["gym"],"level":1,"reps":[8,12],"unit":"reps","cue":"Back on pad, don't lock knees hard.","types":["muscle","strength","general","weight_loss"]},{"name":"Leg press","pattern":"squat","muscle":"Quads","equipment":["gym"],"level":1,"reps":[8,12],"unit":"reps","cue":"Back flat, lower until knees are well bent.","types":["muscle","strength","general","weight_loss"]},{"name":"Goblet squat","pattern":"squat","muscle":"Quads","equipment":["gym","db"],"level":1,"reps":[8,15],"unit":"reps","cue":"Hold weight at chest, stay tall.","types":["muscle","strength","general","weight_loss"]},{"name":"Bodyweight squat","pattern":"squat","muscle":"Quads","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Sit back and down, heels planted.","types":["muscle","strength","general","weight_loss"]},{"name":"Banded squat","pattern":"squat","muscle":"Quads","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Stand on band, hold at shoulders.","types":["muscle","strength","general","weight_loss"]},{"name":"Dumbbell split squat","pattern":"lunge","muscle":"Quads","equipment":["gym","db"],"level":1,"reps":[8,12],"unit":"reps","cue":"Drop back knee straight down.","types":["muscle","strength","general","weight_loss"]},{"name":"Reverse lunge","pattern":"lunge","muscle":"Quads","equipment":["gym","db","band"],"level":1,"reps":[8,12],"unit":"reps","cue":"Step back, push through front heel.","types":["muscle","strength","general","weight_loss"]},{"name":"Dumbbell step-up","pattern":"lunge","muscle":"Quads","equipment":["gym","db"],"level":1,"reps":[8,12],"unit":"reps","cue":"Drive through the top foot.","types":["muscle","strength","general","weight_loss"]},{"name":"Split squat","pattern":"lunge","muscle":"Quads","equipment":["band"],"level":1,"reps":[8,15],"unit":"reps","cue":"Stay tall, move straight down.","types":["muscle","strength","general","weight_loss"]},{"name":"Bulgarian split squat","pattern":"lunge","muscle":"Quads","equipment":["gym","db","band"],"level":2,"reps":[8,12],"unit":"reps","cue":"Rear foot raised, lean slightly forward.","types":["muscle","strength","general"]},{"name":"Romanian deadlift","pattern":"hinge","muscle":"Hamstrings","equipment":["gym"],"level":2,"reps":[6,10],"unit":"reps","cue":"Push hips back, back flat.","types":["muscle","strength","general"]},{"name":"Dumbbell Romanian deadlift","pattern":"hinge","muscle":"Hamstrings","equipment":["gym","db"],"level":1,"reps":[8,12],"unit":"reps","cue":"Weights close to legs, hips back.","types":["muscle","strength","general","weight_loss"]},{"name":"Trap bar deadlift","pattern":"hinge","muscle":"Hamstrings","equipment":["gym"],"level":1,"reps":[5,8],"unit":"reps","cue":"Chest up, push the floor away.","types":["muscle","strength","general"]},{"name":"Deadlift","pattern":"hinge","muscle":"Hamstrings","equipment":["gym"],"level":2,"reps":[3,6],"unit":"reps","cue":"Brace hard, bar stays close.","types":["muscle","strength","general"]},{"name":"Hip thrust","pattern":"hinge","muscle":"Glutes","c":{"Glutes":1,"Hamstrings":0.5},"equipment":["gym","db"],"level":1,"reps":[8,12],"unit":"reps","cue":"Chin tucked, squeeze at top.","types":["muscle","strength","general","weight_loss"]},{"name":"Band good morning","pattern":"hinge","muscle":"Hamstrings","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Soft knees, hips back.","types":["muscle","strength","general","weight_loss"]},{"name":"Glute bridge","pattern":"hinge","muscle":"Glutes","c":{"Glutes":1,"Hamstrings":0.5},"equipment":["db","band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Push through heels, pause on top.","types":["muscle","strength","general","weight_loss"]},{"name":"Leg extension","pattern":"quad_iso","muscle":"Quads","equipment":["gym"],"level":1,"reps":[10,15],"unit":"reps","cue":"Pause straight, lower slowly.","types":["muscle","strength","general"]},{"name":"Banded leg extension","pattern":"quad_iso","muscle":"Quads","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Anchor behind, straighten knee.","types":["muscle","strength","general"]},{"name":"Wall sit","pattern":"quad_iso","muscle":"Quads","equipment":["db","band"],"level":1,"reps":[20,45],"unit":"seconds","cue":"Back flat on the wall.","types":["muscle","strength","general"]},{"name":"Seated leg curl","pattern":"ham_iso","muscle":"Hamstrings","equipment":["gym"],"level":1,"reps":[10,15],"unit":"reps","cue":"Curl down, return slowly.","types":["muscle","strength","general"]},{"name":"Lying leg curl","pattern":"ham_iso","muscle":"Hamstrings","equipment":["gym"],"level":1,"reps":[10,15],"unit":"reps","cue":"Keep hips on the pad.","types":["muscle","strength","general"]},{"name":"Sliding leg curl","pattern":"ham_iso","muscle":"Hamstrings","equipment":["band"],"level":2,"reps":[8,15],"unit":"reps","cue":"Hips up, slide heels in.","types":["muscle","strength","general"]},{"name":"Dumbbell leg curl","pattern":"ham_iso","muscle":"Hamstrings","equipment":["db"],"level":1,"reps":[10,15],"unit":"reps","cue":"Hold weight between feet, go slow.","types":["muscle","strength","general"]},{"name":"Smith calf raise","pattern":"calf","muscle":"Calves","equipment":["gym"],"level":1,"reps":[10,15],"unit":"reps","cue":"Full stretch, then rise high.","types":["muscle","strength","general"]},{"name":"Leg press calf raise","pattern":"calf","muscle":"Calves","equipment":["gym"],"level":1,"reps":[10,15],"unit":"reps","cue":"Move only at ankles.","types":["muscle","strength","general"]},{"name":"Dumbbell calf raise","pattern":"calf","muscle":"Calves","equipment":["gym","db"],"level":1,"reps":[10,15],"unit":"reps","cue":"Pause at the top.","types":["muscle","strength","general"]},{"name":"Single-leg calf raise","pattern":"calf","muscle":"Calves","equipment":["band"],"level":1,"reps":[10,20],"unit":"reps","cue":"Hold a wall for balance.","types":["muscle","strength","general"]},{"name":"Hip abductor machine","pattern":"hips","muscle":"Hips","equipment":["gym"],"level":1,"reps":[12,20],"unit":"reps","cue":"Push out, return slowly.","types":["muscle","strength","general"]},{"name":"Banded hip abduction","pattern":"hips","muscle":"Hips","equipment":["gym","band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Band above knees, press out.","types":["muscle","strength","general"]},{"name":"Side-lying leg raise","pattern":"hips","muscle":"Hips","equipment":["db","band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Lift with toes forward.","types":["muscle","strength","general"]},{"name":"Bench press","pattern":"h_push","muscle":"Chest","equipment":["gym"],"level":2,"reps":[6,10],"unit":"reps","cue":"Shoulders back, bar to chest.","types":["muscle","strength","general"]},{"name":"Dumbbell bench press","pattern":"h_push","muscle":"Chest","equipment":["gym","db"],"level":1,"reps":[6,10],"unit":"reps","cue":"Lower to chest level, press up.","types":["muscle","strength","general"]},{"name":"Machine chest press","pattern":"h_push","muscle":"Chest","equipment":["gym"],"level":1,"reps":[8,12],"unit":"reps","cue":"Handles at mid chest.","types":["muscle","strength","general","weight_loss"]},{"name":"Push-up","pattern":"h_push","muscle":"Chest","equipment":["gym","db","band"],"level":1,"reps":[8,20],"unit":"reps","cue":"Body straight from head to heels.","types":["muscle","strength","general","weight_loss"]},{"name":"Banded chest press","pattern":"h_push","muscle":"Chest","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Anchor behind, press forward.","types":["muscle","strength","general","weight_loss"]},{"name":"Incline dumbbell press","pattern":"incline_push","muscle":"Upper chest","equipment":["gym","db"],"level":1,"reps":[8,12],"unit":"reps","cue":"Bench slightly raised.","types":["muscle","strength","general","weight_loss"]},{"name":"Incline barbell press","pattern":"incline_push","muscle":"Upper chest","equipment":["gym"],"level":2,"reps":[6,10],"unit":"reps","cue":"Bar to upper chest.","types":["muscle","strength","general"]},{"name":"Incline machine press","pattern":"incline_push","muscle":"Upper chest","equipment":["gym"],"level":1,"reps":[8,12],"unit":"reps","cue":"Keep shoulders down.","types":["muscle","strength","general","weight_loss"]},{"name":"Incline push-up","pattern":"incline_push","muscle":"Upper chest","equipment":["gym","db","band"],"level":1,"reps":[8,20],"unit":"reps","cue":"Hands raised, body straight.","types":["muscle","strength","general","weight_loss"]},{"name":"Cable fly","pattern":"chest_iso","muscle":"Chest","equipment":["gym"],"level":1,"reps":[10,15],"unit":"reps","cue":"Soft elbows, hug a tree.","types":["muscle","strength","general"]},{"name":"Dumbbell fly","pattern":"chest_iso","muscle":"Chest","equipment":["db"],"level":2,"reps":[10,15],"unit":"reps","cue":"Stop at a comfortable stretch.","types":["muscle","strength","general"]},{"name":"Pec deck","pattern":"chest_iso","muscle":"Chest","equipment":["gym"],"level":1,"reps":[10,15],"unit":"reps","cue":"Squeeze, return slowly.","types":["muscle","strength","general"]},{"name":"Band fly","pattern":"chest_iso","muscle":"Chest","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Soft elbows, hands meet in front.","types":["muscle","strength","general"]},{"name":"Seated dumbbell shoulder press","pattern":"v_push","muscle":"Shoulders","equipment":["gym","db"],"level":1,"reps":[8,12],"unit":"reps","cue":"Don't arch your back.","types":["muscle","strength","general","weight_loss"]},{"name":"Standing dumbbell press","pattern":"v_push","muscle":"Shoulders","equipment":["gym","db"],"level":2,"reps":[6,10],"unit":"reps","cue":"Squeeze glutes, press overhead.","types":["muscle","strength","general"]},{"name":"Machine shoulder press","pattern":"v_push","muscle":"Shoulders","equipment":["gym"],"level":1,"reps":[8,12],"unit":"reps","cue":"Start at ear level.","types":["muscle","strength","general","weight_loss"]},{"name":"Overhead barbell press","pattern":"v_push","muscle":"Shoulders","equipment":["gym"],"level":2,"reps":[5,8],"unit":"reps","cue":"Ribs down, head through at top.","types":["muscle","strength","general"]},{"name":"Band shoulder press","pattern":"v_push","muscle":"Shoulders","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Stand on band, press up.","types":["muscle","strength","general","weight_loss"]},{"name":"Pike push-up","pattern":"v_push","muscle":"Shoulders","equipment":["band"],"level":2,"reps":[6,12],"unit":"reps","cue":"Hips high, head toward floor.","types":["muscle","strength","general"]},{"name":"Chest-supported row","pattern":"h_pull","muscle":"Back","equipment":["gym","db"],"level":1,"reps":[8,12],"unit":"reps","cue":"Chest on pad, elbows back.","types":["muscle","strength","general","weight_loss"]},{"name":"One-arm dumbbell row","pattern":"h_pull","muscle":"Back","equipment":["gym","db"],"level":1,"reps":[8,12],"unit":"reps","cue":"Pull to hip.","types":["muscle","strength","general","weight_loss"]},{"name":"Seated cable row","pattern":"h_pull","muscle":"Back","equipment":["gym"],"level":1,"reps":[8,12],"unit":"reps","cue":"Stay tall, pause at ribs.","types":["muscle","strength","general","weight_loss"]},{"name":"Barbell row","pattern":"h_pull","muscle":"Back","equipment":["gym"],"level":2,"reps":[6,10],"unit":"reps","cue":"Hinge, back flat, pull to belly.","types":["muscle","strength","general"]},{"name":"Band row","pattern":"h_pull","muscle":"Back","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Squeeze shoulder blades.","types":["muscle","strength","general","weight_loss"]},{"name":"Inverted row","pattern":"h_pull","muscle":"Back","equipment":["band"],"level":2,"reps":[6,12],"unit":"reps","cue":"Body straight, chest to bar.","types":["muscle","strength","general"]},{"name":"Lat pulldown","pattern":"v_pull","muscle":"Back","equipment":["gym"],"level":1,"reps":[8,12],"unit":"reps","cue":"Bar to upper chest.","types":["muscle","strength","general","weight_loss"]},{"name":"Assisted pull-up","pattern":"v_pull","muscle":"Back","equipment":["gym"],"level":1,"reps":[6,10],"unit":"reps","cue":"Full hang, chest up.","types":["muscle","strength","general"]},{"name":"Pull-up","pattern":"v_pull","muscle":"Back","equipment":["gym"],"level":2,"reps":[4,10],"unit":"reps","cue":"No swinging.","types":["muscle","strength","general"]},{"name":"Kneeling band pulldown","pattern":"v_pull","muscle":"Back","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Elbows down to ribs.","types":["muscle","strength","general","weight_loss"]},{"name":"Dumbbell pullover","pattern":"v_pull","muscle":"Back","equipment":["db"],"level":1,"reps":[8,12],"unit":"reps","cue":"Arc back, stop at a comfortable stretch.","types":["muscle","strength","general","weight_loss"]},{"name":"Cable lateral raise","pattern":"side_delt","muscle":"Shoulders","equipment":["gym"],"level":1,"reps":[12,15],"unit":"reps","cue":"Lift to shoulder height.","types":["muscle","strength","general"]},{"name":"Dumbbell lateral raise","pattern":"side_delt","muscle":"Shoulders","equipment":["gym","db"],"level":1,"reps":[12,15],"unit":"reps","cue":"Lead with elbows.","types":["muscle","strength","general"]},{"name":"Band lateral raise","pattern":"side_delt","muscle":"Shoulders","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Slow on the way down.","types":["muscle","strength","general"]},{"name":"Reverse pec deck","pattern":"rear_delt","muscle":"Shoulders","equipment":["gym"],"level":1,"reps":[12,15],"unit":"reps","cue":"Arms wide, no shrugging.","types":["muscle","strength","general"]},{"name":"Cable face pull","pattern":"rear_delt","muscle":"Shoulders","equipment":["gym"],"level":1,"reps":[12,15],"unit":"reps","cue":"Pull to forehead, elbows high.","types":["muscle","strength","general"]},{"name":"Dumbbell reverse fly","pattern":"rear_delt","muscle":"Shoulders","equipment":["db"],"level":1,"reps":[12,15],"unit":"reps","cue":"Hinge, raise arms wide.","types":["muscle","strength","general"]},{"name":"Band pull-apart","pattern":"rear_delt","muscle":"Shoulders","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Straight arms, squeeze back.","types":["muscle","strength","general"]},{"name":"Dumbbell curl","pattern":"biceps","muscle":"Biceps","equipment":["gym","db"],"level":1,"reps":[10,15],"unit":"reps","cue":"Elbows by sides.","types":["muscle","strength","general"]},{"name":"Hammer curl","pattern":"biceps","muscle":"Biceps","equipment":["gym","db"],"level":1,"reps":[10,15],"unit":"reps","cue":"Palms face in.","types":["muscle","strength","general"]},{"name":"Cable curl","pattern":"biceps","muscle":"Biceps","equipment":["gym"],"level":1,"reps":[10,15],"unit":"reps","cue":"No swinging.","types":["muscle","strength","general"]},{"name":"Band curl","pattern":"biceps","muscle":"Biceps","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Stand on band, curl up.","types":["muscle","strength","general"]},{"name":"Triceps pushdown","pattern":"triceps","muscle":"Triceps","equipment":["gym"],"level":1,"reps":[10,15],"unit":"reps","cue":"Elbows by sides.","types":["muscle","strength","general"]},{"name":"Overhead dumbbell extension","pattern":"triceps","muscle":"Triceps","equipment":["gym","db"],"level":1,"reps":[10,15],"unit":"reps","cue":"Elbows point up.","types":["muscle","strength","general"]},{"name":"Band pushdown","pattern":"triceps","muscle":"Triceps","equipment":["band"],"level":1,"reps":[12,20],"unit":"reps","cue":"Anchor high, straighten arms.","types":["muscle","strength","general"]},{"name":"Bench dip","pattern":"triceps","muscle":"Triceps","equipment":["db","band"],"level":2,"reps":[8,15],"unit":"reps","cue":"Go only as deep as comfortable.","types":["muscle","strength","general"]},{"name":"Plank","pattern":"core","muscle":"Core","equipment":["gym","db","band"],"level":1,"reps":[20,60],"unit":"seconds","cue":"Straight line, head to heels.","types":["muscle","strength","general","weight_loss"]},{"name":"Dead bug","pattern":"core","muscle":"Core","equipment":["gym","db","band"],"level":1,"reps":[8,12],"unit":"reps","cue":"Low back stays down.","types":["muscle","strength","general","weight_loss"]},{"name":"Side plank","pattern":"core","muscle":"Core","equipment":["gym","db","band"],"level":1,"reps":[20,45],"unit":"seconds","cue":"Hold each side. Hips up.","types":["muscle","strength","general","weight_loss"]},{"name":"Cable crunch","pattern":"core","muscle":"Core","equipment":["gym"],"level":1,"reps":[10,15],"unit":"reps","cue":"Curl ribs to hips.","types":["muscle","strength","general","weight_loss"]},{"name":"Hanging knee raise","pattern":"core","muscle":"Core","equipment":["gym"],"level":2,"reps":[8,15],"unit":"reps","cue":"No swinging.","types":["muscle","strength","general"]},{"name":"Pallof press","pattern":"core","muscle":"Core","equipment":["gym","band"],"level":1,"reps":[10,15],"unit":"reps","cue":"Don't let it twist you.","types":["muscle","strength","general","weight_loss"]},{"name":"Treadmill incline walk","pattern":"cardio","muscle":"Heart and lungs","equipment":["gym"],"level":1,"reps":[10,20],"unit":"minutes","cue":"Go easy enough to talk.","types":["weight_loss","general"]},{"name":"Stationary bike","pattern":"cardio","muscle":"Heart and lungs","equipment":["gym"],"level":1,"reps":[10,20],"unit":"minutes","cue":"Go easy enough to talk.","types":["weight_loss","general"]},{"name":"Elliptical","pattern":"cardio","muscle":"Heart and lungs","equipment":["gym"],"level":1,"reps":[10,20],"unit":"minutes","cue":"Go easy enough to talk.","types":["weight_loss","general"]},{"name":"Rowing machine","pattern":"cardio","muscle":"Heart and lungs","equipment":["gym"],"level":1,"reps":[5,15],"unit":"minutes","cue":"Go easy enough to talk.","types":["weight_loss","general"]},{"name":"Brisk walk","pattern":"cardio","muscle":"Heart and lungs","equipment":["gym","db","band"],"level":1,"reps":[10,30],"unit":"minutes","cue":"Go easy enough to talk.","types":["weight_loss","general"]},{"name":"Easy run","pattern":"cardio","muscle":"Heart and lungs","equipment":["gym","db","band"],"level":2,"reps":[10,20],"unit":"minutes","cue":"Go easy enough to talk.","types":["weight_loss","general"]},{"name":"Jumping jacks","pattern":"cardio","muscle":"Heart and lungs","equipment":["db","band"],"level":1,"reps":[2,5],"unit":"minutes","cue":"Go easy enough to talk.","types":["weight_loss","general"]},{"name":"High knees","pattern":"cardio","muscle":"Heart and lungs","equipment":["db","band"],"level":1,"reps":[1,3],"unit":"minutes","cue":"Go easy enough to talk.","types":["weight_loss","general"]},{"name":"Mountain climbers","pattern":"cardio","muscle":"Heart and lungs","equipment":["gym","db","band"],"level":1,"reps":[1,3],"unit":"minutes","cue":"Go easy enough to talk.","types":["weight_loss","general"]}]};
// getWorkout(db, {goal, equipment, level, history, date})
// goal: muscle | strength | both | general | weight_loss; equipment: gym | db | band
// Lifting comes before cardio: order hasn't been shown to change fat loss,
// and lifting first favors lower-body strength (Eddens et al. 2018).
// level: 1 new, 2 regular; history: [{date:'YYYY-MM-DD', workout, exercises:[names]}]
const SPLIT = {
  muscle: ['Push Focus','Legs A','Pull Focus','Legs B'],
  strength: ['Push Focus','Legs A','Pull Focus','Legs B'],
  general: ['Full body A','Full body B'],
  weight_loss: ['Fat loss A','Fat loss B','Fat loss C']
};
const FALLBACK = { ham_iso:'hinge', quad_iso:'lunge', v_pull:'h_pull', chest_iso:'h_push', rear_delt:'h_pull' };
const COMPOUND = ['squat','hinge','lunge','h_push','incline_push','v_push','h_pull','v_pull'];

// Custom split: 4+ days is upper/lower; 2-3 days adds a full-body day so muscles are still hit often
// Which workouts run, and on which days of the 7-day cycle
const DAYS={2:[1,4],3:[1,3,5],4:[1,2,4,5],5:[1,2,4,5,6],6:[1,2,3,5,6,7]};
const OWN_DAYS={Push:'Push Focus',Pull:'Pull Focus',Legs:'Legs',Upper:'Upper A',Lower:'Lower A','Full body':'Full Body C','Chest and back':'Chest and Back','Shoulders and arms':'Arms and Shoulders'};
const STARTER={gym:[['Leg press','Machine chest press','Seated cable row','Dead bug','Seated leg curl'],['Dumbbell Romanian deadlift','Lat pulldown','Machine shoulder press','Goblet squat','Plank']],
db:[['Goblet squat','Dumbbell bench press','One-arm dumbbell row','Dead bug','Glute bridge'],['Dumbbell Romanian deadlift','Dumbbell pullover','Seated dumbbell shoulder press','Reverse lunge','Plank']],
band:[['Bodyweight squat','Incline push-up','Band row','Dead bug','Glute bridge'],['Band good morning','Kneeling band pulldown','Band shoulder press','Split squat','Plank']]};
// 4 lifts x 2 sets; a 5th lift after 6 workouts; 3 sets on the first two after 12
function starterPlan(db, split, past, date, goal, equipment, lineup) {
  const done = past.filter(h => h.workout).length, n = past.filter(h => /^Starter/.test(h.workout)).length, at = n % 2;
  const find = x => db.exercises.find(e => e.name === x);
  const list = STARTER[equipment][at].slice(0, n < 6 ? 4 : 5).map((d, i) => { const x = (lineup[split[at]] || [])[i] || d, e = find(x); return { name: x, sets: n >= 12 && i < 2 ? 3 : 2, reps: e.unit === 'seconds' ? [20, 30] : [8, 12], unit: e.unit, restSeconds: 90, cue: e.cue }; });
  const slots = list.map(x => x.name);
  if (goal === 'weight_loss') { const x = equipment === 'gym' ? 'Treadmill incline walk' : 'Brisk walk'; list.push({ name: x, sets: 1, reps: [Math.min(20, 10 + 5 * Math.floor(done / 4))], unit: 'minutes', restSeconds: 60, cue: find(x).cue }); }
  return { date, workout: split[at], goal, exercises: list, v: 13, next: split[1 - at], spill: [], minutes: estimate(list), slots };
}
function schedule(type, days = '4', own = [], novice = false) {
  if (days === 'own') {
    let legs = 0; const names = [], nums = [];
    own.forEach((d, i) => { if (OWN_DAYS[d]) { names.push(d === 'Legs' ? (legs++ % 2 ? 'Legs B' : 'Legs A') : OWN_DAYS[d]); nums.push(i + 1); } });
    if (names.length) return { names, nums };
    days = '4';
  }
  if (novice) return { names: ['Starter A', 'Starter B'], nums: DAYS[days === '2' ? 2 : 3] };
  if (type === 'general' || type === 'weight_loss') return { names: SPLIT[type], nums: DAYS[days === '2' ? 2 : 3] };
  const names = { 2: ['Start A','Start B'], 3: ['Start A','Start B'],
    5: ['Push Focus','Legs A','Pull Focus','Upper Mix','Legs B'],
    6: ['Push Focus','Legs A','Pull Focus','Chest and Back','Legs B','Arms and Shoulders'] }[days] || SPLIT[type];
  return { names, nums: DAYS[days] || DAYS[4] };
}
function splitFor(type, days, own, novice) { return schedule(type, days, own, novice).names; }
// Workouts saved under earlier names keep their place in the rotation
const ALIAS={'Upper A':'Push Focus','Lower A':'Legs A','Upper B':'Pull Focus','Lower B':'Legs B','Full Body C':'Pull Focus'};
const renamed=(n,split)=>split.includes(n)?n:ALIAS[n]||n;

function getWorkout(db, {goal, equipment, level = 1, history = [], date, days = '4', own, novice = false, lineup = {}}) {
  const type = goal === 'both' ? 'muscle' : goal;
  const split = splitFor(type, days, own, novice);
  const starter = (days === '2' || days === '3') && (type === 'muscle' || type === 'strength');
  if (starter) level = 1;
  if (!split) throw new Error('Unknown goal: ' + goal);
  const past = history.filter(h => h.date < date).sort((a, b) => a.date.localeCompare(b.date));
  const last = [...past].reverse().find(h => split.includes(renamed(h.workout, split)));
  if (split[0] === 'Starter A') return starterPlan(db, split, past, date, goal, equipment, lineup);
  // A split that repeats a workout is followed by position, not by name
  const sessions = past.filter(h => h.workout).length, repeats = new Set(split).size < split.length;
  const at = repeats ? sessions % split.length : last ? (split.indexOf(renamed(last.workout, split)) + 1) % split.length : 0;
  const name = split[at], next = split[(at + 1) % split.length];
  // A volume round covers every workout for a body region before its strength round starts
  const region = n => /^Legs/.test(n) ? 'legs' : 'upper';
  const count = past.filter(h => split.includes(renamed(h.workout, split)) && region(renamed(h.workout, split)) === region(name)).length;
  const phase = goal === 'both' ? (!novice && Math.floor(count / split.filter(n => region(n) === region(name)).length) % 2 ? 'strength' : 'volume') : undefined;
  // New lifters never go below 8 reps, whatever the goal or phase
  const floor = p => { if (novice && p.unit === 'reps') { p.reps = [Math.max(p.reps[0], 8), Math.max(p.reps[1] || p.reps[0], 12)]; p.restSeconds = Math.min(p.restSeconds, 120); } return p; };
  // Keep the same exercises each time a workout comes round
  const prev = [...past].reverse().find(h => renamed(h.workout, split) === name), slots = [];
  const used = new Set();
  const lastDone = n => past.reduce((d, h) => h.exercises.includes(n) ? h.date : d, '');

  const pool = (pattern, max) => db.exercises.filter(e => e.pattern === pattern && !used.has(e.name) &&
    e.types.includes(type) && e.equipment.includes(equipment) && e.level <= max &&
    // the cardio block must be something you can sustain
    (pattern !== 'cardio' || e.reps[1] >= 15));

  const exercises = db.workouts.find(w => w.name === name).slots.map((pattern, i) => {
    let list = pool(pattern, level);
    if (!list.length && FALLBACK[pattern]) list = pool(FALLBACK[pattern], level);
    if (!list.length) list = pool(pattern, 2);
    if (!list.length) return null;
    const main = i < 2 && type !== 'weight_loss';
    // First time through: main lifts favor the most recent choice, the rest the least recent.
    list.sort((a, b) => main ? lastDone(b.name).localeCompare(lastDone(a.name))
                             : lastDone(a.name).localeCompare(lastDone(b.name)));
    const e = list.find(x => x.name === (lineup[name] || [])[i]) || list.find(x => prev && prev.exercises.includes(x.name)) || list[0];
    slots[i] = e.name;
    used.add(e.name);
    const p = prescribe(e, goal, level, main);
    if (phase) applyPhase(p, e, phase);
    if (!main && p.restSeconds > 120) p.restSeconds = 120;
    if (goal === 'weight_loss') { if (e.pattern === 'cardio') p.reps = [novice ? Math.min(20, 10 + 5 * Math.floor(past.filter(h => h.workout).length / 4)) : 20]; else p.restSeconds = 75; }
    // Small muscles get little work from compounds, so they get extra sets
    if (level === 2 && (type === 'muscle' || type === 'strength')) p.sets = main ? 4 : { side_delt: 4, rear_delt: 4, biceps: 4, calf: 5 }[e.pattern] || p.sets;
    if (starter && e.pattern !== 'core') p.sets = 3;
    if (days === '2' && COMPOUND.includes(e.pattern)) p.sets = 3;
    return floor(p);
  }).filter(Boolean);
  // Work that didn't fit last time in this body region goes first in line today
  const info = n => DB.exercises.find(e => e.name === n);
  const lastSame = [...past].reverse().find(h => split.includes(renamed(h.workout, split)) && region(renamed(h.workout, split)) === region(name));
  for (const c of (lastSame && lastSame.spill) || []) {
    const e = info(c.name);
    if (!e || !e.equipment.includes(equipment)) continue;
    const match = exercises.find(x => info(x.name).pattern === e.pattern);
    if (match) match.sets = Math.min(5, match.sets + c.sets);
    else { const p = prescribe(e, goal, level, false); if (phase) applyPhase(p, e, phase); p.sets = c.sets; p.carried = true; exercises.push(floor(p)); }
  }
  const { kept, spill, minutes } = fit(order(exercises));
  const ordered = kept;

  // Weight loss depends on total weekly activity, so report the target too.
  const weekly = goal === 'weight_loss' ? { cardioMinutes: [150, 300] } : undefined;
  return { date, workout: name, goal, weekly, exercises: ordered, v: 13, next, phase, spill, minutes, slots };
}

function prescribe(e, goal, level, main, heavyDay) {
  let [lo, hi] = e.reps, sets = goal === 'general' ? 2 : 3, rest = main ? 120 : 75;
  if (e.pattern === 'cardio') {
    return { name: e.name, sets: 1, reps: [level === 1 ? 20 : 30], unit: e.unit, restSeconds: 60, cue: e.cue };
  }
  if (main && goal === 'strength' && e.unit === 'reps' && (hi <= 10 || (e.pattern === 'h_pull' && hi <= 12)) && COMPOUND.includes(e.pattern)) {
    [lo, hi] = goal === 'strength' ? [3, 6] : [4, 6]; sets = goal === 'strength' ? 4 : 3; rest = 180;
  }
  if (goal === 'weight_loss') rest = 90;
  if (level === 1) sets = Math.min(sets, 2);
  return { name: e.name, sets, reps: [lo, hi], unit: e.unit, restSeconds: rest, cue: e.cue };
}

// Order: main lifts, other compounds, accessories in opposing pairs, cardio
const OPPOSITE={biceps:'triceps',triceps:'biceps',chest_iso:'rear_delt',rear_delt:'chest_iso',quad_iso:'ham_iso',ham_iso:'quad_iso',calf:'hips',hips:'calf'};
function order(list){const info=n=>DB.exercises.find(e=>e.name===n),mains=list.slice(0,2).filter(x=>COMPOUND.includes(info(x.name).pattern));
let comp=list.filter(x=>!mains.includes(x)&&COMPOUND.includes(info(x.name).pattern)),acc=list.filter(x=>!mains.includes(x)&&!comp.includes(x)&&info(x.name).pattern!=='cardio');
const out=[...mains];while(comp.length){const m=out.length?info(out[out.length-1].name).muscle:'',i=Math.max(0,comp.findIndex(x=>info(x.name).muscle!==m));out.push(...comp.splice(i,1))}
const pairs=[],single=[];while(acc.length){const a=acc.shift(),i=acc.findIndex(b=>OPPOSITE[info(a.name).pattern]===info(b.name).pattern);if(i<0)single.push(a);else pairs.push(a,...acc.splice(i,1))}
return [...out,...pairs,...single,...list.filter(x=>info(x.name).pattern==='cardio')]}
const AREAS={squat:['quads','glutes'],lunge:['quads','glutes'],hinge:['hamstrings','glutes'],quad_iso:['quads'],ham_iso:['hamstrings'],hips:['glutes'],h_push:['chest','shoulders'],incline_push:['chest','shoulders'],chest_iso:['chest'],v_push:['shoulders'],h_pull:['back'],v_pull:['back'],side_delt:['shoulders'],rear_delt:['shoulders','back']};
const WARMUPS=[['Arm circles','10 each way',['shoulders']],['Band pull-aparts','15',['back','shoulders']],['Scapular push-ups','10',['chest','back']],['Leg swings','10 each leg',['quads','hamstrings','glutes']],['Bodyweight squats','10',['quads','glutes']],['Glute bridges','12',['glutes','hamstrings']]];
// Muscles each movement trains: 1 = directly, 0.5 = indirectly
const CONTRIB={squat:{Quads:1,Glutes:.5},lunge:{Quads:1,Glutes:.5},hinge:{Hamstrings:1,Glutes:1},quad_iso:{Quads:1},ham_iso:{Hamstrings:1},calf:{Calves:1},hips:{Glutes:1},h_push:{Chest:1,'Front delts':.5,Triceps:.5},incline_push:{Chest:1,'Front delts':.5,Triceps:.5},chest_iso:{Chest:1},v_push:{'Front delts':1,'Side delts':.5,Triceps:.5},h_pull:{Back:1,Biceps:.5,'Rear delts':.5},v_pull:{Back:1,Biceps:.5},side_delt:{'Side delts':1},rear_delt:{'Rear delts':1},biceps:{Biceps:1},triceps:{Triceps:1},core:{Core:1}};
function applyPhase(p, e, phase) {
  if (e.unit !== 'reps' || e.pattern === 'cardio' || e.pattern === 'core' || e.reps[1] > 15) return;
  const compound = COMPOUND.includes(e.pattern);
  if (phase === 'volume') { if (compound && e.reps[1] <= 12) p.reps = [8, 12]; if (p.restSeconds > 90) p.restSeconds = 90; return; }
  if (compound) { if (e.reps[1] <= 12) { p.reps = e.pattern === 'lunge' ? [6, 8] : [4, 6]; p.restSeconds = 180; } }
  else p.reps = ['side_delt', 'rear_delt', 'calf', 'hips'].includes(e.pattern) ? [8, 10] : [6, 8];
}
// Keep a session within an hour. Extra sets move to the next workout for the same body region.
const LIMIT = 60;
function estimate(list) {
  const info = n => DB.exercises.find(e => e.name === n);
  return Math.round(list.reduce((t, x, i) => {
    const e = info(x.name);
    if (e.pattern === 'cardio') return t + x.reps[0] * 60;
    const work = x.unit === 'seconds' ? x.reps[0] : 40;
    // Paired accessories share their rest time
    const perSet = !COMPOUND.includes(e.pattern) && x.restSeconds <= 90 ? 100 : work + x.restSeconds;
    return t + 60 + x.sets * perSet + (i < 2 && COMPOUND.includes(e.pattern) ? 150 : 0);
  }, 360) / 60);
}
function fit(list) {
  const info = n => DB.exercises.find(e => e.name === n), left = {};
  const kept = list.map(x => ({ ...x }));
  const accessory = x => !COMPOUND.includes(info(x.name).pattern) && info(x.name).pattern !== 'cardio';
  const spare = (i, x) => i > 1 && info(x.name).pattern !== 'cardio';
  while (estimate(kept) > LIMIT) {
    // Trim from the end: accessories down to 2 sets, then other lifts, then drop whole exercises
    const last = test => { for (let i = kept.length - 1; i >= 0; i--) if (spare(i, kept[i]) && test(kept[i])) return i; return -1; };
    // Calves and side delts get little from other lifts, so they are trimmed last
    const small = x => ['calf', 'side_delt'].includes(info(x.name).pattern);
    let i = last(x => !x.carried && !small(x) && accessory(x) && x.sets > 2);
    if (i < 0) i = last(x => x.sets > 3);
    if (i < 0) i = last(x => x.sets > 2);
    if (i < 0 && kept[0].sets > 3) i = kept[1] && kept[1].sets > 3 ? 1 : 0;
    if (i >= 0) { kept[i].sets--; left[kept[i].name] = (left[kept[i].name] || 0) + 1; continue; }
    i = last(x => !x.carried && !small(x) && accessory(x)); if (i < 0) i = last(() => true);
    if (i < 0) break;
    const [gone] = kept.splice(i, 1); if (!gone.carried) left[gone.name] = (left[gone.name] || 0) + gone.sets;
  }
  return { kept, minutes: estimate(kept), // Carry at most two exercises, so leftovers never pile up
    spill: Object.entries(left).filter(([name]) => !list.find(x => x.name === name && x.carried)).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([name, sets]) => ({ name, sets: Math.min(sets, 2) })) };
}
