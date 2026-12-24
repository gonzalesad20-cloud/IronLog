# IronLog Roadmap

**Goal:** a portable personal trainer on iPhone that generates evidence-based workouts, coaches each step and shows whether you're improving.

Audit of `index-2026-12-21_2223.html`, from reading the code (not yet run on a phone).

## P0: Fix bugs
- [x] Swaps keep the original rep range, so a push-up replacing bench asks for 4–6 reps. Give each alternative its own range.
- [x] Coach says "Add 5 lb" for bodyweight and band moves. On assisted pull-ups, adding weight makes it easier, so the advice is backwards.
- [x] You can't swap after logging a set, for when a machine gets taken mid-exercise.
- [x] A workout only counts toward the A/B rotation if you tap through to Finish.

## P1: Core gaps
- [x] Onboarding with goal and setup cards.
- [x] Workouts tailored from your goal, equipment and history (rule-based; AI generation is in P3).
- [x] "Just log a workout" for today.
- [ ] Online history outside claude.ai. The sync code only works there; elsewhere data stays on the phone.

## P2: Next features
- [x] Log running, walking, cycling and climbing.
- [x] Rest-day guidance.
- [x] Supersets.
- [x] Calorie estimates.

## Headings
- [x] Replace names like “Upper B” with “Upper Body Strength” or “Upper Body Hypertrophy”.
- [x] Replace “1. Main lifts / 2. Then” with “Main lifts”, “Secondary compounds” and “Accessories”.

## Exercise order and supersets
- [x] Compounds first, as straight sets.
- [x] Superset only accessories and smaller lifts, preferably opposing muscles (e.g. cable fly + reverse pec deck, overhead extension + hammer curl).
- [x] Avoid back-to-back sets that load the same main muscle.

## Warm-up
- [x] Replace the 5-minute walk/bike with dynamic moves (no long static holds).
- [x] Keep warm-ups in a separate list, each tagged with muscle areas.
- [x] Tag each exercise with areas, and show the moves that match today’s exercises, including after swaps.
- [x] Add 2–3 lighter ramp-up sets before the first press and pull (on lower days, the first main lifts).

Starter list:

| Move | Amount | Areas |
|---|---|---|
| Arm circles | 10 each way | shoulders |
| Band pull-aparts | 15 | back, shoulders |
| Scapular push-ups | 10 | chest, back |
| Leg swings | 10 each leg | quads, hamstrings, glutes |
| Bodyweight squats | 10 | quads, glutes |
| Glute bridges | 12 | glutes, hamstrings |

## Working rule
Check program decisions against current research. If it disagrees, follow the research.

## P3: Longer term
- [ ] AI-generated workouts from your last session.
- [ ] Like workouts so favorites come up more often.
- [ ] More variety.

## Built
- [x] Exercise swaps
- [x] Rest timer
- [x] Warm-ups
- [x] Completion screen
- [x] Home screen
- [x] Visual dashboard
- [x] Add past workout
- [x] Backup and restore

## Still to check
`sw.js` and `manifest.webmanifest` weren't uploaded, so offline use and install are unverified.
