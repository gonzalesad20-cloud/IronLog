// getWorkout(db, {goal, equipment, level, history, date})
// goal: muscle | strength | both | general | weight_loss; equipment: gym | db | band
// Lifting comes before cardio: order hasn't been shown to change fat loss,
// and lifting first favors lower-body strength (Eddens et al. 2018).
// level: 1 new, 2 regular; history: [{date:'YYYY-MM-DD', workout, exercises:[names]}]
const SPLIT = {
  muscle: ['Upper A','Lower A','Upper B','Lower B'],
  strength: ['Upper A','Lower A','Upper B','Lower B'],
  general: ['Full body A','Full body B'],
  weight_loss: ['Fat loss A','Fat loss B','Fat loss C']
};
const FALLBACK = { ham_iso:'hinge', quad_iso:'lunge', v_pull:'h_pull', chest_iso:'h_push', rear_delt:'h_pull' };
const COMPOUND = ['squat','hinge','lunge','h_push','incline_push','v_push','h_pull','v_pull'];

function getWorkout(db, {goal, equipment, level = 1, history = [], date}) {
  const type = goal === 'both' ? 'muscle' : goal;
  const split = SPLIT[type];
  if (!split) throw new Error('Unknown goal: ' + goal);
  const past = history.filter(h => h.date < date).sort((a, b) => a.date.localeCompare(b.date));
  const last = [...past].reverse().find(h => split.includes(h.workout));
  const name = split[last ? (split.indexOf(last.workout) + 1) % split.length : 0];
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
    // Main lifts stay the same so you can progress; everything else rotates.
    list.sort((a, b) => main ? lastDone(b.name).localeCompare(lastDone(a.name))
                             : lastDone(a.name).localeCompare(lastDone(b.name)));
    const e = list[0];
    used.add(e.name);
    return prescribe(e, goal, level, main);
  }).filter(Boolean);

  // Weight loss depends on total weekly activity, so report the target too.
  const weekly = goal === 'weight_loss' ? { cardioMinutes: [150, 300] } : undefined;
  return { date, workout: name, goal, weekly, exercises };
}

function prescribe(e, goal, level, main) {
  let [lo, hi] = e.reps, sets = goal === 'general' ? 2 : 3, rest = main ? 120 : 75;
  if (e.pattern === 'cardio') {
    return { name: e.name, sets: 1, reps: [level === 1 ? 20 : 30], unit: e.unit, restSeconds: 60, cue: e.cue };
  }
  if (main && (goal === 'strength' || goal === 'both') && e.unit === 'reps' && hi <= 10 && COMPOUND.includes(e.pattern)) {
    [lo, hi] = goal === 'strength' ? [3, 6] : [4, 6]; sets = goal === 'strength' ? 4 : 3; rest = 180;
  }
  if (goal === 'weight_loss') { rest = 90; if (e.unit === 'reps') [lo, hi] = [Math.max(lo, 12), Math.max(hi, 15)]; }
  if (level === 1) sets = Math.min(sets, 2);
  return { name: e.name, sets, reps: [lo, hi], unit: e.unit, restSeconds: rest, cue: e.cue };
}

if (typeof module !== 'undefined') module.exports = { getWorkout };
