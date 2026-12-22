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
