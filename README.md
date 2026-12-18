# Spencer's Timetable

A phone app for Spencer's college timetable. It shows where you are now, every lesson, free and placement day from 9:00 to 16:00, and a **Friends** tab with Holly's, Mia's and Nicole's timetables side by side, what they're doing right now, and when you're free together.

## Files

| File | What it does |
|---|---|
| `index.html` | The app itself (all four timetables are near the top of the script) |
| `manifest.json` | Lets phones install it as an app (name, colours, icons) |
| `sw.js` | Saves the app on the phone so it opens with no signal |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | App icons for Android |
| `apple-touch-icon.png` | App icon for iPhone |

## Put it on GitHub

1. On GitHub, click **New repository**. Name it `spencers-timetable`, set it to **Public**, and click **Create repository**.
2. Click **uploading an existing file**. Drag in all the files from this folder (not the folder itself), then click **Commit changes**.
3. Go to **Settings > Pages**. Under **Branch**, pick `main` and `/ (root)`, then click **Save**.
4. Wait a minute or two, then refresh the page. The link appears at the top:
   `https://YOUR-USERNAME.github.io/spencers-timetable/`

## Install it on your phone

**iPhone (Safari):** open the link, tap the **Share** button, then **Add to Home Screen**, then **Add**.

**Android (Chrome):** open the link, tap the **⋮** menu, then **Install app** (or **Add to Home screen**).

Open it once with signal. After that it works offline too.

## How the four apps fit together

Holly's, Mia's, Nicole's and Spencer's apps use the same `index.html`. The only difference is the first line: `<html lang="en" data-me="spencer">` says whose app it is (`holly`, `mia`, `nicole` or `spencer`), and that picks the name and colours.

## Changing a timetable

Every app has all four timetables inside it (that's how the Friends tab works offline), so **a change has to go into all four apps**.

1. In `index.html`, find `const PEOPLE = [` near the top of the script, then the person's `lessons: [` list.
2. Each line is one lesson or placement:
   - `day` is 0 for Monday up to 4 for Friday.
   - Times are 24-hour, like `"09:00"` or `"13:30"`.
   - A placement line has `type: "placement"`.
   - A lesson that isn't the person's main subject gets `subject: "Tutorial"` (or whatever it's called) and shows in a different colour.
   - `room` and `teacher` are optional. A lesson with no room shows "Room TBC".
3. Make the same change in the other three apps' `index.html`, and upload each one to its own repository.
4. Each app updates the next time it's opened with signal (it may take two opens).

If a line is typed wrong, the app leaves it out and shows a message saying what to fix, instead of breaking.

## Test mode

Add `?test` to the end of the link (`.../spencers-timetable/?test`) to show a panel where you can pretend it's any day and time.
