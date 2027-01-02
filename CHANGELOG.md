# IronLog changelog

## January 1, 2027
- Completed days show a green check mark
- Large numbers shrink to fit their boxes
- Back returns to the exercise you came from, including in supersets
- The warm-up has its own screen; warm-up sets show on each main lift

## December 31, 2026
- Shorter messages from the round 2 language audit
- Back button at the top of every setup screen
- The app scales with screen width and the phone’s text size
- Wording from the language audit: full-sentence advice, one name for each thing
- Fixed the clipped circle around today on Progress

## December 30, 2026
- Next set on the rest screen, "What changed" after a workout, last time on Today
- Lift charts on Progress, one lift at a time; chart removed from Today
- Clearer labels, units and tap targets; early finish can resume; +30 sec rest

## December 29, 2026
- Layout from the mobile audit: Today, Progress and Log tabs; a one-job workout screen with a ⋯ menu; warm-up as its own step; one Log screen

## December 28, 2026 (second update)
- Favorites, "Try new exercises" and 11 new exercises
- A build stage between Starter and the full plan
- Arm and calf work added to 2–3 day and weight-loss plans
- New-lifter weight-loss session is about 42 minutes

## December 28, 2026
- Starter plan for new lifters, safety question, "Short on time" and "How was that?"
- Pain is remembered; swaps can be kept; lighter weights are suggested, not applied
- Plainer wording, new dashboard layout, weight-loss guidance, beginner rep floor
- Removed the sample workout; workouts keep the same exercises

## Bug fixes
**Exercises and coaching**
- Swapped exercises kept the old rep range (a push-up asked for 4–6 reps). They now get a suitable one.
- Bodyweight and band moves said “Add 5 lb”. They’re now coached by reps.
- Assisted pull-up advice was backwards. Less help now counts as progress.
- You couldn’t swap after logging a set. You can, and earlier sets stay under the original exercise.

**Workflow**
- The A/B rotation only advanced if you tapped Finish. Logging half the sets now counts.
- “Change goal and equipment” never appeared on the dashboard.
- The rest timer crashed at the end of some workouts, mostly after a superset.

**Layout**
- Activity log labels and dropdowns were jammed together.
- Home screen buttons were cut off below the bottom bar.
- Text crowded the swap button and ran into the bottom bar.
- Cardio showed as “1 × 30–30” instead of minutes.

## Progression changes
- Flat 5 lb jumps became increases scaled by exercise, earned by hitting the rep target.
- Weight drops mid-workout only when you miss the bottom of the range.
- Your reps-left answer is saved and can hold back an increase.
- Changing weight partway through no longer blocks the next increase.
- The 10% cuts after a stall or a break are gone. After two weeks off, sets ramp back at the same weight.
- Strength and volume days keep separate working weights.

## Features added
- Activity logging, supersets, calorie estimates and rest-day advice.
- Onboarding, “Just log a workout” and a “Lose weight” goal.
- Workouts generated from an exercise database.
- Per-dumbbell entry and a bar-plus-plates calculator.
- Matched warm-up moves and ramp-up sets.
- Push, pull and leg days with volume and strength rounds.
- A numbered 7-day cycle with rest days and a recovery check.
- Weekly sets per muscle on the dashboard.
- A 60-minute cap, with some leftover work carried forward.
- 2 to 6 day plans, your own split and a male/female setting.

## Code cleanup
- One large file split into separate files, old fixed plans removed and offline caching updated.

## Still open
- Online history outside claude.ai.
- AI-generated workouts and liking workouts.
- One screen-drawing function and one tap handler.
- 2, 3 and 5 day plans miss some weekly set targets.
- Some sessions run short (about 30 minutes for a new lifter on a custom split, weight loss, bands).
- Needs checking on a real iPhone.

## Restyle
- New colours, Inter Tight font (stored offline), a home trend chart and a redesigned set-logging screen. Features and saved data are unchanged.

## Cleanup
- One screen-drawing function with feature layers, unused code, styles and workout templates removed. No visible changes.
