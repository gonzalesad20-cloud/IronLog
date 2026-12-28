# IronLog

A strength coach and workout tracker you add to your iPhone Home Screen.

## What it does
- Builds workouts from your goal, equipment, experience and days per week, or your own split
- New lifters start with two short full-body workouts and build up
- Suggests weights, times your rest and remembers what hurt
- Swap any exercise, for today or for good
- Dashboard: your latest win, lift trends, muscles worked and history
- Log walks, runs, rides or past workouts
- Works offline once loaded

## Install
Host these files on an HTTPS static host. Open the link in Safari, tap **Share**, then **Add to Home Screen**.

## Your data
Saved on your phone (online sync only when run inside claude.ai). Back it up from **Dashboard > Settings**.

## Files
| File | What it does |
|---|---|
| `index.html`, `styles.css` | Page and styling |
| `data.js` | Exercises and workout builder |
| `app.js` | Workout screen and coaching |
| `history.js` | History, progress and swaps |
| `activity.js` | Activities, rest days and supersets |
| `extras.js` | Backup, past workouts, offline setup |
| `setup.js` | Onboarding and starter features |
| `design.js` | Screen layout and dashboard |
| `sw.js`, `manifest.webmanifest`, `icon.png`, `inter-tight.woff2` | Offline, install and font |

When you change app files, bump the cache name in `sw.js`.

Not medical advice. Stop if something hurts.
