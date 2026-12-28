# IronLog change spec (December 27, 2026)

For the coding agent. Keep user data, saved history and the visual design (colors, type, styling). Item 3 changes layout order only. Bump the cache name in `sw.js`.

**Guiding rule:** every screen reads in a few seconds. One headline, one number, one action. Detail goes behind a tap.

## Status: December 28, 2026
**Order of work steps 1–5 are built** in `IronLog-fixes.zip` (cache `v25`, plan `13`). The sections below are kept as the original spec and reasoning.

Choices that differ from the spec:
- Mid-workout, only a lighter weight is suggested. Increases happen next session, after every set hits the top.
- Supersets are off for everyone until turned on.
- Jumping jacks, High knees and Mountain climbers stay, because they can be picked as swaps.

Not verified on a real iPhone. Calorie display is unchanged by your choice.

---

## Muscle coverage score
On the dashboard. Each of 10 muscles scores its logged sets in the last 7 days against a target (new: 4; 2–3 days: 6; otherwise 10), capped at 100%, then averaged. Helper muscles count half. Ideas taken from Pennate's public homepage; its formula isn't published. The 4 and 6 targets are our choice.

---

## Research check: reps, sets and rest

Main source: ACSM position stand, Currier et al. 2026, Med Sci Sports Exerc 58(4):851-872 (137 reviews). Rest: Singer et al. 2024, Front Sports Act Living 6:1429789.

| Rule in the app | Verdict |
|---|---|
| Muscle reps 6–20, depending on exercise | **Supported** if sets are hard. Muscle grows across light to heavy loads. |
| Stop with 2–3 reps left | **Supported.** Failure isn't needed. Now shown on screen. |
| Strength 3–6 reps | **Supported.** Heavier loads (80% of max or more) build more strength. |
| At least 2 sets per exercise | **Supported.** |
| 4–5 sets on main lifts and small muscles | **Allowed, not required.** Extra sets give less each time. Strength guidance is 2–3. |
| Weekly target 10–20 sets per muscle | **Supported:** 10+ helps growth; returns fade near 18–20. The 6-set target for 2–3 days is our choice. |
| Rest 75–180 s | **Supported.** Over 60 s helps growth slightly; little gain past 90 s. |
| Weight loss forced to 12–15 reps | **Not supported.** Removed. |
| Volume and strength rounds | **Optional.** Periodization didn't consistently matter. |
| Beginners never under 8 reps | **Coaching choice.** Not required by research, and heavier work builds more strength. |
| Comeback sets, ramp-up sets, timed holds, weight-jump rule | **Not settled by these sources.** Coaching practice. |

Cardio minutes were not checked.

### Gap: weekly volume
8 simulated weeks, full gym, approximate average sets per week:

| Plan | Chest | Back | Quads | Verdict |
|---|---|---|---|---|
| Regular, 5–6 days | 14–16 | 15 | 14 | Meets 10+ for these |
| Regular, 4 days | 9 | 10 | 14 | Chest slightly short |
| New, 4 days | 6 | 6 | 8 | Below 10 |
| New, weight loss, 2–3 days | 4 | 4–6 | 8 | Well below 10 |

10+ is for best growth, not a minimum for progress. For beginners, keep the lighter start and build toward 10 later.

Also: a new lifter on 2–3 days (muscle goal) gets a 57–60 minute session. The Starter plan in item 1 should fix this.

---

## Weight-loss guidance

Sources: ACSM consensus statement on physical activity and excess body weight (2024); CDC "Steps for Losing Weight".

| Advice | In the app |
|---|---|
| Build to at least 150 moderate minutes a week; more gives more, up to about 300 | Weekly cardio tracker (done) |
| Start gradually | New lifters: 10, 15, then 20 minute cardio blocks (done; step size is our choice) |
| Strength train at least 2 days a week | Weight-loss plan (already there) |
| Aim for 5–10% weight loss, about 1–2 lb a week | "Weight loss basics" (done) |
| Food, sleep and stress matter too | "Weight loss basics" (done) |
| Personal diet advice comes from a professional | No calorie targets in the app |

**Still open:** onboarding safety question (item 1); weight trend over time; reconsider showing calories burned to weight-loss users, since estimates are rough.

In item 1, replace the line about a bar "toward 150 minutes" with this tracker, and soften "Lifting helps you keep muscle" to "can help".

---

## Order of work
1. Open bugs above
2. Starter plan (item 1)
3. Training logic (item 4)
4. Copy (item 2)
5. Dashboard (item 3)

---

## 1. Workouts for users without their own split

### Onboarding
Ask, one tap each:
1. Goal
2. Equipment
3. Experience
4. Days per week: 2, 3, 4, 5+
5. Safety: "Heart condition, chest pain, dizziness, or told by a doctor to limit exercise?" If yes, advise medical clearance before starting.

Skipping experience must default to **new**.

### Who gets what

| User | Plan |
|---|---|
| New or coming back, any goal | Starter |
| Regular, 2–3 days | Full body A/B |
| Regular, 4 days | Upper/Lower |
| Regular, 5–6 days | Current rotation with leg days |
| Regular, weight loss | Full body, 2–3 days, plus weekly activity goal |

### Starter plan
Two full-body workouts, alternating, on non-consecutive days (2 or 3 a week).

| Phase | Lifts × sets | Effort | Walk after | Target time |
|---|---|---|---|---|
| Weeks 1–2 | 4 × 2 | 3 reps left | Optional, 5–10 min | 25–30 min |
| Weeks 3–4 | 5 × 2 | 2–3 reps left | Optional, 10 min | 30–35 min |
| Weeks 5–6 | 5 lifts, 3 sets on first two | 2 reps left | Optional, 10–15 min | 35–45 min |

Reps: 8–12. Rest: 90 s. No supersets. Maximum 3 warm-up moves.

| Equipment | Workout A | Workout B | Added in week 3 (A / B) |
|---|---|---|---|
| Gym | Leg press, Machine chest press, Seated cable row, Dead bug | Dumbbell Romanian deadlift, Lat pulldown, Machine shoulder press, Goblet squat | Seated leg curl / Plank |
| Dumbbells | Goblet squat, Dumbbell bench press, One-arm dumbbell row, Dead bug | Dumbbell Romanian deadlift, Dumbbell pullover, Seated dumbbell shoulder press, Reverse lunge | Glute bridge / Plank |
| Bands | Bodyweight squat, Incline push-up, Band row, Dead bug | Band good morning, Kneeling band pulldown, Band shoulder press, Split squat | Glute bridge / Plank |

### Make it easy to stick with
- Phases advance by **completed workouts** (every 4–6), not calendar dates. A missed day never counts against them.
- Add a "Short on time" button: first 3 lifts, counts as a full workout.
- After workouts 1–3 ask "How was that?" (Easy / Right / Too much). "Too much" drops one set per lift.
- After about 12–18 workouts, **offer** the next plan. Don't switch automatically.
- Weight loss: replace the fixed 20 min cardio block with a weekly activity bar that builds gradually toward 150 minutes. State once: "Food drives most weight change. Lifting helps you keep muscle." No diet numbers.

*Basis:* ACSM's 2026 position stand supports training at least twice a week and stopping short of failure. In the STRRIDE trials of inactive adults with overweight or obesity, most dropouts happened during the ramp-up, so start small. The exact phases, times and exercise picks above are coaching judgment. Starter volume is deliberately below the usual 10 sets per muscle per week.

---

## 2. Plain language

### Voice
- Talk like a good trainer standing next to you.
- One idea per line, about 12 words or fewer.
- Use contractions. Use everyday words.
- Lead with the action.
- No filler praise, no lecturing.
- Say "2 more reps in the tank", not "RIR". Say "main lifts" and "extras", not "secondary compounds" and "accessories".

### Do this first
`coach()` advice is **read back as logic**: the app checks for "Drop", "Add" and "less help" to change the weight. Rewording will silently break progression. Return `{action:'up'|'down'|'hold', text}` and branch on `action`.

### Rewrites

| Now | Use |
|---|---|
| That was hard. Drop 5 lb. | Too heavy. Take off 5 lb. |
| Way too light. Add 5 lb. | Too easy. Add 5 lb. |
| Good. Keep the weight and add reps. | Nice. Same weight, try one more rep. |
| Tough set, but in range. Keep the weight. | Tough one. Stay here. |
| After set 1, tap how many more reps you could do. | How many more could you have done? |
| Pick a weight you could lift a few more times than asked. | Start light. You can go up. |
| Stop. Skip this one today. If the pain is sharp… | Stop this one. Sharp pain or swelling? See a doctor. |
| Rest day suggested | Take a rest day |
| All done / Workout ended | Done for today |
| Muscles worked: Quads. | Works: quads |
| Seconds, not reps. Body straight. | Straight line, head to heels. |
| Log activity | Add a walk, run or ride |

Apply the same voice to every string, including errors, onboarding and exercise tips. For timed holds, ask "How did that feel?" (Easy / Solid / Hard) instead of reps left.

Pain screen also needs: "Chest pain, fainting or unusual breathlessness? Stop and call emergency services."

---

## 3. Dashboard

Top to bottom:

1. **The win.** One headline, the best true item in this order: new best, weight or reps up, weekly goal hit, workouts this week. Example: "Leg press up 10 lb".
2. **This week.** "2 of 3 workouts" with the seven day dots.
3. **Getting stronger.** Up to 3 main lifts: name, latest set, change over 4 weeks, small trend line. "See all" opens the rest.
4. **Muscles this week.** Body map only. Remove the duplicate bar list, or show it on tap.
5. **History.** Last 3 workouts, one row each: "Mon 21 · Upper body · 8 lifts". Tap to expand. "See all" groups by month.

Move body weight, backup, restore, goal and equipment into **Settings**. "Add past" and activities sit under History.

Rules:
- Before two sessions of a lift, show "Do this again to see your trend".
- After a weak week or a break, don't show red or falling arrows as the headline. Use "Good to have you back".
- Never claim a win the data doesn't show.
- Calories: keep small, labeled "rough estimate", never the headline.

---

## 4. Training review (as a trainer and exercise physiologist)

**Verdict:** the exercise list is sensible. The weak points are how much a beginner gets, constant exercise changes, and progression that reacts to single sets.

| Priority | Issue | Change |
|---|---|---|
| High | Weight jumps mid-workout after one easy set. 2.5 lb on a 5 lb raise is +50%. | Suggest, don't auto-apply. Raise only when all sets hit the top of the range. If the jump is over 10%, require 2 extra reps first. |
| High | No rest-day spacing for beginners. | Suggest a day off between full-body sessions. |
| Medium | A new "regular" plan can be 8 exercises. | Show an honest time estimate and stay under 60 min. |
| Medium | Supersets are on by default. | Off for Starter. Opt-in for others. |
| Medium | Hip thrust and Glute bridge are labeled hamstrings. | Relabel as glutes and add a Glutes group. |
| Medium | Warm-up can ask for a band the user may not have. | Filter moves by equipment. |
| Medium | Weekly cardio goal is text only. | Track it from logged activity. |
| Low | Jumping jacks, High knees and Mountain climbers can never be picked. | Remove them or offer them as intervals. |
| Low | "Split squat" (bands) asks for dumbbell weight. | Fix the equipment check. |
| Low | `README.md` and roadmap describe an older app. | Update after these changes. |

Keep: ramp-up sets, compounds first, effort-based logging, swaps, comeback easing.

---

## Done when
- [x] A fresh install has empty history.
- [x] New lifter, each goal and equipment type: 4 lifts × 2 sets, nothing under 8 reps.
- [x] Workout A repeats the same exercises next time.
- [x] Swaps never offer a level 2 lift to a level 1 user.
- [x] Changing any copy doesn't change weight logic.
- [x] Every exercise counts toward the right muscle.
- [x] Each dashboard card is understood at a glance on an iPhone.
- [x] A backup from the current version restores correctly.

Checked in a simulated browser at iPhone size, not on a real iPhone.
