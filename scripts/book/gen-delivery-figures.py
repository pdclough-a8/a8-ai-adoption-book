#!/usr/bin/env python3
"""Generate the two AI delivery figures (monochrome, matching the book's Figure 1 style).

Usage:  python3 gen_figures.py OUTPUT_DIR ["Font family"]
Default font: Arial, Helvetica, sans-serif (the book's typeface).
Edit the LANE DEFINITIONS block to change cell wording; layout is computed.
"""
import sys, os
OUT = sys.argv[1] if len(sys.argv) > 1 else "./svg"
FONT = sys.argv[2] if len(sys.argv) > 2 else "Arial, Helvetica, sans-serif"
os.makedirs(OUT, exist_ok=True)

X = [156, 252, 348, 444, 540]; W = 92; STEP = 96           # stage columns
AI = dict(fill="#D9D9D9", stroke="#000", sw=1.1)           # AI-specific lifecycle
EX = dict(fill="#FFFFFF", stroke="#000", sw=1.0)           # existing lifecycle or role
CK = dict(fill="#FFFFFF", stroke="#555", sw=0.8, dash="3 2")  # enterprise check
HD = dict(fill="#FFFFFF", stroke="#000", sw=1.3)

class D:
    def __init__(s, w, h, title, desc):
        s.e = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" font-family="{FONT}" role="img"><title>{title}</title><desc>{desc}</desc>',
               '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" markerUnits="userSpaceOnUse" orient="auto"><path d="M1 1L9 5L1 9z" fill="#000"/></marker></defs>',
               f'<rect width="{w}" height="{h}" fill="#fff"/>']
    def rect(s, x, y, w, h, st, rx=3):
        d = f' stroke-dasharray="{st["dash"]}"' if "dash" in st else ""
        s.e.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{st["fill"]}" stroke="{st["stroke"]}" stroke-width="{st["sw"]}"{d}/>')
    def t(s, x, y, txt, kind="sub", anchor="middle", sz=None):
        z, wt, col = {"title": (13, 700, "#000"), "sub": (11, 400, "#222"), "lab": (11, 400, "#444"),
                      "gate": (10.5, 700, "#fff"), "num": (10, 700, "#000"), "sec": (11, 700, "#222")}[kind]
        s.e.append(f'<text x="{x}" y="{y}" font-size="{sz or z}" font-weight="{wt}" fill="{col}" text-anchor="{anchor}" dominant-baseline="central">{txt}</text>')
    def gate(s, x, y, n):
        s.e.append(f'<circle cx="{x}" cy="{y}" r="11" fill="#000"/>'); s.t(x, y, n, "gate")
    def badge(s, x, y, n):
        s.e.append(f'<circle cx="{x}" cy="{y}" r="7" fill="#fff" stroke="#000" stroke-width="1"/>'); s.t(x, y, n, "num")
    def arr(s, x, y1, y2):
        s.e.append(f'<line x1="{x}" y1="{y1}" x2="{x}" y2="{y2}" stroke="#000" stroke-width="1" marker-end="url(#ah)"/>')
    def save(s, name):
        open(f"{OUT}/{name}.svg", "w", encoding="utf-8").write("".join(s.e) + "</svg>")

STAGES = [("Initiate", "and plan"), ("Design", "develop and train"), ("Deploy", "go live"), ("Operate", "and monitor"), ("Decommission", "retire")]
GATES = [(250, "G1", "Broad group"), (346, "G2", "Technical owner"), (442, "G3", "Operational cluster"), (538, "G4", "Steering group")]

def header(d):
    for x, (a, b) in zip(X, STAGES):
        d.rect(x, 40, W, 44, HD); d.t(x + W/2, 55, a, "title", sz=11 if len(a) > 9 else None); d.t(x + W/2, 71, b, "sub")
    d.t(40, 100, "Gates", "lab", "start"); d.t(40, 120, "Decides", "lab", "start")
    for xb, n, who in GATES:
        d.gate(xb, 100, n); d.t(xb, 120, who, "lab", sz=10)

def lane(d, y, label, cells, st, h=26):
    l = label.split("/")
    if len(l) == 2: d.t(40, y + h/2 - 6.5, l[0], "lab", "start"); d.t(40, y + h/2 + 6.5, l[1], "lab", "start")
    else: d.t(40, y + h/2, l[0], "lab", "start")
    for c0, c1, txt in cells:
        w = (c1 - c0) * STEP + W
        d.rect(X[c0], y, w, h, st); d.t(X[c0] + w/2, y + h/2, txt, "sub", sz=11 if len(txt) <= 15 or c1 > c0 else 10)

# ---------------- LANE DEFINITIONS (label, [(first col, last col, text)], style) ----------------
BOARD = ("Board, sponsor,/accountable executive", [(0,0,"Appetite, policy"),(2,2,"High-risk call"),(3,3,"Receive reports")], EX)
GOV   = ("AI governance/committee, AI lead", [(0,0,"Review proposals"),(1,1,"Advise teams"),(2,2,"Medium+ go/no-go"),(3,3,"Incident review")], EX)
OWN   = ("System owner/(business owner)", [(0,0,"Case, scope"),(1,1,"Risks, controls"),(2,2,"Low-risk go/no-go"),(3,3,"Benefits, cost"),(4,4,"Retire decision")], EX)
DM    = ("Delivery and project/management", [(0,0,"Scope, plan, risks"),(1,1,"Evidence log"),(2,2,"Go / no-go call"),(3,3,"Report, benefits"),(4,4,"Closure, lessons")], EX)
DE    = ("Data engineering", [(0,3,"Sourcing, pipelines, quality checks, lineage"),(4,4,"Archive data")], EX)
DS    = ("Data science", [(0,0,"Proposal, explore"),(1,1,"Model loop ↻"),(2,2,"Interface, metrics"),(3,3,"Model updates ↻"),(4,4,"Retire, registry")], AI)
MLE   = ("Model operations/(MLOps)", [(1,1,"Registry, card"),(2,3,"Serve, monitor, rollback ↻"),(4,4,"Mark retired")], AI)
SW    = ("Software/development", [(0,0,"Fit with systems"),(1,1,"Sprints ↻"),(2,2,"Release"),(3,3,"Support, change"),(4,4,"Remove app")], EX)
PLAT  = ("Infrastructure and/service operations", [(0,0,"Environment needs"),(1,1,"Environments"),(2,2,"Load, monitoring"),(3,3,"Run service"),(4,4,"Shut down")], EX)
QT    = ("Quality and test", [(0,0,"Test approach"),(1,1,"Validate, test"),(2,2,"Pre-release"),(3,3,"Test changes")], EX)
ARCH  = ("Architecture and/security", [(0,0,"Vision, security"),(1,1,"Design review"),(2,2,"Accreditation"),(3,3,"Security ops"),(4,4,"Secure exit")], CK)
LEG   = ("Legal and/data protection", [(0,0,"DPIA advice"),(1,1,"DPIA update"),(2,2,"Disclosures"),(3,3,"Purpose review"),(4,4,"Data retention")], CK)
PROC  = ("Procurement,/vendor check", [(0,0,"Check, contract"),(3,3,"Supplier review"),(4,4,"Exit terms")], CK)
RISK  = ("Assurance and/risk", [(0,0,"Risk tier, scope"),(1,1,"Model review"),(2,2,"Pre-live check"),(3,3,"Sampling, updates"),(4,4,"Close risks")], CK)
AUD   = ("Internal audit/(third line)", [(0,4,"Independent audit across the lifecycle, reporting to board or sponsor")], CK)
CHG   = ("Change and service/(change lead)", [(0,0,"Case for change"),(1,1,"Training, comms"),(2,2,"Readiness check"),(3,3,"Support, feedback"),(4,4,"Explain exit")], EX)
UR    = ("User research", [(0,0,"Workflow fit"),(1,1,"User trials"),(2,2,"User guidance"),(3,3,"User feedback")], EX)
USR   = ("Users and/affected people", [(1,1,"Trial users"),(3,3,"Use, report"),(4,4,"Told of exit")], EX)

def legend(d, y, items, lines):
    x = 40
    for st, txt, w in items:
        if st: d.rect(x, y - 6, 12, 12, st, 2); d.t(x + 18, y, txt, "lab", "start")
        else: d.t(x, y, txt, "lab", "start")
        x += w
    for i, l in enumerate(lines): d.t(40, y + 20 * (i + 1), l, "lab", "start")
def band(d, y, txt): d.t(40, y, txt, "sec", "start")
def run(d, y, items, step=30):
    for it in items: lane(d, y, *it); y += step
    return y

# ================= Figure A: full version =================
d = D(680, 970, "AI delivery lifecycle: groups involved, working lifecycles, gates and hand-offs",
      "Five delivery stages with four gates and who decides at each. Groups in four panels: direct and decide, deliver (working lifecycles), enterprise checks, and people and adoption. Six numbered hand-offs.")
header(d)
# panels: (top, bottom, fill, stroke); dotted gate lines run down through them so the stages read as columns
PANELS = [(136, 252, "#F3F3F3", "#BBB"), (262, 524, "#FFFFFF", "#444"), (534, 712, "#E6E6E6", "#999"), (722, 840, "#F3F3F3", "#BBB")]
for top, bot, fill, stk in PANELS:
    d.e.append(f'<rect x="32" y="{top}" width="616" height="{bot-top}" rx="5" fill="{fill}" stroke="{stk}" stroke-width="1"/>')
SEGS = [(130, 136)] + [(top + 24, bot) for top, bot, *_ in PANELS] + [(PANELS[i][1], PANELS[i+1][0]) for i in range(3)]  # skip the panel headings
for xg in (250, 346, 442, 538):
    for y1, y2 in SEGS:
        d.e.append(f'<line x1="{xg}" y1="{y1}" x2="{xg}" y2="{y2}" stroke="#9A9A9A" stroke-width="0.7" stroke-dasharray="2 3"/>')
d.badge(274, 100, "1")
band(d, 149, "DIRECT AND DECIDE")
run(d, 160, [BOARD, GOV, OWN])
band(d, 275, "DELIVER: working lifecycles, each with its own owner and rhythm")
ys = {}; y = 288
for name, item, gap in [("DM",DM,4),("DE",DE,4),("DS",DS,12),("MLE",MLE,12),("SW",SW,12),("PLAT",PLAT,4),("QT",QT,0)]:
    lane(d, y, *item); ys[name] = y; y += 26 + gap
d.arr(276, ys["DS"]+27, ys["MLE"]-1)
d.arr(372, ys["DS"]+27, ys["MLE"]-1); d.badge(388, ys["DS"]+32, "3")
d.arr(468, ys["DS"]+27, ys["MLE"]-1); d.badge(484, ys["DS"]+32, "5")
d.arr(564, ys["DS"]+27, ys["MLE"]-1); d.badge(580, ys["DS"]+32, "6")
d.arr(276, ys["MLE"]+27, ys["SW"]-1); d.badge(292, ys["MLE"]+32, "2")
d.arr(372, ys["SW"]+27, ys["PLAT"]-1); d.badge(388, ys["SW"]+32, "4")
band(d, 547, "ENTERPRISE CHECKS AND BALANCES: second and third lines")
run(d, 558, [ARCH, LEG, PROC, RISK, AUD])
band(d, 735, "PEOPLE AND ADOPTION")
run(d, 746, [CHG, UR, USR])
legend(d, 868, [(AI,"AI-specific lifecycle",164),(EX,"Existing lifecycle or role",176),(CK,"Enterprise check",132),(None,"↻ iterative loop",0)],
 ["Gates: G1 confirm scope and risk tier, G2 accept model and design, G3 approve release, G4 review periodically",
  "Who decides: G1 broad group, G2 one accountable technical owner, G3 operational cluster, G4 steering group",
  "Hand-offs: 1 approved idea to build team, 2 model to app team, 3 model to production, 4 release to service,",
  "5 model update in operation, 6 retirement. In a small organisation one person may hold several groups."])
d.save("figure-A-full-delivery-lifecycle")

# ================= Figure C: build and run loop =================
d = D(680, 320, "Build and run infinity loop for an AI system",
      "Figure-eight loop: build loop on the left, run loop on the right, crossing at release and feedback.")
paths = ["M380 150 C360 105 305 82.5 255 82.5","M255 82.5 C205 82.5 160 105 160 150","M160 150 C160 195 205 217.5 255 217.5","M255 217.5 C305 217.5 360 195 380 150",
         "M380 150 C400 105 455 82.5 505 82.5","M505 82.5 C555 82.5 600 105 600 150","M600 150 C600 195 555 217.5 505 217.5","M505 217.5 C455 217.5 400 195 380 150"]
d.e.append('<defs><marker id="ahC" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M1 1L9 5L1 9z" fill="#000"/></marker></defs>')
for i, p in enumerate(paths):
    mk = '' if i in (3, 7) else ' marker-end="url(#ahC)"'
    d.e.append(f'<path d="{p}" fill="none" stroke="#000" stroke-width="1.75"{mk}/>')
d.t(255,64,"Initiate and plan"); d.t(148,150,"Design, develop and train",anchor="end"); d.t(255,238,"Test and evaluate")
d.t(505,64,"Operate"); d.t(612,150,"Monitor",anchor="start"); d.t(505,238,"Update and retrain")
d.rect(203,124,104,52,EX,8); d.t(255,141,"Build loop","title"); d.t(255,159,"model and app")
d.rect(453,124,104,52,EX,8); d.t(505,141,"Run loop","title"); d.t(505,159,"service and model")
d.rect(300,20,160,36,CK,8); d.t(380,32,"Release","title"); d.t(380,47,"gate G3, hand-offs")
d.e.append('<line x1="380" y1="56" x2="380" y2="140" stroke="#555" stroke-width="0.8" stroke-dasharray="3 3"/>')
d.rect(300,262,160,36,CK,8); d.t(380,274,"Feedback","title"); d.t(380,289,"incidents, drift, needs")
d.e.append('<line x1="380" y1="262" x2="380" y2="168" stroke="#555" stroke-width="0.8" stroke-dasharray="3 3"/>')
d.save("figure-C-build-run-loop")

# ================= Figure D: DeLone and McLean model, extended for AI =================
CORE = dict(fill="#D9D9D9", stroke="#000", sw=1.1)
d = D(680, 530, "The DeLone and McLean model extended for AI",
      "Context feeds three quality dimensions, which feed use and satisfaction, then net benefits, with feedback. Unresolved risk blocks release. The model is used at every lifecycle stage.")
def box(x, y, w, h, st, title, sub):
    d.rect(x, y, w, h, st, 6); d.t(x + w/2, y + h*0.36, title, "title"); d.t(x + w/2, y + h*0.70, sub)
box(40, 20, 600, 46, CK, "Context and task fit", "Use case, user role, data readiness")
for x in (130, 340, 550): d.arr(x, 66, 84)
box(40, 86, 180, 54, CORE, "System quality", "Reliability, speed, security")
box(250, 86, 180, 54, CORE, "Information quality", "Accuracy, groundedness")
box(460, 86, 180, 54, CORE, "Service quality", "Support, training, enablement")
for x in (130, 340, 550): d.arr(x, 140, 158)
box(40, 160, 600, 54, CK, "Trust, safety and risk", "Red teaming, compliance, data exposure. Unresolved risk blocks release at any gate.")
for x in (180, 500): d.arr(x, 214, 232)
box(40, 234, 280, 54, CORE, "Use and intention to use", "Depth of use, not only how often")
box(360, 234, 280, 54, CORE, "User satisfaction", "Surveys, trust, feedback")
d.e.append('<line x1="338" y1="261" x2="323" y2="261" stroke="#000" stroke-width="1" marker-end="url(#ah)"/><line x1="342" y1="261" x2="357" y2="261" stroke="#000" stroke-width="1" marker-end="url(#ah)"/>')
for x in (180, 500): d.arr(x, 288, 306)
box(40, 308, 600, 54, CORE, "Net benefits", "Value minus cost and harm, measured against a baseline")
d.e.append('<path d="M640 335 L662 335 L662 261 L643 261" fill="none" stroke="#555" stroke-width="1.2" stroke-dasharray="2 4" marker-end="url(#ah)"/>')
d.e.append('<path d="M40 335 L18 335 L18 261 L37 261" fill="none" stroke="#555" stroke-width="1.2" stroke-dasharray="2 4" marker-end="url(#ah)"/>')
d.t(40, 390, "Used at each lifecycle stage", "sec", "start")
stg = [("Initiate", "Measures, baseline"), ("Design", "Thresholds, testing"), ("Deploy", "Evidence at G3"), ("Operate", "Track, re-run checks"), ("Decommission", "Review benefits")]
for i, (a, b) in enumerate(stg):
    x = 40 + i * 122
    d.rect(x, 404, 112, 50, HD, 3); d.t(x + 56, 421, a, "title", sz=10.5 if len(a) > 16 else 11); d.t(x + 56, 438, b, "sub", sz=10)
d.rect(40, 485, 22, 14, CORE, 4); d.t(70, 492, "DeLone and McLean dimension", "lab", "start")
d.rect(250, 485, 22, 14, CK, 4); d.t(280, 492, "Added for AI", "lab", "start")
d.e.append('<line x1="390" y1="492" x2="416" y2="492" stroke="#555" stroke-width="1.2" stroke-dasharray="2 4" marker-end="url(#ah)"/>'); d.t(424, 492, "Feedback to use and satisfaction", "lab", "start")
d.save("figure-D-evidence-scorecard")

# ================= Figure E: shorter version of Figure D for the concise guide (no lifecycle strip) =================
CORE = dict(fill="#D9D9D9", stroke="#000", sw=1.1)
d = D(680, 420, "The DeLone and McLean model extended for AI",
      "Context feeds three quality dimensions, which feed use and satisfaction, then net benefits, with feedback. Unresolved risk blocks release.")
def box(x, y, w, h, st, title, sub):
    d.rect(x, y, w, h, st, 6); d.t(x + w/2, y + h*0.36, title, "title"); d.t(x + w/2, y + h*0.70, sub)
box(40, 20, 600, 46, CK, "Context and task fit", "Use case, user role, data readiness")
for x in (130, 340, 550): d.arr(x, 66, 84)
box(40, 86, 180, 54, CORE, "System quality", "Reliability, speed, security")
box(250, 86, 180, 54, CORE, "Information quality", "Accuracy, groundedness")
box(460, 86, 180, 54, CORE, "Service quality", "Support, training, enablement")
for x in (130, 340, 550): d.arr(x, 140, 158)
box(40, 160, 600, 54, CK, "Trust, safety and risk", "Red teaming, compliance, data exposure. Unresolved risk blocks release at any gate.")
for x in (180, 500): d.arr(x, 214, 232)
box(40, 234, 280, 54, CORE, "Use and intention to use", "Depth of use, not only how often")
box(360, 234, 280, 54, CORE, "User satisfaction", "Surveys, trust, feedback")
d.e.append('<line x1="338" y1="261" x2="323" y2="261" stroke="#000" stroke-width="1" marker-end="url(#ah)"/><line x1="342" y1="261" x2="357" y2="261" stroke="#000" stroke-width="1" marker-end="url(#ah)"/>')
for x in (180, 500): d.arr(x, 288, 306)
box(40, 308, 600, 54, CORE, "Net benefits", "Value minus cost and harm, measured against a baseline")
d.e.append('<path d="M640 335 L662 335 L662 261 L643 261" fill="none" stroke="#555" stroke-width="1.2" stroke-dasharray="2 4" marker-end="url(#ah)"/>')
d.e.append('<path d="M40 335 L18 335 L18 261 L37 261" fill="none" stroke="#555" stroke-width="1.2" stroke-dasharray="2 4" marker-end="url(#ah)"/>')
d.rect(40, 390, 22, 14, CORE, 4); d.t(70, 397, "DeLone and McLean dimension", "lab", "start")
d.rect(250, 390, 22, 14, CK, 4); d.t(280, 397, "Added for AI", "lab", "start")
d.e.append('<line x1="390" y1="397" x2="416" y2="397" stroke="#555" stroke-width="1.2" stroke-dasharray="2 4" marker-end="url(#ah)"/>'); d.t(424, 397, "Feedback to use and satisfaction", "lab", "start")
d.save("figure-E-evidence-model-short")
print("wrote SVGs to", OUT)

# ================= Figure F: shorter delivery lifecycle for the practical guide =================
BOARD_S = ("Sponsor, board,/governance group", [(0,0,"Policy, review"),(1,1,"Advise teams"),(2,2,"Go/no-go by risk"),(3,3,"Incident review")], EX)
DS_S  = ("Data and models", [(0,0,"Proposal, data"),(1,1,"Model loop ↻"),(2,2,"Interface, metrics"),(3,3,"Model updates ↻"),(4,4,"Retire model")], AI)
SW_S  = ("Software and/operations", [(0,0,"Fit with systems"),(1,1,"Sprints ↻"),(2,2,"Release, test"),(3,3,"Run, support ↻"),(4,4,"Shut down")], EX)
LEG_S = ("Legal, data/protection, supply", [(0,0,"DPIA, supplier"),(1,1,"DPIA update"),(2,2,"Disclosures"),(3,3,"Purpose review"),(4,4,"Data, exit terms")], CK)
RISK_S = ("Assurance, risk/and audit", [(0,0,"Risk tier, scope"),(1,1,"Model review"),(2,2,"Pre-live check"),(3,3,"Sampling, audit"),(4,4,"Close risks")], CK)
CHG_S = ("Change, users/and service", [(0,0,"Case for change"),(1,1,"Training, trials"),(2,2,"Readiness check"),(3,3,"Support, feedback"),(4,4,"Explain exit")], EX)
PANELS_F = [("DIRECT AND DECIDE", [BOARD_S, OWN], [0, 0], "#F3F3F3", "#BBB"),
            ("DELIVER: working lifecycles, each with its own owner", [DM, DS_S, SW_S, QT], [4, 12, 12, 0], "#FFFFFF", "#444"),
            ("ENTERPRISE CHECKS AND BALANCES", [ARCH, LEG_S, RISK_S], [4, 4, 0], "#E6E6E6", "#999"),
            ("PEOPLE AND ADOPTION", [CHG_S], [0], "#F3F3F3", "#BBB")]
layout = []; y = 136
for title, lanes, gaps, fill, stk in PANELS_F:
    top = y; ly = top + 24; ys_ = []
    for g in gaps:
        ys_.append(ly); ly += 26 + 4 + g
    bottom = ys_[-1] + 26 + 6
    layout.append((top, bottom, title, lanes, ys_, fill, stk)); y = bottom + 10
H_F = y + 20 + 20 * 4 + 14
d = D(680, H_F, "AI delivery lifecycle (short): groups involved, gates and hand-offs",
      "Five delivery stages with four gates and who decides at each. Groups in four panels: direct and decide, deliver, enterprise checks, and people and adoption. Three numbered hand-offs.")
header(d)
for top, bottom, title, lanes, ys_, fill, stk in layout:
    d.e.append(f'<rect x="32" y="{top}" width="616" height="{bottom-top}" rx="5" fill="{fill}" stroke="{stk}" stroke-width="1"/>')
SEGS_F = [(130, 136)] + [(t + 24, b) for t, b, *_ in layout] + [(layout[i][1], layout[i+1][0]) for i in range(len(layout) - 1)]
for xg in (250, 346, 442, 538):
    for y1, y2 in SEGS_F:
        d.e.append(f'<line x1="{xg}" y1="{y1}" x2="{xg}" y2="{y2}" stroke="#9A9A9A" stroke-width="0.7" stroke-dasharray="2 3"/>')
d.badge(274, 100, "1")
yy = {}
for top, bottom, title, lanes, ys_, fill, stk in layout:
    band(d, top + 13, title)
    for lane_def, ly in zip(lanes, ys_):
        lane(d, ly, *lane_def); yy[lane_def[0]] = ly
ds, sw = yy["Data and models"], yy["Software and/operations"]
d.arr(276, ds + 27, sw - 1); d.badge(292, ds + 32, "2")
d.arr(468, ds + 27, sw - 1); d.badge(484, ds + 32, "3")
ly0 = layout[-1][1] + 28
legend(d, ly0, [(AI, "AI-specific lifecycle", 164), (EX, "Existing lifecycle or role", 176), (CK, "Enterprise check", 132), (None, "↻ iterative loop", 0)],
 ["Gates: G1 confirm scope and risk tier, G2 accept model and design, G3 approve release, G4 review periodically",
  "Who decides: G1 broad group, G2 one accountable technical owner, G3 operational cluster, G4 steering group",
  "Hand-offs: 1 approved idea to build team, 2 model to application team, 3 model to production",
  "In a small organisation one person may hold several groups."])
d.save("figure-F-short-delivery-lifecycle")
