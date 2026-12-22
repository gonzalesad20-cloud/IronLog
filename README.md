# IronLog

A strength coach and workout tracker that installs on your iPhone as a web app.

## What it does
- Two sessions that alternate: **Upper A** and **Lower B**
- One exercise per screen, with warm-ups, form tips, muscles worked and a rest timer
- After each set, say how many more reps you could do; it suggests the next weight (up, same or down by 5 lb)
- Progress view for every exercise
- Add past or unlogged workouts with **Add past**
- Opens offline once it has loaded

## Install
1. Host these files on an HTTPS static host (for example, Netlify connected to this repo; no build command).
2. Open the link in Safari on your iPhone.
3. Tap **Share**, then **Add to Home Screen**.

## Your data
Workouts are stored only in the app on your phone. There is no account or sync, and they are not saved to this repo.
Clearing browser data or removing the app can erase them, so use **View progress > Save a backup** often.
To restore, use **Restore a backup** on the same screen.

The hosted link is reachable by anyone who has it, even if this repo is private. Other visitors see only their own data.

## Files
| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | Name and icon for the Home Screen |
| `sw.js` | Offline support |
| `icon.png` | App icon |

## Limits
- Workouts are two fixed plans with simple rules, not generated from your goal or history
- Weights are in pounds
- Form videos are YouTube searches, not vetted clips
- Not yet tested on a physical iPhone

## Training basis
Weekly volume and heavy-load targets draw on the American College of Sports Medicine's 2026 resistance training position stand. Warm-ups, rest times, form tips and the 5 lb rule are general coaching practice and have not been checked against studies.

This app is not medical advice. Stop if something hurts.
