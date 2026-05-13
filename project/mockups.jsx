/* Hearthpad product UI mockups, built as static HTML. Used in the hero and the
   feature tabs. Each mockup sits inside a .pwin (window chrome). */

const mockupStyles = {
  root: { fontFamily: "var(--sans)", fontSize: 13, color: "var(--fg)" },
  sectionLabel: {
    fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.12em",
    textTransform: "uppercase", color: "var(--muted)",
  },
  divider: { height: 1, background: "var(--line)", margin: "12px 0" },
  initialAv: {
    width: 24, height: 24, borderRadius: "50%",
    display: "grid", placeItems: "center",
    color: "#fff", fontSize: 11, fontWeight: 500,
    fontFamily: "var(--sans)",
  },
};

const Av = ({ children, bg = "#C4541A", size = 24, style }) => (
  <div style={{ ...mockupStyles.initialAv, width: size, height: size, background: bg, fontSize: size * 0.42, ...style }}>
    {children}
  </div>
);

const Pill = ({ children, color = "var(--accent)", bg = "var(--surface)", style }) => (
  <span className="ui-pill" style={{ background: bg, color, ...style }}>
    <span className="dot" style={{ background: color }}></span>
    {children}
  </span>
);

/* ---------- HERO mockup ---------- *
   A "today" snapshot of the Hearthpad dashboard: greeting, three KPI tiles,
   current project with progress, and an inbox preview. */
const HeroMockup = () => (
  <div className="pwin" style={{ width: "100%" }}>
    <div className="pwin-chrome">
      <span className="pwin-dot"></span>
      <span className="pwin-dot"></span>
      <span className="pwin-dot"></span>
      <span className="pwin-title">hearthpad / studio</span>
    </div>
    <div className="pwin-body" style={{ padding: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div>
          <div style={mockupStyles.sectionLabel}>Tuesday · 14 May</div>
          <div style={{ fontFamily: "var(--serif)", fontSize: 24, letterSpacing: "-0.01em", marginTop: 4 }}>
            Good morning, Mara.
          </div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <Pill bg="rgba(196,84,26,0.10)" color="var(--accent)">3 due</Pill>
          <Pill bg="rgba(92,122,101,0.12)" color="var(--sage)">on track</Pill>
        </div>
      </div>

      {/* KPI tiles */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 14 }}>
        {[
          { l: "Outstanding", v: "€4,820", s: "2 invoices" },
          { l: "This month", v: "€11,250", s: "+18% vs Apr" },
          { l: "Hours billed", v: "62.5", s: "of 80 planned" },
        ].map((t, i) => (
          <div key={i} style={{
            background: "var(--surface)", borderRadius: 10, padding: "12px 13px",
            border: "1px solid var(--line)",
          }}>
            <div style={{ ...mockupStyles.sectionLabel, fontSize: 9 }}>{t.l}</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 22, marginTop: 4, letterSpacing: "-0.01em" }}>{t.v}</div>
            <div style={{ color: "var(--muted)", fontSize: 11, marginTop: 2 }}>{t.s}</div>
          </div>
        ))}
      </div>

      {/* Active project row */}
      <div style={{
        background: "var(--bg)", border: "1px solid var(--line)",
        borderRadius: 10, padding: "14px 14px", marginBottom: 10,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontWeight: 500, fontSize: 13.5 }}>Brand refresh — Lumen Coffee</div>
            <div style={{ color: "var(--muted)", fontSize: 11.5, marginTop: 2 }}>
              Due in 6 days · 4 of 7 tasks done
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Av bg="#C4541A" size={22}>M</Av>
            <Av bg="#5C7A65" size={22} style={{ marginLeft: -6 }}>L</Av>
            <Av bg="#8A6F5E" size={22} style={{ marginLeft: -6 }}>T</Av>
          </div>
        </div>
        {/* progress bar */}
        <div style={{ height: 6, background: "var(--surface-2)", borderRadius: 999, overflow: "hidden" }}>
          <div style={{ width: "57%", height: "100%", background: "var(--accent)" }}></div>
        </div>
      </div>

      {/* Inbox preview */}
      <div style={{ background: "var(--surface)", borderRadius: 10, padding: "10px 14px" }}>
        {[
          { who: "Lumen Coffee", what: "Approved the type direction →", when: "9:42", color: "#5C7A65" },
          { who: "Studio Hex", what: "Replied to invoice #0148", when: "yest.", color: "#C4541A" },
        ].map((m, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "8px 0", borderTop: i ? "1px solid var(--line)" : "none",
          }}>
            <Av bg={m.color} size={22}>{m.who[0]}</Av>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12.5 }}>
                <span style={{ fontWeight: 500 }}>{m.who}</span>
                <span style={{ color: "var(--muted)" }}> · {m.what}</span>
              </div>
            </div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)" }}>{m.when}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ---------- PROPOSALS mockup ---------- */
const ProposalsMockup = () => (
  <div className="pwin">
    <div className="pwin-chrome">
      <span className="pwin-dot"></span><span className="pwin-dot"></span><span className="pwin-dot"></span>
      <span className="pwin-title">proposals / Lumen Coffee — Brand refresh</span>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", minHeight: 360 }}>
      {/* Left: live proposal preview */}
      <div style={{ padding: 24, borderRight: "1px solid var(--line)", background: "var(--bg)" }}>
        <div style={{ ...mockupStyles.sectionLabel }}>Proposal · v3</div>
        <div style={{ fontFamily: "var(--serif)", fontSize: 26, lineHeight: 1.1, marginTop: 6, letterSpacing: "-0.01em" }}>
          A new visual identity for Lumen Coffee.
        </div>
        <div style={{ color: "var(--muted)", fontSize: 12, marginTop: 10, lineHeight: 1.5 }}>
          Prepared for Linnea Brandt · 14 May 2026<br />
          From Mara Halloran, Halloran &amp; Co.
        </div>
        <div style={{ height: 1, background: "var(--line)", margin: "16px 0" }}></div>
        <div style={{ fontFamily: "var(--serif)", fontSize: 14, color: "var(--muted)", marginBottom: 4 }}>01 — Scope</div>
        <div style={{ fontSize: 12.5, color: "var(--fg)", lineHeight: 1.55 }}>
          Wordmark, secondary marks, packaging system for two SKUs, and a small site refresh.
        </div>
        <div style={{ fontFamily: "var(--serif)", fontSize: 14, color: "var(--muted)", margin: "14px 0 4px" }}>02 — Investment</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div style={{ fontFamily: "var(--serif)", fontSize: 28, letterSpacing: "-0.01em" }}>€8,400</div>
          <div style={{ fontSize: 11, color: "var(--muted)" }}>50% on signature · 50% on delivery</div>
        </div>
      </div>
      {/* Right: live activity */}
      <div style={{ padding: 20, background: "var(--surface)" }}>
        <div style={mockupStyles.sectionLabel}>Live activity</div>
        <div style={{ marginTop: 10, display: "grid", gap: 10 }}>
          {[
            { t: "Just now", who: "Linnea Brandt", what: "opened the proposal", strong: true },
            { t: "2 min ago", who: "Linnea Brandt", what: "viewed “02 — Investment” for 1m 14s" },
            { t: "Yesterday", who: "You", what: "sent version 3" },
            { t: "Mon 12 May", who: "Linnea", what: "left a comment on scope" },
          ].map((e, i) => (
            <div key={i} style={{
              display: "flex", gap: 10, alignItems: "flex-start",
              padding: 10, background: e.strong ? "var(--bg)" : "transparent",
              border: e.strong ? "1px solid var(--accent)" : "1px solid transparent",
              borderRadius: 8,
            }}>
              <div style={{
                width: 8, height: 8, borderRadius: "50%",
                background: e.strong ? "var(--accent)" : "var(--line-strong)",
                marginTop: 6, flexShrink: 0,
              }}></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12.5, lineHeight: 1.4 }}>
                  <strong style={{ fontWeight: 500 }}>{e.who}</strong>{" "}
                  <span style={{ color: "var(--muted)" }}>{e.what}</span>
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)", marginTop: 2 }}>{e.t}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{
          marginTop: 16, padding: "10px 12px",
          background: "rgba(196,84,26,0.08)", border: "1px solid rgba(196,84,26,0.25)",
          borderRadius: 8, fontSize: 11.5, color: "var(--accent-deep, #A8430F)",
          fontFamily: "var(--sans)",
        }}>
          <strong style={{ fontWeight: 600 }}>Notifications on.</strong> We'll ping you the moment Linnea signs.
        </div>
      </div>
    </div>
  </div>
);

/* ---------- PROJECTS mockup ---------- */
const ProjectsMockup = () => {
  const rows = [
    { name: "Discovery call",      assignee: "M", color: "#C4541A", done: true,  due: "Apr 22" },
    { name: "Moodboards (3 dirs)", assignee: "M", color: "#C4541A", done: true,  due: "Apr 28" },
    { name: "Wordmark v1",         assignee: "L", color: "#5C7A65", done: true,  due: "May 04" },
    { name: "Internal review",     assignee: "T", color: "#8A6F5E", done: true,  due: "May 07" },
    { name: "Client review v2",    assignee: "M", color: "#C4541A", done: false, due: "May 15", today: true },
    { name: "Packaging — Filter",  assignee: "L", color: "#5C7A65", done: false, due: "May 20" },
    { name: "Packaging — Espresso",assignee: "L", color: "#5C7A65", done: false, due: "May 23" },
  ];
  return (
    <div className="pwin">
      <div className="pwin-chrome">
        <span className="pwin-dot"></span><span className="pwin-dot"></span><span className="pwin-dot"></span>
        <span className="pwin-title">projects / Lumen Coffee — Brand refresh</span>
      </div>
      <div style={{ padding: 22 }}>
        {/* Timeline */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
            <div style={mockupStyles.sectionLabel}>Timeline · May</div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)" }}>57% complete</div>
          </div>
          <div style={{ position: "relative", height: 56, background: "var(--surface)", borderRadius: 8, padding: 8 }}>
            {/* week labels */}
            <div style={{
              position: "absolute", top: 6, left: 0, right: 0,
              display: "flex", justifyContent: "space-between",
              padding: "0 12px", fontFamily: "var(--mono)", fontSize: 9, color: "var(--muted)",
            }}>
              <span>W18</span><span>W19</span><span>W20</span><span>W21</span><span>W22</span>
            </div>
            {/* bars */}
            <div style={{ position: "absolute", left: 12, right: 12, top: 26, height: 22 }}>
              <div style={{
                position: "absolute", left: "0%", width: "44%", height: 10, top: 0,
                background: "var(--sage)", borderRadius: 4, opacity: 0.9,
              }}></div>
              <div style={{
                position: "absolute", left: "40%", width: "32%", height: 10, top: 0,
                background: "var(--accent)", borderRadius: 4,
              }}></div>
              <div style={{
                position: "absolute", left: "68%", width: "28%", height: 10, top: 0,
                background: "var(--surface-2)", borderRadius: 4, border: "1px dashed var(--line-strong)",
              }}></div>
              {/* today marker */}
              <div style={{
                position: "absolute", left: "55%", top: -6, bottom: -6,
                width: 2, background: "var(--fg)", borderRadius: 2,
              }}></div>
              <div style={{
                position: "absolute", left: "calc(55% - 18px)", top: -18,
                fontFamily: "var(--mono)", fontSize: 9, color: "var(--fg)",
              }}>TODAY</div>
            </div>
          </div>
        </div>

        {/* Task list */}
        <div style={mockupStyles.sectionLabel}>Tasks</div>
        <div style={{ marginTop: 8, border: "1px solid var(--line)", borderRadius: 10, overflow: "hidden" }}>
          {rows.map((r, i) => (
            <div key={i} style={{
              display: "grid",
              gridTemplateColumns: "20px 1fr auto auto",
              gap: 12, alignItems: "center",
              padding: "11px 14px",
              background: r.today ? "rgba(196,84,26,0.06)" : "var(--bg)",
              borderTop: i ? "1px solid var(--line)" : "none",
            }}>
              <div style={{
                width: 16, height: 16, borderRadius: 4,
                border: r.done ? "none" : "1.5px solid var(--line-strong)",
                background: r.done ? "var(--sage)" : "transparent",
                display: "grid", placeItems: "center",
                color: "#fff", fontSize: 11,
              }}>{r.done && "✓"}</div>
              <div style={{
                fontSize: 13,
                textDecoration: r.done ? "line-through" : "none",
                color: r.done ? "var(--muted)" : "var(--fg)",
              }}>{r.name}</div>
              <Av bg={r.color} size={20}>{r.assignee}</Av>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: r.today ? "var(--accent)" : "var(--muted)", minWidth: 50, textAlign: "right" }}>
                {r.due}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------- INVOICES mockup ---------- */
const InvoicesMockup = () => {
  const invs = [
    { n: "#0151", c: "Lumen Coffee",   amt: "€4,200", s: "Sent",    sc: "#C4541A", days: "3d ago" },
    { n: "#0150", c: "Studio Hex",     amt: "€1,820", s: "Paid",    sc: "#5C7A65", days: "1w ago" },
    { n: "#0149", c: "Aperture Films", amt: "€2,400", s: "Overdue", sc: "#B4502A", days: "32d", warn: true },
    { n: "#0148", c: "Field Notes Co", amt: "€  680", s: "Paid",    sc: "#5C7A65", days: "2w ago" },
    { n: "#0147", c: "Marrow Brewing", amt: "€3,150", s: "Draft",   sc: "#8A6F5E", days: "—" },
  ];
  return (
    <div className="pwin">
      <div className="pwin-chrome">
        <span className="pwin-dot"></span><span className="pwin-dot"></span><span className="pwin-dot"></span>
        <span className="pwin-title">invoices / 2026</span>
      </div>
      <div style={{ padding: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 14 }}>
          <div>
            <div style={mockupStyles.sectionLabel}>Outstanding</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 34, letterSpacing: "-0.015em", marginTop: 4 }}>€7,420</div>
            <div style={{ color: "var(--muted)", fontSize: 11.5, marginTop: 2 }}>3 invoices · avg paid in 11 days</div>
          </div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "8px 14px", borderRadius: 999,
            background: "var(--fg)", color: "var(--bg)", fontSize: 12, fontWeight: 500,
          }}>+ New invoice</div>
        </div>

        <div style={{ border: "1px solid var(--line)", borderRadius: 10, overflow: "hidden" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "0.5fr 1.4fr 0.8fr 0.7fr 0.6fr",
            padding: "10px 14px", background: "var(--surface)",
            fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)",
            letterSpacing: "0.08em", textTransform: "uppercase",
          }}>
            <div>#</div><div>Client</div><div>Amount</div><div>Status</div><div style={{ textAlign: "right" }}>Sent</div>
          </div>
          {invs.map((r, i) => (
            <div key={i} style={{
              display: "grid",
              gridTemplateColumns: "0.5fr 1.4fr 0.8fr 0.7fr 0.6fr",
              padding: "12px 14px", alignItems: "center",
              borderTop: "1px solid var(--line)",
              background: "var(--bg)",
              fontSize: 13,
            }}>
              <div style={{ fontFamily: "var(--mono)", color: "var(--muted)" }}>{r.n}</div>
              <div style={{ fontWeight: 500 }}>{r.c}</div>
              <div style={{ fontFamily: "var(--mono)" }}>{r.amt}</div>
              <div>
                <Pill bg={`color-mix(in oklab, ${r.sc} 14%, var(--bg))`} color={r.sc}>{r.s}</Pill>
              </div>
              <div style={{
                textAlign: "right", fontFamily: "var(--mono)", fontSize: 10,
                color: r.warn ? "var(--accent)" : "var(--muted)",
              }}>{r.days}</div>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: 14, padding: "12px 14px",
          background: "var(--surface)", borderRadius: 10,
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
        }}>
          <div style={{ fontSize: 12.5, color: "var(--fg)" }}>
            <strong style={{ fontWeight: 500 }}>Auto-nudge is on.</strong>{" "}
            <span style={{ color: "var(--muted)" }}>Aperture Films will get a polite reminder Thursday at 9am.</span>
          </div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)" }}>Edit tone →</div>
        </div>
      </div>
    </div>
  );
};

/* ---------- CLIENT PORTAL mockup ---------- */
const PortalMockup = () => (
  <div className="pwin">
    <div className="pwin-chrome">
      <span className="pwin-dot"></span><span className="pwin-dot"></span><span className="pwin-dot"></span>
      <span className="pwin-title">lumen.hearthpad.co / shared with Linnea Brandt</span>
    </div>
    <div style={{ padding: 0, background: "#F5EFE5" }}>
      {/* Branded banner */}
      <div style={{
        padding: "22px 26px",
        borderBottom: "1px solid var(--line)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: "var(--fg)", color: "var(--bg)",
            display: "grid", placeItems: "center",
            fontFamily: "var(--serif)", fontSize: 18,
          }}>H</div>
          <div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 18, letterSpacing: "-0.005em" }}>
              Halloran &amp; Co.
            </div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)", letterSpacing: "0.08em" }}>
              FOR LUMEN COFFEE · BRAND REFRESH
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Av bg="#C4541A" size={26}>M</Av>
          <Av bg="#5C7A65" size={26} style={{ marginLeft: -8 }}>L</Av>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: 24, display: "grid", gap: 14 }}>
        {[
          { t: "Proposal", s: "Signed · 2 May", state: "done" },
          { t: "Moodboards", s: "3 directions to review", state: "active", count: "3" },
          { t: "Wordmark v2", s: "Awaiting your feedback", state: "active", count: "1" },
          { t: "Invoice #0151", s: "Due 28 May · €4,200", state: "info" },
        ].map((c, i) => (
          <div key={i} style={{
            background: "var(--bg)",
            border: "1px solid var(--line)",
            borderRadius: 12,
            padding: "16px 18px",
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{
                width: 34, height: 34, borderRadius: 8,
                background: c.state === "done" ? "var(--sage)"
                           : c.state === "active" ? "var(--accent)" : "var(--surface)",
                color: c.state === "info" ? "var(--muted)" : "#fff",
                display: "grid", placeItems: "center", fontSize: 13, fontWeight: 500,
                fontFamily: "var(--mono)",
              }}>
                {c.state === "done" ? "✓" : c.count || "i"}
              </div>
              <div>
                <div style={{ fontFamily: "var(--serif)", fontSize: 18, letterSpacing: "-0.005em" }}>{c.t}</div>
                <div style={{ color: "var(--muted)", fontSize: 12, marginTop: 2 }}>{c.s}</div>
              </div>
            </div>
            <div style={{
              fontSize: 12, fontFamily: "var(--mono)",
              color: c.state === "active" ? "var(--accent)" : "var(--muted)",
              letterSpacing: "0.04em",
            }}>
              {c.state === "done" ? "VIEW" : c.state === "active" ? "OPEN →" : "DETAILS"}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        padding: "14px 24px 24px",
        fontFamily: "var(--mono)", fontSize: 10,
        color: "var(--muted)", letterSpacing: "0.06em",
        textAlign: "center",
      }}>
        SHARED VIA HEARTHPAD · NO LOGIN REQUIRED
      </div>
    </div>
  </div>
);

Object.assign(window, {
  HeroMockup, ProposalsMockup, ProjectsMockup, InvoicesMockup, PortalMockup,
  Av, Pill,
});
