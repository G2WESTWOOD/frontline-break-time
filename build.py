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
