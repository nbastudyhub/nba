#!/usr/bin/env python3
"""Draws the Learn-tab diagrams as SVG files in docs/diagrams/.

Run:  python3 scripts/make-diagrams.py
Each diagram uses the site's colours: Egyptian blue and Stone blue; red only marks attackers and problems. A lesson section shows one with:  "diagram": {"src": "diagrams/<name>.svg", "alt": "...", "caption": "..."}
"""
from pathlib import Path
from html import escape

OUT = Path(__file__).resolve().parent.parent / "docs" / "diagrams"

STYLE = """
.bg{fill:#0a2b4b}
.t{font:600 15px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;fill:#f2f6fa}
.tb{font:700 17px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;fill:#f2f6fa}
.s{font:500 13px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;fill:#a3bbd0}
.m{font:600 13px ui-monospace,Menlo,Consolas,monospace;fill:#f2f6fa}
.h{font:700 12px ui-monospace,Menlo,Consolas,monospace;fill:#629cc3;letter-spacing:.08em}
.w{fill:#ffffff}
.box{fill:#0f3557;stroke:#2c5a80;stroke-width:1.5}
.acc{fill:#123c60;stroke:#629cc3;stroke-width:1.5}
.bad{fill:#3d1a2c;stroke:#ff5a5c;stroke-width:1.5}
.good{fill:#0f3b3a;stroke:#4cc38a;stroke-width:1.5}
.amb{fill:#33301f;stroke:#f2b544;stroke-width:1.5}
.dim{fill:#0c3052;stroke:#24496b;stroke-width:1.5}
.solid-acc{fill:#629cc3}.solid-bad{fill:#3f7aa3}.solid-good{fill:#2f9a5f}.solid-amb{fill:#c98f22}.solid-ink{fill:#f2f6fa}
.ln{stroke:#a3bbd0;stroke-width:2;fill:none}
.ln-acc{stroke:#629cc3;stroke-width:2.2;fill:none}
.ln-bad{stroke:#ff5a5c;stroke-width:2.2;fill:none}
.ln-good{stroke:#4cc38a;stroke-width:2.2;fill:none}
.dash{stroke-dasharray:6 5}
.tx-acc{fill:#629cc3}.tx-bad{fill:#ff5a5c}.tx-good{fill:#4cc38a}.tx-amb{fill:#f2b544}
.ic{fill:none;stroke:#f2f6fa;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ic-bad{fill:none;stroke:#ff5a5c;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ic-acc{fill:none;stroke:#629cc3;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.mk-ln{fill:#a3bbd0}.mk-acc{fill:#629cc3}.mk-bad{fill:#ff5a5c}.mk-good{fill:#4cc38a}
"""

MARKERS = "".join(
    f'<marker id="a-{k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
    f'<path d="M0 0 10 5 0 10z" class="mk-{k}"/></marker>'
    for k in ("ln", "acc", "bad", "good")
)


def svg(name, w, h, title, desc, body):
    out = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-labelledby="t d">'
           f'<title id="t">{escape(title)}</title><desc id="d">{escape(desc)}</desc>'
           f'<style>{STYLE}</style><defs>{MARKERS}</defs>'
           f'<rect class="bg" width="{w}" height="{h}" rx="16"/>{body}</svg>\n')
    (OUT / f"{name}.svg").write_text(out, encoding="utf-8")


def T(x, y, s, cls="t", anchor="middle"):
    return f'<text x="{x}" y="{y}" class="{cls}" text-anchor="{anchor}">{escape(s)}</text>'


def R(x, y, w, h, cls="box", rx=10):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" class="{cls}"/>'


def node(x, y, w, h, title, sub=None, cls="box", tcls="t"):
    cy = y + h / 2 + (5 if not sub else -3)
    out = R(x, y, w, h, cls) + T(x + w / 2, cy, title, tcls)
    if sub:
        out += T(x + w / 2, cy + 19, sub, "s")
    return out


def A(x1, y1, x2, y2, kind="ln", dash=False, both=False):
    start = f' marker-start="url(#a-{kind})"' if both else ""
    return (f'<path d="M{x1} {y1} L{x2} {y2}" class="ln{"" if kind == "ln" else "-" + kind}{" dash" if dash else ""}"'
            f' marker-end="url(#a-{kind})"{start}/>')


def P(d, cls="ln"):
    return f'<path d="{d}" class="{cls}"/>'


# Simple icons (drawn around a centre point)
def person(cx, cy, cls="ic"):
    return f'<circle cx="{cx}" cy="{cy - 10}" r="7" class="{cls}"/><path d="M{cx - 12} {cy + 14} q0 -14 12 -14 q12 0 12 14" class="{cls}"/>'


def computer(cx, cy, cls="ic"):
    return (f'<rect x="{cx - 15}" y="{cy - 13}" width="30" height="20" rx="3" class="{cls}"/>'
            f'<path d="M{cx - 7} {cy + 13} h14 M{cx} {cy + 7} v6" class="{cls}"/>')


def server(cx, cy, cls="ic"):
    s = ""
    for i in range(3):
        s += f'<rect x="{cx - 15}" y="{cy - 17 + i * 12}" width="30" height="10" rx="2" class="{cls}"/><circle cx="{cx - 9}" cy="{cy - 12 + i * 12}" r="1.4" class="{cls}"/>'
    return s


def cloud(cx, cy, cls="ic", s=1.0):
    return (f'<path transform="translate({cx} {cy}) scale({s})" d="M-26 12 h52 a13 13 0 0 0 0 -26 a19 19 0 0 0 -36 -6 a13 13 0 0 0 -16 32 z" class="{cls}"/>')


def padlock(cx, cy, cls="ic"):
    return (f'<rect x="{cx - 9}" y="{cy - 3}" width="18" height="14" rx="3" class="{cls}"/>'
            f'<path d="M{cx - 5} {cy - 3} v-5 a5 5 0 0 1 10 0 v5" class="{cls}"/>')


def tick(cx, cy, cls="ln-good"):
    return f'<circle cx="{cx}" cy="{cy}" r="11" class="good"/><path d="M{cx - 5} {cy} l3.5 4 l6.5 -8" class="{cls}"/>'


def cross(cx, cy, cls="ln-bad"):
    return f'<circle cx="{cx}" cy="{cy}" r="11" class="bad"/><path d="M{cx - 4.5} {cy - 4.5} l9 9 M{cx + 4.5} {cy - 4.5} l-9 9" class="{cls}"/>'


def chain(name, title, desc, steps, w=760, h=170, loop=None):
    """Steps as arrow-shaped chevrons: [(heading, line1, line2, cls)]"""
    n = len(steps)
    gap = 10
    cw = (w - 40 - gap * (n - 1)) / n
    body = ""
    for i, (head, l1, l2, cls) in enumerate(steps):
        x = 20 + i * (cw + gap)
        tip = 16
        pts = (f"{x},{40} {x + cw - tip},{40} {x + cw},{40 + 45} {x + cw - tip},{130} {x},{130}"
               + ("" if i == 0 else f" {x + tip},{85}"))
        body += f'<polygon points="{pts}" class="{cls}" stroke-linejoin="round"/>'
        cx = x + cw / 2 + (tip / 2 if i else 0) - tip / 2
        body += T(cx, 70, head, "tb") + T(cx, 94, l1, "s") + T(cx, 112, l2, "s")
    if loop:
        body += P(f"M{w - 40} 136 q0 20 -20 20 H60 q-20 0 -20 -20", "ln dash") + f'<path d="M34 142 l6 -8 l6 8" class="ln"/>'
        body += T(w / 2, 151, loop, "s")
    body = T(20, 26, title.upper(), "h", "start") + body
    svg(name, w, h + (14 if loop else 0), title, desc, body)


def build():
    OUT.mkdir(parents=True, exist_ok=True)

    # ---------- Lesson 3: DoS vs DDoS ----------
    b = T(24, 34, "DOS: ONE SOURCE", "h", "start")
    b += person(70, 92) + T(70, 128, "Attacker", "s")
    b += A(100, 90, 170, 90) + computer(205, 88) + T(205, 128, "One computer", "s")
    b += A(240, 90, 470, 90, "bad") + T(355, 78, "flood of requests", "s")
    b += R(490, 58, 92, 64, "bad") + server(536, 92, "ic-bad") + T(536, 140, "Web server", "s")
    b += R(612, 66, 128, 48, "good") + T(676, 87, "Easy to block:", "s") + T(676, 104, "one source", "s")
    b += P("M20 162 H740", "ln dash")
    b += T(24, 192, "DDOS: MANY SOURCES (A BOTNET)", "h", "start")
    b += person(70, 268) + T(70, 304, "Attacker", "s")
    b += A(100, 266, 160, 266) + R(162, 236, 96, 60, "acc") + server(210, 264, "ic-acc") + T(210, 316, "C&C server", "s")
    bots_y = [212, 240, 268, 296, 324]
    for y in bots_y:
        b += A(260, 266, 316, y - 2, "acc") + computer(340, y)
        b += A(366, y, 486, 266, "bad")
    b += T(340, 352, "Infected 'zombie' computers", "s")
    b += R(490, 234, 92, 64, "bad") + server(536, 268, "ic-bad") + T(536, 316, "Web server", "s")
    b += R(612, 232, 128, 70, "bad") + T(676, 257, "Hard to block:", "s") + T(676, 274, "traffic from", "s") + T(676, 291, "everywhere", "s")
    svg("dos-vs-ddos", 760, 370, "DoS vs DDoS",
        "Top: a DoS attack, where one attacker uses one computer to flood a web server with requests. It is easy to block because there is one source. "
        "Bottom: a DDoS attack, where the attacker controls a command-and-control server that directs many infected zombie computers (a botnet) "
        "to flood the web server at once. It is hard to block because traffic comes from everywhere.", b)

    # ---------- Lesson 5: DNS lookup vs spoofing ----------
    b = T(24, 34, "NORMAL DNS LOOKUP", "h", "start")
    b += person(64, 104) + T(64, 140, "You", "s")
    b += A(92, 92, 224, 92, "acc") + T(158, 80, "1. IP of bank.com?", "s")
    b += R(228, 64, 120, 60, "acc") + server(288, 94, "ic-acc") + T(288, 140, "DNS server", "s")
    b += A(226, 108, 94, 108, "good") + T(158, 126, "2. Real IP", "s")
    b += A(64, 148, 64, 200, "good").replace("M64 148", "M64 150")
    b += R(20, 202, 90, 46, "good") + T(65, 224, "Real", "t") + T(65, 240, "bank site", "s")
    b += T(160, 186, "3. You reach the", "s") + T(160, 202, "real website", "s")
    b += P("M380 20 V280", "ln dash")
    b += T(404, 34, "DNS SPOOFING", "h", "start")
    b += person(728, 102, "ic-bad") + T(728, 138, "Hacker", "s")
    b += A(704, 96, 644, 96, "bad") + T(684, 72, "1. Fake entry", "s")
    b += R(520, 64, 120, 60, "bad") + server(580, 94, "ic-bad") + T(580, 140, "DNS server", "s")
    b += person(436, 104) + T(436, 140, "You", "s")
    b += A(462, 92, 516, 92, "acc") + T(489, 56, "2. bank.com?", "s")
    b += A(580, 150, 580, 196, "bad") + T(636, 176, "3. Fake IP", "s")
    b += R(520, 200, 120, 50, "bad") + T(580, 222, "Fake look-alike", "t") + T(580, 240, "steals logins", "s")
    b += R(656, 200, 88, 50, "dim") + T(700, 222, "Real site", "s") + T(700, 240, "not reached", "s")
    b += T(580, 272, "Red flag: no padlock / 'Not secure' warning", "s")
    svg("dns-spoofing", 760, 290, "Normal DNS lookup vs DNS spoofing",
        "Left: a normal DNS lookup. You ask the DNS server for the IP address of bank.com, it replies with the real IP, and you reach the real bank site. "
        "Right: DNS spoofing. A hacker inserts a fake entry into the DNS server, so when you ask for bank.com it replies with a fake IP and you land on "
        "a fake look-alike site that steals your login details; the real site is never reached. A red flag is the missing padlock or a 'Not secure' warning.", b)

    # ---------- Lesson 15: port states ----------
    b = T(24, 32, "WHAT A PORT SCANNER SEES", "h", "start")
    rows = [
        ("OPEN", "Port accepts the connection", "A service is listening", "good", "good"),
        ("CLOSED", "Port replies: 'nothing here'", "No service right now (keep scanning)", "amb", "amb"),
        ("FILTERED", "No reply at all", "A firewall silently blocks it", "acc", "acc"),
    ]
    for i, (state, l1, l2, cls, kind) in enumerate(rows):
        y = 52 + i * 86
        b += R(20, y, 120, 66, "box") + computer(54, y + 33) + T(100, y + 38, "Scanner", "s")
        b += A(146, y + 22, 300, y + 22, "ln") + T(222, y + 14, "request", "s")
        if state == "FILTERED":
            b += f'<rect x="306" y="{y - 2}" width="16" height="70" rx="3" class="solid-acc"/>' + T(240, y + 56, "no reply", "s")
            b += R(340, y, 120, 66, "dim") + T(400, y + 39, "Port", "t")
        else:
            b += R(340, y, 120, 66, cls) + T(400, y + 39, "Port", "t")
            b += A(338, y + 46, 148, y + 46, "good" if state == "OPEN" else "ln", dash=state == "CLOSED")
            b += T(240, y + 62, "accepted" if state == "OPEN" else "refused", "s")
        b += R(480, y, 260, 66, cls) + T(498, y + 24, state, "tb", "start") + T(498, y + 43, l1, "s", "start") + T(498, y + 59, l2, "s", "start")
    svg("port-states", 760, 318, "Port states: open, closed, filtered",
        "Three rows showing what a port scanner sees. Open: the scanner sends a request and the port accepts the connection because a service is listening. "
        "Closed: the port replies to refuse the connection because nothing is listening right now, so keep scanning as it could open later. "
        "Filtered: a firewall silently blocks the request so there is no reply at all.", b)

    # ---------- Lesson 9: cause risk impact response ----------
    chain("vuln-chain", "The four-step exam chain",
          "Four linked steps for answering vulnerability questions, using a school's unpatched till as the example. Cause: the till runs unpatched software. "
          "Risk: an attacker exploits the known weakness. Impact: payment data stolen or tills shut down. Response: a patch management policy.",
          [("Cause", "The till runs old,", "unpatched software", "acc"),
           ("Risk", "An attacker exploits", "the known weakness", "amb"),
           ("Impact", "Payment data stolen", "or tills shut down", "bad"),
           ("Response", "Patch management", "policy: update it", "good")])

    # ---------- Lesson 9: firewall and ports ----------
    b = T(24, 32, "A FIREWALL IS A GATE BETWEEN THE INTERNET AND YOUR NETWORK", "h", "start")
    b += cloud(90, 140, "ic", 1.4) + T(90, 196, "Internet", "t")
    ports = [("443 HTTPS", True), ("80 HTTP", True), ("3389 Remote Desktop", False), ("21 FTP (not needed)", False)]
    b += R(250, 52, 190, 196, "acc") + T(345, 76, "Firewall", "tb")
    for i, (p, ok) in enumerate(ports):
        y = 96 + i * 36
        b += R(266, y, 158, 28, "good" if ok else "bad", 8) + T(345, y + 19, p, "s")
        if ok:
            b += A(150, 142, 262, y + 14, "good")
            b += A(428, y + 14, 560, 150, "good")
        else:
            b += A(150, 146, 262, y + 14, "bad", dash=True)
            b += cross(444, y + 14)
    b += R(564, 96, 176, 110, "good") + computer(612, 136) + server(690, 140) + T(652, 186, "Trusted network", "t")
    b += T(560, 236, "Close or block ports", "s") + T(560, 254, "that aren't needed", "s")
    svg("firewall-ports", 760, 270, "How a firewall uses ports",
        "Traffic from the internet reaches the firewall, which acts as a gate. Ports that are needed, such as 443 for HTTPS and 80 for HTTP, are allowed "
        "through to the trusted network. Ports that are not needed, such as 3389 Remote Desktop and 21 FTP, are blocked. Close or block ports that aren't needed.", b)

    # ---------- Lesson 15: detection & management ----------
    chain("vuln-management", "Detection and management software",
          "Four repeating steps used by vulnerability detection and management software. Scan devices against a database of known vulnerabilities. "
          "Score each one, for example with a CVSS score from 0 to 10. Prioritise the most dangerous first. Track each fix until it is done, then scan again.",
          [("1 Scan", "Check devices against", "known vulnerabilities", "acc"),
           ("2 Score", "Rate each one, e.g.", "CVSS 0 to 10", "amb"),
           ("3 Prioritise", "Most dangerous and", "easiest to exploit first", "bad"),
           ("4 Track", "Follow each fix", "until it's done", "good")], loop="Repeat regularly: new vulnerabilities appear all the time")

    # ---------- Lesson 8: NIST CSF ----------
    chain("nist-csf", "NIST Cybersecurity Framework: five core functions",
          "The five core functions of the NIST Cybersecurity Framework in order. Identify: know what to protect and the risks. Protect: put safeguards in place. "
          "Detect: spot attacks quickly. Respond: act to contain an incident. Recover: restore systems and learn from it, then the cycle repeats.",
          [("Identify", "What to protect", "and the risks", "acc"),
           ("Protect", "Safeguards, e.g.", "access, training", "good"),
           ("Detect", "Spot attacks", "quickly", "amb"),
           ("Respond", "Contain it,", "limit damage", "bad"),
           ("Recover", "Restore, then", "learn from it", "acc")], w=780, loop="Learn from each incident and start again")

    # ---------- Lesson 11: mobile lifecycle ----------
    b = T(24, 32, "LIFECYCLE OF A MOBILE DEVICE", "h", "start")
    stages = [("Release", "Device launched", "acc"), ("Active updates", "Regular OS and", "good"), ("End-of-support", "Updates stop;", "amb"), ("Rising risk", "Known flaws", "bad")]
    sub2 = ["and on sale", "security updates", "phone still works", "never fixed"]
    for i, (h, s1, cls) in enumerate(stages):
        x = 20 + i * 185
        b += R(x, 50, 170, 74, cls) + T(x + 85, 78, h, "tb") + T(x + 85, 98, s1, "s") + T(x + 85, 114, sub2[i], "s")
        if i < 3:
            b += A(x + 172, 87, x + 183, 87)
    b += T(24, 156, "SECURITY RISK", "h", "start")
    b += f'<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#1d7a45"/><stop offset=".5" stop-color="#1d7a45"/><stop offset=".7" stop-color="#a8650a"/><stop offset="1" stop-color="#b3302b"/></linearGradient></defs>'
    b += '<path d="M20 198 L20 184 L380 184 C470 184 520 168 560 160 S700 136 740 128 L740 198 Z" fill="url(#g)" opacity=".9"/>'
    b += T(200, 196, "Low while patched", "s w") + T(650, 190, "High: unpatched", "s w")
    svg("mobile-lifecycle", 760, 214, "Lifecycle of a mobile device",
        "Four stages in order: Release, when the device is launched; Active updates, when the manufacturer sends regular OS and security updates; "
        "End-of-support, when updates stop but the phone still works; and Rising risk, when known flaws are never fixed. "
        "A bar underneath shows security risk staying low while patched, then rising sharply after end-of-support.", b)

    # ---------- Lesson 12: review timescales ----------
    b = T(24, 32, "SECURITY REVIEWS: SUGGESTED TIMESCALES", "h", "start")
    b += P("M40 96 H720", "ln-acc")
    items = [("Daily", "Doors, alarms and", "restricted areas"), ("Monthly", "Access logs,", "passes and CCTV"), ("Every 6 months", "Staff access: remove", "what isn't needed"), ("Annually", "Full physical", "security audit")]
    for i, (h, a, c) in enumerate(items):
        x = 100 + i * 170
        b += f'<circle cx="{x}" cy="96" r="10" class="solid-acc"/>' + T(x, 70, h, "tb") + T(x, 128, a, "s") + T(x, 146, c, "s")
    b += R(196, 164, 368, 40, "bad") + T(380, 189, "After an incident: review immediately and improve", "s")
    svg("review-timescales", 760, 216, "Security review timescales",
        "A timeline of physical security reviews. Daily: check doors, alarms and restricted areas. Monthly: review access logs, security passes and CCTV. "
        "Every 6 months: check staff access and remove what isn't needed. Annually: a full physical security audit. After an incident: review immediately and improve.", b)

    # ---------- Lesson 6: mantrap ----------
    b = T(24, 32, "HOW A MANTRAP (AIRLOCK) STOPS TAILGATING", "h", "start")
    b += R(20, 56, 190, 150, "dim") + T(115, 80, "Outside", "t")
    b += person(80, 140) + person(150, 140, "ic-bad") + T(150, 186, "Tailgater", "s") + T(80, 186, "Staff", "s")
    b += f'<rect x="214" y="56" width="12" height="150" rx="3" class="solid-acc"/>' + R(232, 70, 24, 30, "acc", 4) + T(244, 118, "pass", "s")
    b += R(262, 56, 236, 150, "acc") + T(380, 80, "Mantrap chamber", "t") + person(380, 140) + T(380, 186, "Only one person fits", "s")
    b += cross(150, 104)
    b += f'<rect x="502" y="56" width="12" height="150" rx="3" class="solid-acc"/>' + R(520, 70, 24, 30, "acc", 4) + T(532, 118, "scan", "s")
    b += R(550, 56, 190, 150, "good") + T(645, 80, "Secure area", "t") + server(625, 140) + server(665, 140)
    b += A(100, 220, 360, 220, "acc") + A(400, 220, 660, 220, "acc")
    b += T(230, 240, "Door 1: authenticate", "s") + T(530, 240, "Door 2 opens only when door 1 is shut", "s")
    svg("mantrap", 760, 252, "How a mantrap stops tailgating",
        "Plan view of a mantrap. From outside, a member of staff authenticates with a pass at door 1 and enters the mantrap chamber, which fits only one person, "
        "so a tailgater behind them is blocked. Door 2 checks them again and only opens when door 1 is shut, letting them into the secure area.", b)

    # ---------- Lesson 7: four losses ----------
    b = T(24, 32, "ONE ATTACK, FOUR TYPES OF LOSS: BRITISH AIRWAYS (2018)", "h", "start")
    quads = [("Operational", "Booking and payment", "systems disrupted", "acc", 20, 50),
             ("Financial", "£20m ICO fine plus", "customer compensation", "amb", 470, 50),
             ("Reputational", "Media coverage damaged", "public trust", "bad", 20, 180),
             ("Intellectual property", "Internal security info", "exposed", "good", 470, 180)]
    for h, a, c, cls, x, y in quads:
        b += R(x, y, 270, 100, cls) + T(x + 135, y + 36, h, "tb") + T(x + 135, y + 60, a, "s") + T(x + 135, y + 78, c, "s")
    b += f'<circle cx="380" cy="165" r="62" class="bad"/>' + T(380, 158, "Data breach:", "t") + T(380, 178, "~400,000", "tb") + T(380, 196, "customers", "s")
    for x1, y1, x2, y2 in [(330, 130, 292, 110), (430, 130, 468, 110), (330, 200, 292, 222), (430, 200, 468, 222)]:
        b += A(x1, y1, x2, y2, "bad")
    svg("four-losses", 760, 296, "One attack, four types of loss",
        "The 2018 British Airways data breach affecting around 400,000 customers in the centre, with arrows to four types of loss. Operational: booking and payment "
        "systems disrupted. Financial: a £20 million ICO fine plus customer compensation. Reputational: media coverage damaged public trust. "
        "Intellectual property: internal security information exposed.", b)

    # ---------- Lesson 2: virus vs worm ----------
    b = T(24, 32, "VIRUS: SPREADS BY INFECTING FILES", "h", "start")
    for i in range(3):
        x = 50 + i * 120
        b += R(x, 60, 70, 86, "bad") + P(f"M{x + 50} 60 v16 h20", "ln") + T(x + 35, 112, "file", "s")
        if i < 2:
            b += A(x + 74, 103, x + 116, 103, "bad")
    b += person(110, 196) + T(160, 196, "needs someone to", "s", "start") + T(160, 214, "open or run a file", "s", "start")
    b += P("M400 20 V240", "ln dash")
    b += T(424, 32, "WORM: SPREADS BY ITSELF", "h", "start")
    pcs = [(470, 80), (600, 80), (720, 80), (530, 170), (660, 170)]
    for (x, y) in pcs:
        b += R(x - 30, y - 26, 60, 50, "bad") + computer(x, y - 2, "ic-bad")
    for (a, c) in [(0, 1), (1, 2), (0, 3), (3, 4), (1, 4)]:
        (x1, y1), (x2, y2) = pcs[a], pcs[c]
        b += A(x1 + (32 if x2 > x1 else 0), y1 + (26 if y2 > y1 else 0), x2 - (32 if x2 > x1 else 0), y2 - (26 if y2 > y1 else 0), "bad")
    b += T(590, 226, "Self-replicates across the network (LAN, email, links)", "s")
    svg("virus-vs-worm", 760, 244, "Virus vs worm",
        "Left: a virus spreads by infecting files, passing from one file to the next, and needs someone to open or run an infected file. "
        "Right: a worm spreads by itself, copying itself from computer to computer across a network through the LAN, email or links, with no one needing to open anything.", b)

    # ---------- Lesson 10: SQL injection ----------
    b = T(24, 32, "HOW ' OR 1=1 -- BREAKS A LOGIN", "h", "start")
    b += R(20, 46, 720, 58, "good") + T(36, 70, "Normal:", "t", "start")
    b += T(110, 70, "WHERE username = 'Alex' AND password = 'password123'", "m", "start")
    b += T(36, 92, "The database checks both, so you get in only with the right password.", "s", "start")
    b += R(20, 122, 720, 58, "bad") + T(36, 146, "Attack:", "t", "start")
    b += T(110, 146, "WHERE username = '' OR 1=1 --' AND password = '...'", "m", "start")
    b += P("M338 141 H510", "ln-bad")  # the password check is commented out
    for lx, cx, s in [(130, 247, "' ends the username text"), (380, 292, "OR 1=1 is always true"), (620, 327, "-- turns the rest into a comment")]:
        b += A(lx, 198, cx, 160, "bad") + T(lx, 214, s, "s")
    b += R(196, 230, 368, 40, "bad") + T(380, 255, "Result: logged in without a valid password", "t")
    svg("sql-injection", 760, 284, "How SQL injection breaks a login",
        "Top: a normal login query checks WHERE username equals Alex AND password equals password123, so you only get in with the right password. "
        "Bottom: the attacker types quote OR 1=1 dash dash as the username. The quote ends the username text, OR 1=1 is always true, and the two dashes "
        "turn the rest of the line, including the password check, into a comment. Result: logged in without a valid password.", b)

    # ---------- Lesson 13: cloud data in transit ----------
    b = T(24, 32, "PROTECT CLOUD DATA IN TRANSIT AND WHEN STORED", "h", "start")
    b += R(20, 70, 150, 110, "acc") + computer(70, 116) + server(124, 120) + T(95, 160, "Your organisation", "s")
    b += cloud(630, 118, "ic-acc", 1.5) + T(630, 176, "Cloud provider", "s") + padlock(630, 118, "ic-acc")
    b += P("M180 112 C300 80 460 80 570 112", "ln-good") + f'<path d="M562 104 l9 8 l-11 4" class="ln-good"/>'
    b += R(330, 70, 110, 34, "good", 17) + padlock(350, 86) + T(398, 92, "encrypted", "s")
    b += T(385, 128, "HTTPS / VPN", "t")
    b += person(385, 196, "ic-bad") + T(385, 236, "Attacker can't read it", "s")
    b += A(385, 176, 385, 138, "bad", dash=True) + cross(410, 160)
    b += T(630, 210, "Stored data: encrypted", "s") + T(630, 228, "+ correct settings", "s")
    svg("cloud-transit", 760, 250, "Protecting cloud data",
        "Data travels from your organisation across the internet to a cloud provider. Using HTTPS or a VPN encrypts it in transit, so an attacker who "
        "intercepts it can't read it. At the cloud provider, stored data should also be encrypted and the security settings configured correctly.", b)

    # ---------- Lesson 14: attack vectors ----------
    b = T(24, 32, "ATTACK VECTORS: ROUTES INTO A NETWORK", "h", "start")
    b += R(280, 110, 200, 100, "acc") + T(380, 150, "College network", "tb") + T(380, 172, "routers · switches", "s") + T(380, 190, "access points", "s")
    b += node(20, 70, 200, 70, "Wireless", "Wi-Fi, Bluetooth, NFC, RFID", "amb")
    b += node(20, 180, 200, 70, "Fake access point", "pretends to be trusted", "bad")
    b += node(540, 70, 200, 70, "Internet connection", "modem / router", "amb")
    b += node(540, 180, 200, 70, "Internal device", "switch, router, AP", "amb")
    b += A(222, 105, 278, 140, "bad") + A(222, 215, 278, 180, "bad") + A(538, 105, 482, 140, "bad") + A(538, 215, 482, 180, "bad")
    b += T(380, 262, "One weak device in the middle can expose every device on the network", "s")
    svg("attack-vectors", 760, 280, "Attack vectors into a network",
        "A college network in the centre, with four routes in. Wireless: Wi-Fi, Bluetooth, NFC and RFID. A fake access point pretending to be trusted. "
        "The internet connection through the modem or router. An internal device such as a switch, router or access point. "
        "One weak device in the middle can expose every device on the network.", b)

    # ---------- Lesson 16: the two data laws ----------
    b = T(24, 32, "UK GDPR + DPA 2018: HANDLING DATA", "h", "start")
    for i, (h, a, c) in enumerate([("Collect", "lawful basis", "data minimisation"), ("Use", "fair and transparent", "purpose limitation"),
                                   ("Store", "accuracy", "storage limitation"), ("Protect", "integrity and", "confidentiality")]):
        x, y = 24 + (i % 2) * 176, 50 + (i // 2) * 92
        b += R(x, y, 164, 80, "acc") + T(x + 82, y + 28, h, "tb") + T(x + 82, y + 50, a, "s") + T(x + 82, y + 67, c, "s")
    b += T(194, 254, "Enforced by the ICO: fines up to", "s") + T(194, 272, "£17.5m or 4% of turnover", "s")
    b += P("M390 20 V286", "ln dash")
    b += T(412, 32, "COMPUTER MISUSE ACT 1990: BREAKING IN", "h", "start")
    b += person(450, 96, "ic-bad") + T(450, 134, "Attacker", "s")
    b += R(616, 56, 120, 86, "box") + server(656, 96) + padlock(704, 92, "ic-acc") + T(676, 134, "Organisation", "s")
    b += A(476, 92, 610, 92, "bad", dash=True) + cross(543, 92)
    b += T(543, 70, "no permission", "s")
    b += R(412, 160, 324, 50, "bad") + T(574, 181, "Attacker: a criminal offence", "t") + T(574, 199, "access · further crime · impair · tools", "s")
    b += R(412, 220, 324, 56, "good") + T(574, 242, "Organisation: must take due care", "t") + T(574, 262, "MFA, patching, disable leavers' accounts", "s")
    svg("data-laws", 760, 296, "The two data laws: UK GDPR and the Computer Misuse Act",
        "Left: UK GDPR with the Data Protection Act 2018 sets the rules for handling personal data. Collect it with a lawful basis and only what you need "
        "(data minimisation). Use it fairly and openly, and only for the stated purpose (purpose limitation). Store it accurately and not for too long "
        "(storage limitation). Protect it (integrity and confidentiality). It is enforced by the ICO, with fines up to 17.5 million pounds or 4% of turnover. "
        "Right: the Computer Misuse Act 1990 makes breaking in a crime. An attacker getting into an organisation's system without permission commits a "
        "criminal offence: unauthorised access, access to commit a further crime, impairing a computer or data, or making or supplying hacking tools. "
        "The organisation must take due care to stop unauthorised access, for example MFA, patching and disabling leavers' accounts.", b)

    # ---------- Lesson 17: the four areas + one incident, two laws ----------
    b = T(24, 32, "THE FOUR AREAS THE LAWS APPLY TO", "h", "start")
    b += T(196, 60, "Mainly UK GDPR", "t") + T(564, 60, "Mainly the Computer Misuse Act", "t")
    for x, h, a, c, cls in [(24, "1 Protecting data", "in storage and", "when transferred", "acc"), (200, "2 Privacy and PII", "personally identifying", "information", "acc"),
                            (392, "3 Access", "unauthorised access to", "computers and devices", "amb"), (568, "4 Modification", "accessing and changing", "data without permission", "amb")]:
        b += R(x, 72, 168, 84, cls) + T(x + 84, 98, h, "t") + T(x + 84, 120, a, "s") + T(x + 84, 138, c, "s")
    b += P("M380 46 V158", "ln dash")
    b += T(24, 182, "ONE INCIDENT, TWO LAWS: A HOSPITAL DATA BREACH", "h", "start")
    b += person(70, 236, "ic-bad") + T(70, 274, "Hacker", "s")
    b += A(100, 232, 300, 232, "bad") + T(200, 222, "breaks in, copies records", "s")
    b += R(306, 196, 148, 84, "box") + server(352, 236) + T(410, 230, "patient", "s") + T(410, 248, "database", "s") + T(380, 272, "never encrypted", "s")
    b += R(500, 196, 236, 38, "bad") + T(618, 220, "Hacker: CMA offences", "t")
    b += R(500, 242, 236, 38, "acc") + T(618, 266, "Hospital: ICO / UK GDPR", "t")
    b += A(456, 215, 496, 215, "bad") + A(456, 261, 496, 261, "acc")
    svg("four-areas", 760, 296, "The four areas the laws apply to",
        "Top: the four areas cyber security laws apply to. Mainly UK GDPR: 1, protecting data in storage and when transferred; 2, privacy and "
        "personally identifying information (PII). Mainly the Computer Misuse Act: 3, unauthorised access to computers and devices; 4, access to and "
        "modification of data without permission. Bottom: one incident, two laws. A hacker breaks into a hospital's patient database, which was never "
        "encrypted, and copies records. The hacker has committed Computer Misuse Act offences. The hospital may be investigated by the ICO under UK GDPR "
        "for not protecting the data.", b)

    # ---------- Lesson 18: physical security in layers ----------
    b = T(24, 32, "PHYSICAL SECURITY WORKS IN LAYERS", "h", "start")
    layers = [(20, 48, 720, 270, "dim", "Site", "CCTV · security staff · alarms · warning signs"),
              (44, 86, 672, 222, "amb", "Building entrance", "card entry · staffed reception · no tailgating"),
              (68, 124, 624, 174, "acc", "Server room", "electronic lock or biometrics · door alarm"),
              (92, 162, 576, 126, "good", "Cabinet and cables", "locked cabinet · cables in trunking")]
    for x, y, w, h, cls, name, m in layers:
        b += R(x, y, w, h, cls, 14) + T(x + 14, y + 24, name, "t", "start") + T(x + w - 14, y + 24, m, "s", "end")
    b += server(380, 238) + T(380, 278, "hardware and data", "s")
    svg("security-layers", 760, 332, "Physical security works in layers",
        "Four nested layers protect hardware and data in the middle. Outer layer, the site: CCTV, security staff, alarms and warning signs. "
        "Next, the building entrance: card entry, a staffed reception and stopping tailgating. Next, the server room: an electronic lock or biometrics "
        "and a door alarm. Innermost, the cabinet and cables: a locked network cabinet and cables run through trunking. If one layer fails, "
        "the next should spot or stop the intruder.", b)

    # ---------- Lesson 19: the assurance journey ----------
    chain("assurance-journey", "The assurance journey",
          "Design, independent review, build, pen test, launch, certify and retest.",
          [("Design", "plan the", "system", "box"), ("Review", "outside expert", "checks design", "acc"), ("Build", "fix issues", "before build", "box"),
           ("Pen test", "authorised", "fake attack", "amb"), ("Launch", "go live", "", "good"), ("Certify", "and retest", "regularly", "acc")], w=760)

    # ---------- Lesson 20: layered firewall defence ----------
    b = T(24, 32, "LAYERED DEFENCE: HARDWARE + SOFTWARE FIREWALLS", "h", "start")
    b += cloud(80, 140, "ic", 1.4) + T(80, 196, "Internet", "t") + T(80, 214, "(untrusted)", "s")
    b += R(170, 90, 110, 110, "amb") + T(225, 128, "Hardware", "t") + T(225, 148, "firewall", "t") + T(225, 172, "at the edge", "s")
    b += A(132, 140, 166, 140, "bad") + A(282, 140, 318, 140, "acc")
    b += R(320, 50, 420, 210, "dim", 14) + T(334, 72, "Trusted internal network", "s", "start")
    for k, (x, y) in enumerate([(380, 120), (500, 120), (620, 120), (380, 210), (500, 210)]):
        b += computer(x, y - 6) + R(x - 46, y + 14, 92, 20, "good", 6) + T(x, y + 28, "software FW", "s")
    b += R(586, 188, 68, 44, "bad") + computer(620, 206, "ic-bad") + T(620, 246, "infected laptop", "s")
    b += A(586, 206, 538, 206, "bad", dash=True) + cross(560, 206)
    b += T(380, 286, "The edge firewall checks traffic in and out; each device's software firewall catches threats from inside.", "s")
    svg("firewall-layers", 760, 300, "Layered defence with hardware and software firewalls",
        "Traffic from the untrusted internet passes through a hardware firewall at the edge of the network before reaching the trusted internal network. "
        "Inside, every computer also runs its own software firewall. An infected laptop inside the network tries to attack another computer, "
        "and that computer's software firewall blocks it, which the edge firewall could not see. The edge firewall checks traffic in and out; "
        "each device's software firewall catches threats from inside.", b)

    # ---------- Lesson 21: differential vs incremental over a week ----------
    b = T(24, 32, "ONE WEEK OF BACKUPS: WHAT EACH NIGHT COPIES", "h", "start")
    days = ["Sun", "Mon", "Tue", "Wed"]
    for k, dname in enumerate(days):
        b += T(250 + k * 120, 62, dname, "t")
    for r, (name, sizes, restore) in enumerate([("Differential", [4, 1, 2, 3], "Restore Thu: Sun + Wed = 2 backups"),
                                                 ("Incremental", [4, 1, 1, 1], "Restore Thu: Sun + Mon + Tue + Wed = 4 backups")]):
        y = 84 + r * 104
        b += T(24, y + 34, name, "tb", "start")
        for k, n in enumerate(sizes):
            x = 200 + k * 120
            cls = "acc" if k == 0 else ("amb" if r == 0 else "good")
            b += R(x, y + 46 - n * 11, 100, n * 11, cls, 4)
            b += T(x + 50, y + 62, "everything" if k == 0 else ("Mon" if k == 1 else (f"Mon–{days[k]}" if r == 0 else f"{days[k]} only")), "s")
        b += T(680, y + 34, "", "s") + T(24, y + 86, restore, "s", "start")
    svg("backup-types", 760, 300, "Differential vs incremental backups over a week",
        "Both start with a full backup of everything on Sunday. A differential backup copies everything changed since Sunday, so it grows each night: Monday, then Monday to Tuesday, then Monday to Wednesday; restoring on Thursday needs Sunday plus Wednesday, 2 backups. An incremental backup copies only what changed since the night before, so each one is small: Monday only, Tuesday only, Wednesday only; restoring on Thursday needs Sunday, Monday, Tuesday and Wednesday in order, 4 backups.", b)

    # ---------- Lesson 22: file integrity check ----------
    chain("integrity-check", "How a file integrity check works",
          "Calculate a checksum while the file is clean, store it, recalculate later and compare: a mismatch means the file has changed.",
          [("Clean file", "system known", "to be safe", "good"), ("Checksum", "calculated from", "the contents", "acc"),
           ("Store it", "kept for", "later", "box"), ("Recalculate", "later, from", "the file now", "acc"), ("Compare", "mismatch =", "file changed", "bad")])

    # ---------- Lesson 23: trusted computing with a TPM ----------
    chain("trusted-computing", "How a TPM chip helps a PC start securely",
          "Measure the start-up code and OS as they load, record the results in the TPM, keep encryption keys inside the chip, and only unlock them if the checks match.",
          [("Measure", "start-up code and", "OS checked", "acc"), ("Record", "results stored", "in the TPM", "acc"),
           ("Protect keys", "keys stay", "inside the chip", "amb"), ("Unlock", "keys released only", "if checks match", "good")])

    # ---------- Lesson 24: responding to a lost device ----------
    chain("lost-device-response", "Responding to a lost or stolen device",
          "Report it at once, locate it with GPS, phone home or tracking software, lock it remotely, and wipe it only as a last resort because a wipe can't be undone and the device can no longer be found.",
          [("Report", "staff tell IT", "straight away", "acc"), ("Locate", "GPS, phone home,", "tracking software", "acc"),
           ("Lock", "remote lock", "blocks the thief", "amb"), ("Wipe", "last resort:", "can't be undone", "good")])

    # ---------- Lesson 25: basic key exchange ----------
    chain("key-exchange", "Basic key exchange (e.g. visiting an https:// website)",
          "Client request with random data and supported cipher suites, server response with its chosen cipher suite and digital certificate, the client checks the server is genuine, then both sides agree a shared key and all data is encrypted.",
          [("1 Client request", "random data +", "cipher suites", "acc"), ("2 Server response", "chosen cipher +", "digital certificate", "acc"),
           ("3 Authenticate", "client checks the", "server is genuine", "amb"), ("4 Key exchange", "shared key agreed,", "data encrypted", "good")])

    # ---------- Lesson 26: encryption ----------
    chain("encryption-basics", "How encryption works",
          "Readable plaintext is scrambled by an algorithm and a key into unreadable ciphertext. Only someone with the correct key can decrypt it back to plaintext.",
          [("Plaintext", "readable:", "\u201cMeet at 3pm\u201d", "acc"), ("Encrypt", "algorithm + key", "scramble it", "acc"),
           ("Ciphertext", "unreadable:", "\u201cXq7#pL2!\u201d", "amb"), ("Decrypt", "needs the", "correct key", "good")])

    # ---------- Lesson 27: Evil Twin attack ----------
    chain("evil-twin", "How an Evil Twin attack works",
          "The attacker sets up a fake hotspot that copies a real network name, uses a stronger signal so devices connect to it, then all the victim's traffic passes through the attacker, who can read logins and card numbers.",
          [("Copy the name", "fake hotspot uses", "the real SSID", "bad"), ("Stronger signal", "it looks like the", "best network", "bad"),
           ("Devices join", "victims connect", "to the fake", "bad"), ("Data stolen", "attacker reads logins", "and card numbers", "bad")])

    # ---------- Lesson 28: expect attacks ----------
    chain("detect-contain-recover", "Expect attacks: limit the damage",
          "Assume attacks will happen, then build in features to detect them early with logging and monitoring, contain them by stopping the spread with separate network segments, and recover with separate backups and a tested incident response plan.",
          [("Expect attacks", "assume they", "will happen", "acc"), ("Detect", "logging and", "monitoring", "acc"),
           ("Contain", "stop the spread,", "separate segments", "amb"), ("Recover", "separate backups,", "response plan", "good")])

    # ---------- Lesson 29: virtual machines on a hypervisor ----------
    b = T(20, 26, "VIRTUAL MACHINES ON ONE PHYSICAL SERVER", "h", "start")
    for i, (nm, job) in enumerate([("VM 1", "email server"), ("VM 2", "file server"), ("VM 3", "learning platform")]):
        x = 30 + i * 240
        b += R(x, 44, 220, 92, "acc") + T(x + 110, 74, nm, "tb") + T(x + 110, 96, "own OS + apps", "s") + T(x + 110, 116, job, "s")
    b += R(30, 150, 700, 50, "amb") + T(380, 172, "Hypervisor", "tb") + T(380, 191, "creates and runs the VMs, shares out the hardware", "s")
    b += R(30, 214, 700, 50, "box") + T(380, 236, "Physical server", "tb") + T(380, 255, "processor \u2022 memory \u2022 storage", "s")
    svg("virtual-machines", 760, 284, "Virtual machines on one physical server",
        "Three virtual machines, each with its own operating system and apps (an email server, a file server and a learning platform), sit on a hypervisor, which creates and runs them and shares out the processor, memory and storage of one physical server.", b)

    # ---------- Lesson 30: network types by size ----------
    b = T(20, 26, "NETWORK TYPES, FROM SMALLEST TO BIGGEST", "h", "start")
    sizes = [("PAN", "one person", "earbuds + phone", 96, "box"), ("LAN / WLAN", "one site", "school, home Wi-Fi", 140, "acc"),
             ("WAN", "many sites", "a chain's stores", 184, "acc"), ("Internet", "the whole world", "a network of networks", 228, "amb")]
    x = 24
    for nm, reach, eg, h, cls in sizes:
        w = 150 if nm != "Internet" else 170
        y = 250 - h
        b += R(x, y, w, h, cls) + T(x + w / 2, y + 28, nm, "tb") + T(x + w / 2, y + 50, reach, "s") + T(x + w / 2, y + 68, eg, "s")
        x += w + 14
    b += A(24, 270, 728, 270, "acc") + T(376, 290, "how far it reaches", "s")
    b += R(148, 300, 210, 52, "good") + T(253, 322, "SAN", "tb") + T(253, 341, "separate, fast storage network", "s")
    b += P("M253 300 V262", "ln dash")
    svg("network-types", 760, 366, "Network types from smallest to biggest",
        "Four boxes get bigger from left to right along an arrow labelled how far it reaches. "
        "PAN, a personal area network, covers one person, for example earbuds linked to a phone. "
        "LAN or WLAN covers one site, for example a school or home Wi-Fi. "
        "WAN joins many sites, for example a chain's stores. "
        "The internet covers the whole world: a network of networks and the biggest WAN. "
        "Below the LAN, linked by a dashed line, is a SAN: a separate, very fast network just for storage.", b)

    # ---------- Lesson 30: intranet, extranet, cloud ----------
    b = T(20, 26, "PRIVATE NETWORKS: WHO CAN GET IN?", "h", "start")
    b += R(24, 44, 430, 250, "dim", 18) + T(40, 66, "THE ORGANISATION", "h", "start")
    b += R(50, 84, 220, 190, "acc") + T(160, 112, "Intranet", "tb") + T(160, 132, "staff only", "s")
    for i in range(3):
        b += person(110 + i * 50, 182)
    b += T(160, 240, "risk: an attacker inside", "s") + T(160, 257, "can see everything", "s")
    b += R(290, 84, 150, 190, "amb") + T(365, 112, "Extranet", "tb") + T(365, 132, "part opened to", "s") + T(365, 149, "invited partners", "s")
    b += padlock(365, 182) + T(365, 222, "they must log in", "s") + T(365, 240, "risk: their passwords", "s") + T(365, 257, "can be stolen", "s")
    b += person(510, 178) + T(510, 212, "supplier", "s") + A(488, 178, 444, 178, "ln")
    b += cloud(650, 150, "ic-acc", 1.4) + R(560, 196, 180, 98, "acc") + T(650, 220, "Cloud network", "tb") + T(650, 240, "run by another company,", "s")
    b += T(650, 257, "reached over the internet", "s") + T(650, 276, "risk: rely on the provider", "s")
    b += A(456, 120, 594, 132, "acc", dash=True) + T(525, 112, "internet", "s")
    svg("private-networks", 760, 314, "Intranet, extranet and cloud network",
        "Inside a box for the organisation is the intranet, for staff only; its risk is that an attacker who gets inside can see everything. "
        "Next to it, still inside the organisation, is the extranet: part of the intranet opened to invited partners such as a supplier, who must log in; its risk is that their passwords can be stolen. "
        "Outside the organisation, reached over the internet, is a cloud network run by another company; its risk is relying on the provider's security and the internet working.", b)

    # ---------- Lesson 30: reading a logical network diagram ----------
    b = T(20, 26, "A LOGICAL NETWORK DIAGRAM", "h", "start")
    b += cloud(380, 70, "ic", 1.2) + T(380, 104, "Internet", "s")
    b += node(320, 116, 120, 40, "Router", None, "acc") + A(380, 106, 380, 116, "ln")
    b += node(320, 178, 120, 40, "Firewall", None, "amb") + A(380, 156, 380, 178, "ln")
    subnets = [("Staff", "192.168.1.0/24", 40), ("Guest Wi-Fi", "192.168.50.0/24", 220), ("Tills", "10.0.10.0/24", 400), ("Servers", "10.0.20.0/24", 580)]
    for nm, ip, x in subnets:
        b += P(f"M380 218 V240 H{x + 70} V262", "ln") + node(x, 262, 140, 54, nm, ip, "box", "t")
    b += T(380, 342, "Every subnet reaches the internet through the firewall and router. It shows IP ranges, not rooms or cables.", "s")
    svg("logical-diagram", 760, 360, "A logical network diagram",
        "The internet connects to a router, which connects to a firewall. Below the firewall, four subnets branch off: staff on 192.168.1.0/24, guest Wi-Fi on 192.168.50.0/24, tills on 10.0.10.0/24 and servers on 10.0.20.0/24. "
        "Every subnet reaches the internet through the firewall and the router. It is a logical diagram because it shows IP address ranges and how data flows, not rooms or cables.", b)

    # ---------- Lesson 31: normal network vs SDN ----------
    b = T(20, 26, "NORMAL NETWORK VS SOFTWARE-DEFINED NETWORKING", "h", "start")
    b += T(190, 58, "Normal network", "tb") + T(190, 78, "each switch is set up one by one", "s")
    for i in range(3):
        x = 50 + i * 100
        b += person(x + 40, 120, "ic") + A(x + 40, 138, x + 40, 170, "ln") + node(x, 172, 80, 40, "Switch", None, "box")
    b += T(190, 240, "each switch makes its own decisions", "s")
    b += P("M380 44 V250", "ln dash")
    b += T(570, 58, "SDN", "tb") + T(570, 78, "one controller sends rules to every switch", "s")
    b += node(480, 96, 180, 44, "SDN controller", None, "amb") + person(690, 118, "ic")
    for i in range(3):
        x = 430 + i * 100
        b += A(570, 140, x + 40, 172, "acc") + node(x, 172, 80, 40, "Switch", None, "box")
    b += T(570, 240, "risk: take over the controller = control everything", "s tx-bad")
    svg("sdn", 760, 262, "Normal network versus software-defined networking",
        "On the left, a normal network: an admin sets up each of three switches one by one, and each switch makes its own decisions. "
        "On the right, SDN: one admin uses a central SDN controller, which sends rules to all three switches at once. "
        "The risk is that an attacker who takes over the controller can control everything.", b)

    # ---------- Lesson 31: storage area network ----------
    b = T(20, 26, "A STORAGE AREA NETWORK (SAN)", "h", "start")
    for i, nm in enumerate(["Bookings", "Pharmacy", "Scans"]):
        x = 70 + i * 220
        b += server(x + 70, 70, "ic") + node(x, 94, 140, 40, nm + " server", None, "box") + A(x + 70, 134, x + 70, 162, "acc", both=True)
    b += R(40, 164, 680, 44, "acc") + T(380, 191, "SAN: separate, high-speed network", "tb")
    b += A(380, 208, 380, 230, "acc", both=True)
    b += R(200, 232, 360, 56, "amb") + T(380, 256, "Shared storage: patient records", "tb") + T(380, 276, "encrypted • access controls • certificates", "s")
    b += R(600, 232, 130, 56, "good") + T(665, 256, "Copy at a", "s") + T(665, 274, "second site", "s") + A(562, 260, 598, 260, "good")
    svg("san", 760, 306, "A storage area network",
        "Three servers, for bookings, the pharmacy and scans, all connect through a SAN, a separate high-speed network, to one shared pool of storage holding patient records. "
        "The storage is protected by encryption, access controls and digital certificates, and copied to a second site for redundancy.", b)

    # ---------- Lesson 31: remote working ----------
    b = T(20, 26, "REMOTE WORKING: THREE THINGS OUTSIDE THE ORGANISATION'S CONTROL", "h", "start")
    parts = [("The device", "may be shared or personal", "company laptop, screen lock", 30), ("The network", "home or public Wi-Fi", "VPN, new router password", 270), ("The surroundings", "others can see or hear", "a private space for calls", 510)]
    for nm, risk, fix, x in parts:
        b += R(x, 46, 220, 120, "bad") + T(x + 110, 78, nm, "tb") + T(x + 110, 102, risk, "s")
        b += R(x + 10, 116, 200, 40, "good") + T(x + 110, 133, "FIX", "h") + T(x + 110, 150, fix, "s")
    svg("remote-working", 760, 184, "Remote working: three things outside the organisation's control",
        "Three risks: the device, which may be shared or personal (fix: a company laptop and screen lock); the network, which is home or public Wi-Fi (fix: a VPN and changing the router password); "
        "and the surroundings, where others can see or hear (fix: a private space for calls).", b)

    # ---------- Lesson 32: physical topologies ----------
    def sw(cx, cy, w=46, cls="acc"):
        return R(cx - w / 2, cy - 11, w, 22, cls, 5)
    b = T(20, 26, "PHYSICAL TOPOLOGIES", "h", "start")
    panels = [("Star", 30), ("Extended star", 270), ("Hierarchical (tree)", 510)]
    for nm, x in panels:
        b += R(x, 40, 220, 214, "dim", 12) + T(x + 110, 64, nm, "tb")
    # star
    cx, cy = 140, 160
    for i in range(6):
        import math
        a = math.pi * 2 * i / 6
        px, py = cx + 70 * math.cos(a), cy + 60 * math.sin(a)
        b += P(f"M{cx} {cy} L{px:.0f} {py:.0f}", "ln") + computer(round(px), round(py))
    b += sw(cx, cy) + T(cx, 244, "one central switch", "s")
    # extended star
    b += sw(380, 110, 54, "amb")
    for i, x in enumerate([310, 380, 450]):
        b += P(f"M380 110 L{x} 160", "ln") + sw(x, 160, 40)
        for dx in (-16, 16):
            b += P(f"M{x} 160 L{x + dx} 200", "ln") + f'<rect x="{x + dx - 8}" y="196" width="16" height="11" rx="2" class="ic"/>'
    b += T(380, 244, "small stars on a main switch", "s")
    # hierarchical
    b += sw(620, 96, 54, "amb")
    for x in (570, 670):
        b += P(f"M620 96 L{x} 146", "ln") + sw(x, 146, 40, "acc")
        for dx in (-22, 22):
            b += P(f"M{x} 146 L{x + dx} 196", "ln") + sw(x + dx, 196, 30, "box")
    b += T(620, 230, "core \u2192 distribution \u2192 access", "s") + T(620, 247, "layers: easy to keep apart", "s")
    # second row: mesh, wireless mesh, ad-hoc
    rows = [("Mesh", 30), ("Wireless mesh", 270), ("Ad-hoc", 510)]
    for nm, x in rows:
        b += R(x, 266, 220, 200, "dim", 12) + T(x + 110, 290, nm, "tb")
    pts = [(80, 330), (190, 330), (60, 400), (140, 420), (210, 400)]
    for i in range(len(pts)):
        for j in range(i + 1, len(pts)):
            if (i, j) not in ((0, 4), (1, 2)):
                b += P(f"M{pts[i][0]} {pts[i][1]} L{pts[j][0]} {pts[j][1]}", "ln")
    for x, y in pts:
        b += computer(x, y)
    b += T(140, 456, "many routes between devices", "s")
    wp = [(320, 340), (420, 330), (460, 410), (360, 420)]
    for i in range(4):
        x1, y1 = wp[i]; x2, y2 = wp[(i + 1) % 4]
        b += P(f"M{x1} {y1} L{x2} {y2}", "ln-acc dash")
    for x, y in wp:
        b += f'<circle cx="{x}" cy="{y}" r="12" class="acc"/>' + P(f"M{x - 6} {y - 2} q6 -7 12 0 M{x - 3} {y + 2} q3 -3 6 0", "ic")
    b += T(380, 456, "Wi-Fi points pass data on", "s")
    b += computer(560, 370) + computer(680, 370) + f'<rect x="612" y="396" width="16" height="26" rx="3" class="ic"/>'
    b += P("M578 370 L662 370", "ln-acc dash") + P("M570 384 L612 408 M670 384 L628 408", "ln-acc dash")
    b += T(620, 352, "no router, no switch", "s") + T(620, 456, "quick, but hard to control", "s")
    svg("topologies", 760, 486, "Physical network topologies",
        "Six small diagrams. Star: six computers, each with its own cable to one central switch. "
        "Extended star: a main switch with three smaller switches plugged into it, each with its own computers: small stars on a main switch. "
        "Hierarchical or tree: layers of switches, a core switch at the top, distribution switches in the middle and access switches at the bottom, which makes it easy to keep parts apart. "
        "Mesh: five computers each linked to several others, so data has many routes. "
        "Wireless mesh: four Wi-Fi points linked to each other wirelessly in a loop, passing data on. "
        "Ad-hoc: two laptops and a phone linked straight to each other with no router or switch: quick, but hard to control.", b)

    # ---------- Lesson 32: logical bus vs logical ring ----------
    b = T(20, 26, "HOW DATA MOVES: LOGICAL BUS VS LOGICAL RING", "h", "start")
    b += T(190, 58, "Logical bus", "tb") + P("M40 130 H340", "ln-acc")
    for x in (70, 150, 230, 310):
        b += P(f"M{x} 130 V160", "ln") + computer(x, 176)
    for x in (110, 190, 270):
        b += A(150, 112, x + 40, 112, "acc") if x == 190 else ""
    b += T(190, 104, "message goes to everyone", "s") + T(190, 222, "each checks: is this for me?", "s") + T(190, 242, "only one can send at a time", "s")
    b += P("M380 44 V250", "ln dash")
    import math
    b += T(570, 58, "Logical ring", "tb") + '<circle cx="570" cy="150" r="62" class="ln-acc" fill="none"/>'
    for i in range(5):
        a = -math.pi / 2 + math.pi * 2 * i / 5
        b += computer(round(570 + 62 * math.cos(a)), round(150 + 62 * math.sin(a)) + 6)
    b += f'<circle cx="632" cy="124" r="9" class="solid-amb"/>' + T(650, 120, "token", "s", "start")
    b += T(570, 236, "passed on in order; the token", "s") + T(570, 254, "decides who sends: no collisions", "s")
    svg("logical-topologies", 760, 272, "Logical bus and logical ring",
        "On the left, a logical bus: four computers hang off one shared line. A message goes to everyone; each device checks whether it is for them, and only one device can send at a time. "
        "On the right, a logical ring: five computers in a circle pass data on in order. A token travels round the ring and decides who can send, so there are no collisions.", b)

    # ---------- Lesson 32: network architectures ----------
    b = T(20, 26, "NETWORK ARCHITECTURE: WHAT JOB EACH DEVICE DOES", "h", "start")
    cols = [("Peer-to-peer", 30, "good"), ("Client/server", 275, "acc"), ("Thin client", 520, "amb")]
    for nm, x, cls in cols:
        b += R(x, 40, 210, 250, "dim", 12) + T(x + 105, 64, nm, "tb")
    p2 = [(85, 120), (185, 120), (85, 200), (185, 200)]
    for i in range(4):
        for j in range(i + 1, 4):
            b += P(f"M{p2[i][0]} {p2[i][1]} L{p2[j][0]} {p2[j][1]}", "ln")
    for x, y in p2:
        b += computer(x, y)
    b += T(135, 248, "no server: all equal", "s") + T(135, 268, "cheap, no central control", "s")
    b += server(380, 106) + T(380, 138, "server", "s")
    for x in (310, 380, 450):
        b += A(380, 146, x, 190, "acc", both=True) + computer(x, 208)
    b += T(380, 248, "server gives files, logins", "s") + T(380, 268, "email; IT controls it all", "s")
    b += server(625, 106) + T(625, 138, "does all the work", "s")
    for x in (560, 625, 690):
        b += A(625, 146, x, 190, "ln", both=True) + f'<rect x="{x - 13}" y="196" width="26" height="18" rx="3" class="ic"/>'
    b += T(625, 248, "basic screens: show it,", "s") + T(625, 268, "send clicks back", "s")
    svg("architectures", 760, 308, "Peer-to-peer, client/server and thin client",
        "Three columns. Peer-to-peer: four computers all linked to each other with no server; all equal, cheap, but no central control. "
        "Client/server: one server with arrows to three client computers; the server gives files, logins and email, and IT controls it all from one place. "
        "Thin client: one server that does all the work, linked to three basic screens that only show the screen and send clicks back.", b)

    # ---------- Lesson 33: end-user devices at the edge ----------
    b = T(20, 26, "END-USER DEVICES SIT AT THE EDGE", "h", "start")
    b += R(170, 44, 420, 176, "amb", 14) + T(184, 64, "THE MIDDLE: INFRASTRUCTURE (passes data along)", "h", "start")
    b += cloud(70, 110, "ic", 1.0) + T(70, 146, "Internet", "s")
    b += node(190, 90, 100, 40, "Modem", None, "box") + A(102, 110, 190, 110, "ln")
    b += node(320, 90, 130, 40, "Router/firewall", None, "box") + A(290, 110, 320, 110, "ln")
    b += node(250, 160, 100, 40, "Switch", None, "box") + P("M385 130 L300 160", "ln")
    b += node(460, 160, 110, 40, "Wi-Fi AP", None, "box") + P("M400 130 L515 160", "ln")
    b += R(20, 236, 720, 140, "good", 14) + T(34, 256, "THE EDGE: END-USER DEVICES (people use them directly)", "h", "start")
    fixed = [("Server", 80, server), ("Desktop PC", 190, computer), ("Desktop PC", 290, computer), ("Workstation", 390, computer)]
    for nm, x, ic in fixed:
        b += ic(x, 300) + T(x, 336, nm, "s") + P(f"M{x} 284 L300 200", "ln")
    mob = [("Laptop", 500), ("Smartphone", 590), ("Tablet", 680)]
    for nm, x in mob:
        b += f'<rect x="{x - 10}" y="284" width="20" height="32" rx="4" class="ic"/>' + T(x, 336, nm, "s") + P(f"M{x} 284 L515 200", "ln-acc dash")
    b += T(250, 362, "fixed: plugged in, usually cabled", "s tx-good") + T(590, 362, "mobile: Wi-Fi or 4G/5G, go everywhere", "s tx-good")
    svg("end-user-devices", 760, 392, "End-user devices at the edge of a network",
        "At the top, in the middle of the network, are infrastructure devices that only pass data along: the internet connects to a modem, then a router and firewall, then a switch and a Wi-Fi access point. "
        "At the bottom, at the edge, are end-user devices that people use directly. Fixed devices are plugged in and usually cabled to the switch: a server, desktop PCs and a workstation. "
        "Mobile devices join by Wi-Fi or 4G/5G and go everywhere: a laptop, a smartphone and a tablet. The modem is not an end-user device because nobody uses it directly; it just passes data along.", b)

    # ---------- Lesson 33: multi-functional device ----------
    b = T(20, 26, "A MULTI-FUNCTIONAL DEVICE: ONE DEVICE, MANY JOBS", "h", "start")
    b += R(280, 60, 200, 120, "acc", 14) + T(380, 100, "Office MFD", "tb") + T(380, 124, "one network connection", "s")
    for i, (job, x) in enumerate([("Print", 80), ("Scan", 200), ("Copy", 560), ("Email scans", 680)]):
        b += node(x - 50, 80 if i in (0, 3) else 150, 100, 40, job, None, "box")
        b += P(f"M{x + (50 if x < 380 else -50)} {100 if i in (0, 3) else 170} L{280 if x < 380 else 480} 120", "ln")
    b += A(380, 180, 380, 214, "bad") + R(170, 216, 420, 56, "bad", 12) + T(380, 240, "one attack exposes every job's data:", "t") + T(380, 260, "printed, scanned and copied documents", "s")
    svg("mfd", 760, 290, "A multi-functional device",
        "An office multi-functional device in the middle does four jobs through one network connection: print, scan, copy and email scans. An arrow leads to a warning: one attack exposes the data from every job, including printed, scanned and copied documents.", b)


if __name__ == "__main__":
    build()
    print("Diagrams written to", OUT)
    for f in sorted(OUT.glob("*.svg")):
        print(" -", f.name)
