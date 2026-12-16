"""Generate one page per break from index.html. Run: python build.py"""
import pathlib
src=pathlib.Path(__file__).with_name("index.html").read_text()
pages={"morning":"Morning Break","lunch":"Lunch","afternoon":"Afternoon Break","home":"Home Time"}
for key,name in pages.items():
    out=(src.replace('data-focus=""',f'data-focus="{key}"',1)
            .replace("<title>Frontline Break Time</title>",f"<title>Frontline {name}</title>",1)
            .replace("<small>Break Room Departures</small>",f"<small>{name}</small>",1)
            .replace('<div class="hint" id="hint">','<div class="hint gone" id="hint" hidden>',1))
    d=pathlib.Path(__file__).with_name(key); d.mkdir(exist_ok=True); (d/"index.html").write_text(out)
    print("built",key)

# ---- Manager cards: thin pages that share cards/card.css + cards/card.js ----
CARDS={
 "announce":("Announcement","A full-screen announcement card for an office TV: a heading and a short message set from the link, in Frontline red and charcoal."),
 "shoutout":("Shout-out","A full-screen staff recognition card for an office TV: a teammate's name, a thank-you message and who it's from, set from the link."),
 "meeting":("Meeting in Progress","A full-screen meeting-in-progress sign for an office TV with a countdown to when the meeting ends and an all-clear when it's over."),
 "countdown":("Countdown","A full-screen event countdown for an office TV showing days, hours, minutes and seconds until a date set in the link."),
 "safety":("Safety Reminders","A full-screen rotating set of workplace safety reminders for an office or warehouse TV, with an optional custom reminder from the link."),
}
SHELL='''<!DOCTYPE html>
<html lang="en" data-card="{key}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Frontline {name}</title>
<meta name="claude:search" content="{desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Roboto:wght@400;500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../cards/card.css">
</head>
<body>
<header><div class="brand">Frontline<small>{name}</small></div><div class="clock" id="clock">--:--</div></header>
<main>
 <div class="card" id="card">
  <div class="tag"><i></i><span id="tag"></span></div>
  <div class="title" id="title"></div>
  <div class="big" id="big"></div>
  <div class="units" id="units" hidden><div><b id="ud">0</b><span>days</span></div><div><b id="uh">00</b><span>hours</span></div><div><b id="um">00</b><span>minutes</span></div><div><b id="us">00</b><span>seconds</span></div></div>
  <div class="bar" id="barw" hidden><i id="bar"></i></div>
  <div class="body" id="body"></div>
  <div class="meta" id="meta"></div>
  <div class="dots" id="dots"></div>
 </div>
</main>
<script src="../cards/card.js"></script>
</body>
</html>
'''
for key,(name,desc) in CARDS.items():
    d=pathlib.Path(__file__).with_name(key); d.mkdir(exist_ok=True)
    (d/"index.html").write_text(SHELL.format(key=key,name=name,desc=desc))
    print("built card",key)
