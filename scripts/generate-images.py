#!/usr/bin/env python3
"""
Generates the on-brand placeholder artwork in public/images/*.svg (plus an
Open Graph PNG). These stand in until real project photography is supplied —
replace any file, or repoint the slot in src/config/images.ts.

Run: python3 scripts/generate-images.py   (Open Graph PNG needs: pip install cairosvg)
"""
import math, random, pathlib

OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)
W, H = 1600, 1000
VOLT = "#F5C400"
WARM = "#FFD769"


def svg(body, w=W, h=H, bg=("#1d2024", "#0b0d0f")):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{bg[0]}"/><stop offset="1" stop-color="{bg[1]}"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="{WARM}" stop-opacity=".95"/><stop offset=".25" stop-color="{VOLT}" stop-opacity=".45"/><stop offset="1" stop-color="{VOLT}" stop-opacity="0"/></radialGradient>
<radialGradient id="soft"><stop offset="0" stop-color="#fff3c4" stop-opacity=".35"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
<linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{WARM}" stop-opacity=".38"/><stop offset="1" stop-color="{WARM}" stop-opacity="0"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3f45"/><stop offset="1" stop-color="#1c1f23"/></linearGradient>
<linearGradient id="panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9ebee"/><stop offset="1" stop-color="#c8ccd1"/></linearGradient>
<linearGradient id="vign" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
<filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
<filter id="blur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
<pattern id="grain" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff" opacity=".012"/><rect width="1" height="1" fill="#fff" opacity=".03"/></pattern>
</defs>
<rect width="{w}" height="{h}" fill="url(#bg)"/>
{body}
<rect width="{w}" height="{h}" fill="url(#grain)"/>
<rect width="{w}" height="{h}" fill="url(#vign)"/>
</svg>"""


def room(w=W, h=H, horizon=0.62, tone="#15181b"):
    """Perspective room: ceiling, back wall, floor."""
    y = h * horizon
    return (f'<polygon points="0,0 {w},0 {w*0.82},{h*0.18} {w*0.18},{h*0.18}" fill="#121417"/>'
            f'<rect x="{w*0.18}" y="{h*0.18}" width="{w*0.64}" height="{y-h*0.18}" fill="{tone}"/>'
            f'<polygon points="0,{h} {w},{h} {w*0.82},{y} {w*0.18},{y}" fill="#0f1113"/>'
            f'<line x1="{w*0.18}" y1="{y}" x2="{w*0.82}" y2="{y}" stroke="#2a2e33" stroke-width="2"/>')


def pendant(x, top, length, r=26, shade="dome"):
    y = top + length
    s = [f'<line x1="{x}" y1="{top}" x2="{x}" y2="{y}" stroke="#3c4146" stroke-width="2.5"/>']
    s.append(f'<polygon points="{x-r*0.6},{y+r*0.9} {x+r*0.6},{y+r*0.9} {x+r*4.2},{y+r*16} {x-r*4.2},{y+r*16}" fill="url(#cone)" opacity=".55"/>')
    s.append(f'<circle cx="{x}" cy="{y+r}" r="{r*4}" fill="url(#glow)"/>')
    if shade == "dome":
        s.append(f'<path d="M{x-r*1.6},{y+r} A{r*1.6},{r*1.3} 0 0 1 {x+r*1.6},{y+r} Z" fill="#202327"/>')
    else:
        s.append(f'<rect x="{x-r*0.5}" y="{y}" width="{r}" height="{r*1.5}" rx="{r*0.5}" fill="#202327"/>')
    s.append(f'<ellipse cx="{x}" cy="{y+r*1.05}" rx="{r*0.75}" ry="{r*0.32}" fill="#fff6d4"/>')
    return "".join(s)


def downlight(x, y, r=12, strength=1.0):
    return (f'<circle cx="{x}" cy="{y}" r="{r*7*strength}" fill="url(#soft)"/>'
            f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*0.4}" fill="#fff8de"/>')


def bench(y, x1, x2):
    return (f'<rect x="{x1}" y="{y}" width="{x2-x1}" height="26" fill="#2b2f34"/>'
            f'<rect x="{x1}" y="{y+26}" width="{x2-x1}" height="{H-y}" fill="#16191c"/>'
            f'<rect x="{x1}" y="{y}" width="{x2-x1}" height="3" fill="#ffe9a0" opacity=".35"/>')


def breaker_grid(x, y, cols, rows, cw=46, ch=120, accent_every=7, seed=1):
    rnd = random.Random(seed)
    s = []
    for r in range(rows):
        ry = y + r * (ch + 60)
        s.append(f'<rect x="{x-14}" y="{ry-16}" width="{cols*cw+28}" height="{ch+32}" rx="6" fill="#d9dce0"/>')
        s.append(f'<rect x="{x-14}" y="{ry+ch/2-3}" width="{cols*cw+28}" height="6" fill="#b6bbc1"/>')
        for c in range(cols):
            cx = x + c * cw
            wide = (c % accent_every == 0)
            fill = "#f8f8f6" if not wide else "#eef0f2"
            s.append(f'<rect x="{cx+3}" y="{ry}" width="{cw-6}" height="{ch}" rx="4" fill="{fill}" stroke="#aeb3b9"/>')
            on = rnd.random() > 0.12
            ty = ry + (ch * 0.28 if on else ch * 0.52)
            col = VOLT if wide else "#2a2e33"
            s.append(f'<rect x="{cx+cw/2-9}" y="{ty}" width="18" height="{ch*0.22}" rx="3" fill="{col}"/>')
            s.append(f'<rect x="{cx+8}" y="{ry+ch-22}" width="{cw-16}" height="10" rx="2" fill="#c3c7cc"/>')
    return "".join(s)


def cables(n, seed, x0=-50, x1=W + 50, ymid=H * 0.55, spread=420, colors=None, width=(10, 22)):
    rnd = random.Random(seed)
    colors = colors or ["#e8e8e6", "#c9cdd2", "#8b9096", "#2b2f34", "#40454b", VOLT, "#b2382f", "#2f5f9e"]
    s = []
    for i in range(n):
        y0 = ymid + rnd.uniform(-spread, spread)
        y3 = ymid + rnd.uniform(-spread * 0.4, spread * 0.4)
        c1 = (W * rnd.uniform(0.2, 0.4), y0 + rnd.uniform(-300, 300))
        c2 = (W * rnd.uniform(0.6, 0.8), y3 + rnd.uniform(-300, 300))
        col = rnd.choice(colors)
        wd = rnd.uniform(*width)
        d = f"M{x0},{y0:.0f} C{c1[0]:.0f},{c1[1]:.0f} {c2[0]:.0f},{c2[1]:.0f} {x1},{y3:.0f}"
        s.append(f'<path d="{d}" stroke="#000" stroke-opacity=".35" stroke-width="{wd+6:.0f}" fill="none" transform="translate(0,8)"/>')
        s.append(f'<path d="{d}" stroke="{col}" stroke-width="{wd:.0f}" fill="none" stroke-linecap="round"/>')
        s.append(f'<path d="{d}" stroke="#fff" stroke-opacity=".18" stroke-width="{wd*0.25:.0f}" fill="none" transform="translate(0,-{wd*0.22:.0f})"/>')
    return "".join(s)


def house(x, y, w, h, lit=True):
    s = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#1b1e22"/>',
         f'<rect x="{x-30}" y="{y-26}" width="{w+60}" height="26" fill="#0e1012"/>',
         f'<rect x="{x+w*0.55}" y="{y-h*0.55}" width="{w*0.5}" height="{h*0.55}" fill="#202429"/>',
         f'<rect x="{x+w*0.55-24}" y="{y-h*0.55-22}" width="{w*0.5+48}" height="22" fill="#0e1012"/>']
    wins = [(x + w * 0.06, y + h * 0.18, w * 0.38, h * 0.62), (x + w * 0.62, y - h * 0.45, w * 0.36, h * 0.34),
            (x + w * 0.62, y + h * 0.18, w * 0.16, h * 0.62)]
    for (wx, wy, ww, wh) in wins:
        s.append(f'<rect x="{wx}" y="{wy}" width="{ww}" height="{wh}" fill="{"#f3c86a" if lit else "#2b3036"}"/>')
        s.append(f'<rect x="{wx}" y="{wy}" width="{ww}" height="{wh}" fill="url(#cone)" opacity=".6"/>')
        s.append(f'<ellipse cx="{wx+ww/2}" cy="{wy+wh/2}" rx="{ww}" ry="{wh}" fill="url(#soft)"/>')
        for k in range(1, 3):
            s.append(f'<line x1="{wx+ww*k/3}" y1="{wy}" x2="{wx+ww*k/3}" y2="{wy+wh}" stroke="#1b1e22" stroke-width="5"/>')
    for i in range(14):
        s.append(f'<rect x="{x+w*0.55+i*(w*0.5/14)}" y="{y-h*0.55}" width="2" height="{h*0.1}" fill="#2b2f34"/>')
    return "".join(s)


def stars(seed, n=60, ymax=0.45):
    rnd = random.Random(seed)
    return "".join(f'<circle cx="{rnd.uniform(0,W):.0f}" cy="{rnd.uniform(0,H*ymax):.0f}" r="{rnd.uniform(.6,1.6):.1f}" fill="#fff" opacity="{rnd.uniform(.15,.5):.2f}"/>' for _ in range(n))


def linear_strips(n=6, y0=80, y1=520, color=WARM):
    s = []
    for i in range(n):
        t = i / (n - 1)
        y = y0 + (y1 - y0) * (t ** 1.6)
        half = 120 + 640 * (1 - t) ** 1.2
        th = 3 + 14 * (1 - t)
        s.append(f'<rect x="{W/2-half}" y="{y}" width="{half*2}" height="{th}" rx="{th/2}" fill="{color}" opacity="{.95-.4*t}"/>')
        s.append(f'<rect x="{W/2-half}" y="{y-th}" width="{half*2}" height="{th*3}" fill="{color}" opacity=".25" filter="url(#blur2)"/>')
    return "".join(s)


def gpo(x, y, s=1.0):
    w, h = 340 * s, 190 * s
    out = [f'<rect x="{x+8}" y="{y+14}" width="{w}" height="{h}" rx="{18*s}" fill="#000" opacity=".35" filter="url(#blur2)"/>',
           f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{18*s}" fill="url(#panel)"/>']
    for k in range(2):
        cx = x + w * (0.27 + 0.46 * k)
        cy = y + h * 0.58
        out.append(f'<rect x="{cx-12*s}" y="{y+h*0.14}" width="{24*s}" height="{24*s}" rx="{4*s}" fill="#ffffff" stroke="#b9bec4"/>')
        out.append(f'<rect x="{cx-10*s}" y="{y+h*0.16+(0 if k else 10*s)}" width="{20*s}" height="{10*s}" rx="2" fill="{VOLT if k==0 else "#c8ccd1"}"/>')
        out.append(f'<rect x="{cx-34*s}" y="{cy-10*s}" width="{10*s}" height="{24*s}" rx="2" fill="#30343a" transform="rotate(-30 {cx-29*s} {cy})"/>')
        out.append(f'<rect x="{cx+24*s}" y="{cy-10*s}" width="{10*s}" height="{24*s}" rx="2" fill="#30343a" transform="rotate(30 {cx+29*s} {cy})"/>')
        out.append(f'<rect x="{cx-5*s}" y="{cy+16*s}" width="{10*s}" height="{24*s}" rx="2" fill="#30343a"/>')
    return "".join(out)


SCENES = {}


def scene(name, w=W, h=H):
    def deco(fn):
        SCENES[name] = (fn, w, h)
        return fn
    return deco


@scene("hero", 2000, 1250)
def _hero():
    w, h = 2000, 1250
    s = [room(w, h, 0.66, "#16191c")]
    s.append(f'<rect x="{w*0.18}" y="{h*0.18}" width="{w*0.64}" height="{h*0.48}" fill="url(#soft)" opacity=".4"/>')
    for i, x in enumerate([1180, 1340, 1500, 1660]):
        s.append(pendant(x, 0, 330 + (i % 2) * 70, 30))
    s.append(f'<rect x="{w*0.24}" y="{h*0.26}" width="{w*0.28}" height="8" rx="4" fill="{WARM}"/>')
    s.append(f'<rect x="{w*0.24}" y="{h*0.26-12}" width="{w*0.28}" height="32" fill="{WARM}" opacity=".25" filter="url(#blur2)"/>')
    s.append(bench(h * 0.7, 900, 1900))
    for x in [300, 520, 740]:
        s.append(downlight(x, h * 0.08, 14, 1.2))
    s.append(f'<rect x="{w*0.22}" y="{h*0.36}" width="140" height="240" rx="6" fill="#1f2226" stroke="#30353b"/>')
    s.append(breaker_grid(w * 0.22 + 18, h * 0.36 + 26, 2, 1, cw=50, ch=90, accent_every=2, seed=4))
    return "".join(s)


@scene("lighting")
def _lighting():
    s = [room(tone="#17191c")]
    for i, x in enumerate([560, 720, 880, 1040]):
        s.append(pendant(x, 0, 300 + (i % 2) * 60, 28, "dome" if i % 2 == 0 else "cyl"))
    s.append(bench(700, 360, 1240))
    return "".join(s)


@scene("downlights")
def _downlights():
    s = [room(tone="#191c1f")]
    for r, (y, rr) in enumerate([(40, 18), (110, 13), (155, 9)]):
        n = 5 - r
        for k in range(n):
            x = W / 2 + (k - (n - 1) / 2) * (360 - r * 90)
            s.append(downlight(x, y, rr))
    s.append(f'<rect x="420" y="660" width="760" height="110" rx="20" fill="#24282d"/><rect x="440" y="610" width="720" height="70" rx="18" fill="#2c3136"/>')
    return "".join(s)


@scene("switchboard")
def _switchboard():
    s = [f'<rect x="260" y="80" width="1080" height="840" rx="14" fill="url(#metal)"/>',
         f'<rect x="300" y="120" width="1000" height="760" rx="8" fill="#16191c"/>',
         breaker_grid(340, 190, 20, 3, seed=7),
         f'<rect x="1220" y="40" width="20" height="60" fill="#2b2f34"/>',
         f'<circle cx="1180" cy="860" r="260" fill="url(#soft)" opacity=".5"/>']
    return "".join(s)


@scene("why-us")
def _why():
    s = [f'<rect x="140" y="60" width="1320" height="880" rx="14" fill="url(#metal)"/>',
         f'<rect x="180" y="100" width="1240" height="800" rx="8" fill="#14171a"/>',
         breaker_grid(230, 170, 24, 3, cw=44, ch=110, accent_every=6, seed=11)]
    for r in range(3):
        for c in range(0, 24, 3):
            s.append(f'<rect x="{230+c*44+6}" y="{170+r*170-40}" width="{44*3-12}" height="14" rx="3" fill="#2b2f34"/>')
    return "".join(s)


@scene("cables")
def _cables():
    return cables(26, 3)


@scene("repairs")
def _repairs():
    s = [f'<rect x="0" y="0" width="{W}" height="{H}" fill="#1a1d20"/>']
    for x in range(0, W, 400):
        s.append(f'<rect x="{x}" y="0" width="70" height="{H}" fill="#3a2f24"/><rect x="{x}" y="0" width="70" height="{H}" fill="#000" opacity=".25"/>')
    s.append(cables(9, 21, ymid=H * 0.5, spread=260, colors=["#e8e8e6", "#c9cdd2", "#2b2f34", VOLT, "#b2382f"]))
    s.append(f'<circle cx="1050" cy="420" r="320" fill="url(#soft)"/>')
    s.append(f'<rect x="980" y="380" width="180" height="110" rx="12" fill="#e9ebee"/><rect x="1000" y="400" width="140" height="70" rx="6" fill="#cfd3d8"/>')
    return "".join(s)


@scene("data")
def _data():
    s = [f'<rect x="120" y="140" width="1360" height="300" rx="10" fill="url(#metal)"/>']
    for r in range(2):
        for c in range(24):
            x, y = 180 + c * 52, 200 + r * 110
            s.append(f'<rect x="{x}" y="{y}" width="40" height="34" rx="4" fill="#0e1012"/><rect x="{x+6}" y="{y+6}" width="28" height="18" rx="2" fill="#1c1f23"/>')
            s.append(f'<circle cx="{x+10}" cy="{y+46}" r="3" fill="{VOLT if (c+r)%5 else "#5fd06a"}"/>')
    rnd = random.Random(5)
    cols = ["#2f5f9e", "#3d7bd1", "#e8e8e6", VOLT, "#8b9096"]
    for c in range(24):
        for r in range(2):
            if rnd.random() < 0.75:
                x, y = 200 + c * 52, 230 + r * 110
                col = rnd.choice(cols)
                d = f"M{x},{y} C{x},{y+260} {x+rnd.uniform(-200,200):.0f},{y+380} {x+rnd.uniform(-300,300):.0f},{H+40}"
                s.append(f'<path d="{d}" stroke="{col}" stroke-width="12" fill="none" stroke-linecap="round"/>')
    return "".join(s)


@scene("powerpoints", W, H)
def _gpo():
    s = [f'<rect width="{W}" height="{H}" fill="#2a2d31"/>', f'<circle cx="800" cy="420" r="560" fill="url(#soft)" opacity=".6"/>',
         gpo(560, 380, 1.4), f'<rect x="0" y="880" width="{W}" height="120" fill="#16191c"/>', f'<rect x="0" y="876" width="{W}" height="6" fill="#3a3f45"/>']
    return "".join(s)


@scene("smoke-alarms")
def _smoke():
    s = [f'<rect width="{W}" height="{H}" fill="#24272b"/>', f'<circle cx="800" cy="450" r="600" fill="url(#soft)" opacity=".45"/>',
         f'<ellipse cx="812" cy="480" rx="270" ry="270" fill="#000" opacity=".3" filter="url(#blur)"/>',
         f'<circle cx="800" cy="460" r="250" fill="url(#panel)"/>', f'<circle cx="800" cy="460" r="190" fill="none" stroke="#b9bec4" stroke-width="3"/>']
    for k in range(24):
        a = k / 24 * math.tau
        s.append(f'<rect x="{800+150*math.cos(a)-5}" y="{460+150*math.sin(a)-18}" width="10" height="36" rx="5" fill="#a9aeb4" transform="rotate({math.degrees(a)+90} {800+150*math.cos(a)} {460+150*math.sin(a)})"/>')
    s.append(f'<circle cx="800" cy="460" r="70" fill="#dfe2e6" stroke="#b9bec4"/><circle cx="880" cy="380" r="10" fill="#e4352b"/><circle cx="880" cy="380" r="30" fill="#e4352b" opacity=".25" filter="url(#blur2)"/>')
    return "".join(s)


@scene("ceiling-fans")
def _fan():
    s = [f'<rect width="{W}" height="{H}" fill="#202327"/>', f'<circle cx="800" cy="500" r="620" fill="url(#soft)" opacity=".4"/>']
    for k in range(4):
        a = k * 90 + 18
        s.append(f'<g transform="rotate({a} 800 500)"><path d="M800,470 C960,420 1260,430 1330,480 C1270,540 960,560 800,530 Z" fill="#3b3125"/><path d="M800,470 C960,420 1260,430 1330,480" stroke="#5a4a37" stroke-width="4" fill="none"/></g>')
    s.append(f'<circle cx="800" cy="500" r="96" fill="#2b2f34"/><circle cx="800" cy="500" r="60" fill="#fff4cf"/><circle cx="800" cy="500" r="200" fill="url(#glow)" opacity=".7"/>')
    return "".join(s)


@scene("ev-charger")
def _ev():
    s = [f'<rect width="{W}" height="{H}" fill="#1c1f22"/>', f'<rect x="0" y="760" width="{W}" height="240" fill="#121416"/>',
         f'<circle cx="420" cy="380" r="380" fill="url(#soft)" opacity=".7"/>',
         f'<rect x="330" y="220" width="180" height="300" rx="28" fill="#e9ebee"/><rect x="350" y="250" width="140" height="70" rx="12" fill="#16191c"/>',
         f'<rect x="372" y="276" width="96" height="10" rx="5" fill="{VOLT}"/><rect x="372" y="294" width="60" height="8" rx="4" fill="#5fd06a"/>',
         f'<circle cx="420" cy="420" r="38" fill="#cfd3d8" stroke="#aeb3b9" stroke-width="4"/>',
         f'<path d="M420,520 C420,700 700,780 900,700 S1100,560 1180,610" stroke="#111" stroke-width="26" fill="none" stroke-linecap="round"/>',
         f'<path d="M820,760 C860,610 1000,560 1200,560 L1480,560 C1560,560 1640,620 1660,760 Z" fill="#2a2e33"/>',
         f'<path d="M930,640 C960,600 1020,590 1120,590 L1300,590 L1330,650 Z" fill="#3a3f45"/>',
         f'<circle cx="1000" cy="770" r="72" fill="#0b0c0e"/><circle cx="1000" cy="770" r="32" fill="#3a3f45"/>',
         f'<rect x="1600" y="680" width="40" height="18" rx="6" fill="{VOLT}"/>']
    return "".join(s)


@scene("residential")
def _res():
    s = [stars(1), f'<circle cx="1300" cy="180" r="260" fill="url(#soft)" opacity=".35"/>',
         f'<rect x="0" y="800" width="{W}" height="200" fill="#0b0d0f"/>', house(360, 470, 760, 330),
         f'<rect x="0" y="790" width="{W}" height="14" fill="#1b1e22"/>']
    for x in [260, 1300, 1420]:
        s.append(f'<rect x="{x}" y="740" width="10" height="56" fill="#2b2f34"/><circle cx="{x+5}" cy="740" r="40" fill="url(#glow)"/>')
    return "".join(s)


@scene("cta")
def _cta():
    s = [stars(9, 90), f'<rect x="0" y="780" width="{W}" height="220" fill="#0b0d0f"/>', house(820, 460, 620, 320)]
    return "".join(s)


@scene("commercial")
def _commercial():
    s = [room(tone="#1a1d21", horizon=0.7), linear_strips(7, 30, 560)]
    for i in range(6):
        x = 300 + i * 200
        s.append(f'<rect x="{x}" y="560" width="120" height="100" rx="6" fill="#23272c"/><rect x="{x+10}" y="570" width="100" height="60" rx="4" fill="#2f3a46"/>')
    return "".join(s)


@scene("inspections")
def _insp():
    s = [f'<rect width="{W}" height="{H}" fill="#1a1d20"/>', f'<rect x="120" y="140" width="760" height="760" rx="12" fill="url(#metal)"/>',
         breaker_grid(170, 230, 15, 2, seed=13, cw=44, ch=130),
         f'<circle cx="1180" cy="520" r="420" fill="url(#soft)" opacity=".5"/>',
         f'<rect x="1000" y="250" width="320" height="560" rx="44" fill="{VOLT}"/><rect x="1032" y="290" width="256" height="170" rx="16" fill="#1a1d20"/>',
         f'<text x="1160" y="400" text-anchor="middle" font-family="monospace" font-size="80" fill="#9ae6a2">230.4</text>',
         f'<circle cx="1160" cy="600" r="96" fill="#2b2f34"/><circle cx="1160" cy="600" r="58" fill="#3a3f45"/><rect x="1155" y="520" width="10" height="70" fill="{VOLT}" transform="rotate(35 1160 600)"/>',
         f'<path d="M1080,810 C1060,900 900,880 760,720" stroke="#b2382f" stroke-width="14" fill="none"/><path d="M1240,810 C1260,920 700,960 640,760" stroke="#111" stroke-width="14" fill="none"/>']
    return "".join(s)


@scene("emergency")
def _emer():
    s = [f'<rect width="{W}" height="{H}" fill="#08090a"/>',
         f'<polygon points="1500,1000 1600,880 620,320 520,520" fill="#fff3c4" opacity=".08"/>',
         f'<ellipse cx="640" cy="440" rx="380" ry="320" fill="url(#soft)" opacity=".9"/>',
         f'<rect x="380" y="220" width="520" height="480" rx="10" fill="url(#metal)" opacity=".9"/>',
         breaker_grid(420, 290, 10, 2, seed=17, cw=44, ch=120),
         f'<rect x="1380" y="820" width="220" height="90" rx="40" fill="#2b2f34" transform="rotate(-30 1490 865)"/>']
    return "".join(s)


@scene("outdoor")
def _outdoor():
    s = [stars(4, 120, 0.5), f'<polygon points="0,1000 1600,1000 1600,620 0,640" fill="#0c0f0d"/>',
         f'<polygon points="640,1000 960,1000 860,620 760,620" fill="#24282b"/>']
    for i, (x, y) in enumerate([(560, 920), (1040, 920), (650, 780), (950, 780), (705, 690), (895, 690)]):
        sc = 1 - (1000 - y) / 600
        s.append(f'<circle cx="{x}" cy="{y}" r="{140*sc}" fill="url(#glow)" opacity=".7"/><rect x="{x-8*sc}" y="{y-60*sc}" width="{16*sc}" height="{70*sc}" fill="#2b2f34"/><rect x="{x-10*sc}" y="{y-64*sc}" width="{20*sc}" height="{10*sc}" fill="#fff4cf"/>')
    rnd = random.Random(8)
    for _ in range(26):
        x = rnd.choice([rnd.uniform(0, 520), rnd.uniform(1080, 1600)])
        r = rnd.uniform(40, 120)
        s.append(f'<circle cx="{x:.0f}" cy="{640-r*0.3:.0f}" r="{r:.0f}" fill="#0a0c0b"/>')
    return "".join(s)


@scene("renovation")
def _reno():
    s = [f'<rect width="{W}" height="{H}" fill="#1c1e21"/>']
    for x in range(80, W, 260):
        s.append(f'<rect x="{x}" y="0" width="60" height="{H}" fill="#6b5236"/><rect x="{x}" y="0" width="60" height="{H}" fill="#000" opacity=".35"/>')
    for y in [300, 640]:
        s.append(f'<rect x="0" y="{y}" width="{W}" height="50" fill="#6b5236"/><rect x="0" y="{y}" width="{W}" height="50" fill="#000" opacity=".45"/>')
    s.append(cables(7, 31, ymid=H * 0.48, spread=200, colors=["#e8e8e6", VOLT, "#c9cdd2", "#2b2f34"], width=(8, 14)))
    s.append(f'<circle cx="1100" cy="200" r="380" fill="url(#soft)"/>')
    s.append(f'<rect x="1040" y="420" width="120" height="180" rx="8" fill="#2f5f9e" opacity=".85"/><rect x="560" y="420" width="120" height="180" rx="8" fill="#2f5f9e" opacity=".85"/>')
    return "".join(s)


@scene("about")
def _about():
    s = [f'<rect width="{W}" height="{H}" fill="#1b1e21"/>', f'<rect x="0" y="700" width="{W}" height="300" fill="#2a2620"/>',
         f'<rect x="0" y="700" width="{W}" height="6" fill="#3a352d"/>', f'<circle cx="1100" cy="300" r="460" fill="url(#soft)" opacity=".6"/>',
         f'<rect x="880" y="120" width="560" height="520" rx="10" fill="url(#metal)"/>', breaker_grid(920, 190, 11, 2, seed=23, cw=44, ch=120)]
    # toolbag + tools on the bench
    s.append(f'<rect x="180" y="560" width="440" height="180" rx="22" fill="#1a1a1a"/><rect x="180" y="560" width="440" height="40" rx="18" fill="{VOLT}"/>')
    s.append(f'<path d="M260,560 C260,470 540,470 540,560" stroke="#111" stroke-width="22" fill="none"/>')
    s.append(f'<rect x="300" y="780" width="300" height="30" rx="15" fill="{VOLT}" transform="rotate(-8 450 795)"/><rect x="580" y="760" width="90" height="70" rx="10" fill="#2b2f34" transform="rotate(-8 450 795)"/>')
    s.append(f'<rect x="760" y="800" width="220" height="60" rx="14" fill="#b2382f"/><rect x="960" y="815" width="160" height="30" rx="8" fill="#888d93"/>')
    return "".join(s)


def main():
    for name, (fn, w, h) in SCENES.items():
        (OUT / f"{name}.svg").write_text(svg(fn(), w, h))
    # Open Graph image (1200x630)
    og = svg(f'<g transform="scale(0.6)">{_hero()}</g>'
             f'<rect width="1200" height="630" fill="#0D0F11" opacity=".45"/>'
             f'<path d="M84 210 l-34 54 h28 l-8 44 l46 -62 h-28 l10 -36z" fill="{VOLT}"/>'
             f'<text x="150" y="300" font-family="Archivo, Arial, sans-serif" font-weight="800" font-size="64" fill="#fff">Melbourne Electricians</text>'
             f'<text x="152" y="360" font-family="Inter, Arial, sans-serif" font-size="30" fill="#d0d3d7">Residential &amp; commercial · North &amp; East Melbourne</text>',
             1200, 630)
    (OUT / "og-image.svg").write_text(og)
    try:
        import cairosvg
        cairosvg.svg2png(bytestring=og.encode(), write_to=str(OUT / "og-image.png"), output_width=1200, output_height=630)
    except Exception as e:  # pragma: no cover
        print("og-image.png skipped:", e)
    print("wrote", len(SCENES), "scenes to", OUT)


if __name__ == "__main__":
    main()
