# Frontline Break-Time Display

Office TV pages: live clock, break countdown, rotating office memes.

## Live links (use these in the signage daypart rules)

| Page | Link | Suggested rule window |
|---|---|---|
| Morning break | https://g2westwood.github.io/frontline-break-time/morning/ | 9:55 – 10:15 AM |
| Lunch | https://g2westwood.github.io/frontline-break-time/lunch/ | 11:55 AM – 12:30 PM |
| Afternoon break | https://g2westwood.github.io/frontline-break-time/afternoon/ | 2:25 – 2:45 PM |
| Home time (4:30 countdown + GO HOME) | https://g2westwood.github.io/frontline-break-time/home/ | 4:00 – 4:45 PM |
| Welcome (lobby greeting) | https://g2westwood.github.io/frontline-break-time/welcome/ | any (`/Welcome/` also works) |
| All-day (everything in one page) | https://g2westwood.github.io/frontline-break-time/ | any |

## Welcome page: show a visitor's name

Add `?guest=` to the link, e.g. `https://g2westwood.github.io/frontline-break-time/welcome/?guest=Acme%20Displays` (use `%20` for spaces). Cards and languages are edited in `welcome/index.html` (`CARDS`, `WORDS`).

## Editing

1. Change times or memes in `index.html` (`SCHEDULE`, `MORNING_MEMES`, `LUNCH_MEMES`, `AFTERNOON_MEMES`, `HOME_MEMES`, plus `MEMES` for the all-day page between breaks) and dad jokes in `JOKES` (one list per page).
2. Run `python build.py` to regenerate the four page folders.
3. Commit and push. GitHub Pages updates in about a minute.
