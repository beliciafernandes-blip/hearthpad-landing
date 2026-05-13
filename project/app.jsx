/* Hearthpad landing page — main app */
const { useState, useEffect, useRef } = React;

/* ---------------- NAV ---------------- */
const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={"nav" + (scrolled ? " scrolled" : "")} data-screen-label="01 Nav">
      <div className="wrap nav-inner">
        <a href="#top" className="logo">
          <span className="logo-mark">H</span>
          <span>Hearthpad</span>
        </a>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#templates">Templates</a>
          <a href="#blog">Blog</a>
        </div>
        <div className="nav-cta">
          <a className="sign-in" href="#signin">Sign in</a>
          <a className="btn btn-primary btn-sm" href="#start">
            Start free
            <svg className="arrow-i" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7.5 3.5 11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </nav>);

};

/* ---------------- HERO ---------------- */
const Hero = ({ showNote }) =>
<section className="hero" id="top" data-screen-label="02 Hero">
    <div className="grain"></div>
    <div className="wrap">
      <div className="hero-grid">
        <div>
          <div className="eyebrow">For independent creatives</div>
          <h1 className="hero-h">
            Your freelance business, <em>finally</em> in one place.
          </h1>
          <p className="hero-sub">Hearthpad keeps your proposals, invoices, projects, and client messages together, so you stop losing things and start looking like a pro.


        </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#start">
              Start for free
              <svg className="arrow-i" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M7.5 3.5 11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a className="btn btn-ghost" href="#demo">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2" />
                <path d="M5.5 4.5v5l4-2.5-4-2.5z" fill="currentColor" />
              </svg>
              See a demo
            </a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack">
              <div className="av" style={{ background: "#C4541A" }}>MR</div>
              <div className="av" style={{ background: "#5C7A65" }}>JL</div>
              <div className="av" style={{ background: "#8A6F5E" }}>SN</div>
            </div>
            <span>Used by <strong style={{ color: "var(--fg)", fontWeight: 500 }}>3,800+</strong> independent creatives</span>
          </div>
        </div>

        <div className="hero-mock">
          <HeroMockup />
          {showNote &&
        <div className="stickynote">
              Don't forget, Linnea wants the espresso label by Friday.
              <span className="small">— Note to self</span>
            </div>
        }
        </div>
      </div>
    </div>
  </section>;


/* ---------------- LOGO STRIP ---------------- */
const Logos = () =>
<section className="logos" data-screen-label="03 Logo strip">
    <div className="wrap logos-inner">
      <div className="logos-label">Trusted by creatives working with —</div>
      <div className="logos-row">
        <span className="l l-1">Marrow &amp; Oak</span>
        <span className="l l-2">FIELDNOTES</span>
        <span className="l l-3">Lumen Coffee</span>
        <span className="l l-4">Aperture Films</span>
        <span className="l l-5">studio/hex</span>
        <span className="l l-6">North &amp; Wren</span>
      </div>
    </div>
  </section>;


/* ---------------- PROBLEM ---------------- */
const ProblemIcon = ({ kind }) => {
  if (kind === "files") return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M5 6h6l2 2h6v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7 13h10M7 16h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>);

  if (kind === "mail") return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="m3.5 7.5 8.5 6 8.5-6" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>);

  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>);

};

const Problem = () =>
<section className="problem" data-screen-label="04 Problem">
    <div className="wrap">
      <div className="problem-head">
        <div className="eyebrow">The truth about freelancing</div>
        <h2 className="serif">You didn't go freelance to spend Sundays <em>chasing PDFs.</em></h2>
      </div>
      <div className="problem-grid">
        <div className="problem-card">
          <div className="problem-icon"><ProblemIcon kind="files" /></div>
          <h3>The invoice spreadsheet graveyard</h3>
          <p>You have six versions of the same file and you're not sure which one you sent.</p>
        </div>
        <div className="problem-card">
          <div className="problem-icon"><ProblemIcon kind="mail" /></div>
          <h3>The "just checking in" email</h3>
          <p>Clients going quiet is stressful. Following up manually is worse.</p>
        </div>
        <div className="problem-card">
          <div className="problem-icon"><ProblemIcon kind="clock" /></div>
          <h3>The project that somehow lost money</h3>
          <p>You quoted three hours. It took nine. You have no idea where it went.</p>
        </div>
      </div>
    </div>
  </section>;


/* ---------------- FEATURES (tabbed) ---------------- */
const FEATURE_TABS = [
{
  id: "proposals",
  label: "Proposals",
  title: "Beautiful proposals in minutes, signed in days.",
  desc: "Send beautiful proposals in minutes. Get notified the second they're opened.",
  bullets: [
  "Reusable templates with your branding baked in",
  "Live read receipts — see what they actually looked at",
  "Inline e-signature, no PDF download dance"],

  mockup: () => <ProposalsMockup />
},
{
  id: "projects",
  label: "Projects",
  title: "Visual timeline. Task checklist. Calm.",
  desc: "Visual timeline. Task checklist. No more wondering what's next.",
  bullets: [
  "Drag-friendly timeline that doesn't pretend to be Gantt",
  "Per-task time tracking, on by default if you want it",
  "A clear answer to “what should I do next”"],

  mockup: () => <ProjectsMockup />
},
{
  id: "invoices",
  label: "Invoices",
  title: "One click from proposal to invoice.",
  desc: "One click from proposal to invoice. Chase automatically, politely.",
  bullets: [
  "Auto-convert from signed proposal — no copy-paste",
  "Polite reminder sequences you actually approve of",
  "Stripe &amp; PayPal payouts, multi-currency, VAT-aware"],

  mockup: () => <InvoicesMockup />
},
{
  id: "portal",
  label: "Client Portal",
  title: "One link. Everything they need. Nothing they don't.",
  desc: "Give clients one link. They see what they need, nothing they don't.",
  bullets: [
  "White-labelled with your name and your colours",
  "No login required — clients open and reply",
  "Files, invoices, status, in one calm view"],

  mockup: () => <PortalMockup />
}];


const Features = () => {
  const [active, setActive] = useState("proposals");
  const t = FEATURE_TABS.find((x) => x.id === active);
  return (
    <section className="features" id="features" data-screen-label="05 Features">
      <div className="wrap">
        <div className="features-head">
          <div>
            <div className="eyebrow">What you actually get</div>
            <h2 className="serif">Four tools that act like <em>one</em>.</h2>
          </div>
          <p>Built so the next step is always one click away — not three apps and a Google search.</p>
        </div>

        <div className="tabs" role="tablist">
          {FEATURE_TABS.map((tab) =>
          <button
            key={tab.id}
            className={"tab" + (tab.id === active ? " active" : "")}
            onClick={() => setActive(tab.id)}
            role="tab"
            aria-selected={tab.id === active}>
            
              {tab.label}
            </button>
          )}
        </div>

        <div className="tab-panel">
          <div className="tab-copy">
            <div className="eyebrow">0{FEATURE_TABS.findIndex((x) => x.id === active) + 1} / 04</div>
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
            <ul className="tab-bullets">
              {t.bullets.map((b, i) => <li key={i} dangerouslySetInnerHTML={{ __html: b }} />)}
            </ul>
          </div>
          <div>
            {t.mockup()}
          </div>
        </div>
      </div>
    </section>);

};

/* ---------------- TESTIMONIALS ---------------- */
const TESTIMONIALS = [
{
  q: "I invoiced €4k in ten minutes on my phone, on a Saturday, from a park bench. That is not normal.",
  name: "Mara Halloran",
  role: "Brand designer, Dublin",
  av: "M", bg: "#C4541A"
},
{
  q: "I stopped using three apps and a spreadsheet. My accountant noticed before my partner did.",
  name: "Jonas Lindqvist",
  role: "Illustrator, Stockholm",
  av: "J", bg: "#5C7A65"
},
{
  q: "The reminder emails are weirdly polite. I haven't had to write a 'just following up' in four months.",
  name: "Saskia Neelam",
  role: "Copywriter, Lisbon",
  av: "S", bg: "#8A6F5E"
}];


const Testimonials = () =>
<section className="testim" data-screen-label="06 Testimonials">
    <div className="wrap">
      <div className="testim-head">
        <div className="eyebrow">Real freelancers, real receipts</div>
        <h2 className="serif">No five-star ratings. <em>Just sentences we didn't write.</em></h2>
      </div>
      <div className="testim-grid">
        {TESTIMONIALS.map((t, i) =>
      <div className="testim-card" key={i}>
            <p className="q">{t.q}</p>
            <div className="testim-foot">
              <div className="av" style={{ background: t.bg }}>{t.av}</div>
              <div>
                <div className="name">{t.name}</div>
                <div className="role">{t.role}</div>
              </div>
            </div>
          </div>
      )}
      </div>
    </div>
  </section>;


/* ---------------- PRICING ---------------- */
const Pricing = () => {
  const [yearly, setYearly] = useState(false);
  return (
    <section className="pricing" id="pricing" data-screen-label="07 Pricing">
      <div className="wrap">
        <div className="pricing-head">
          <div className="eyebrow">Pricing, finally legible</div>
          <h2 className="serif">Two tiers. <em>That's the whole page.</em></h2>
          <p>Start free for as long as you like. Upgrade when the work outgrows the limits, not before.</p>

          <div style={{
            marginTop: 24,
            display: "inline-flex", alignItems: "center", gap: 4,
            background: "var(--bg)", border: "1px solid var(--line)",
            borderRadius: 999, padding: 4
          }}>
            <button
              onClick={() => setYearly(false)}
              style={{
                padding: "8px 16px", borderRadius: 999, fontSize: 13.5,
                background: !yearly ? "var(--fg)" : "transparent",
                color: !yearly ? "var(--bg)" : "var(--muted)",
                transition: "background .2s, color .2s"
              }}>
              Monthly</button>
            <button
              onClick={() => setYearly(true)}
              style={{
                padding: "8px 16px", borderRadius: 999, fontSize: 13.5,
                background: yearly ? "var(--fg)" : "transparent",
                color: yearly ? "var(--bg)" : "var(--muted)",
                display: "inline-flex", alignItems: "center", gap: 6,
                transition: "background .2s, color .2s"
              }}>
              
              Yearly
              <span style={{
                fontFamily: "var(--mono)", fontSize: 10,
                background: yearly ? "var(--accent)" : "var(--surface)",
                color: yearly ? "#fff" : "var(--accent)",
                padding: "2px 6px", borderRadius: 999, letterSpacing: "0.04em"
              }}>SAVE €49</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          <div className="price-card">
            <div>
              <h3>Solo</h3>
              <p className="desc">For getting paid for that one project you're already doing.</p>
            </div>
            <div className="price-amount">€0<span className="per">/ forever</span></div>
            <ul className="price-features">
              <li>Up to 3 active projects</li>
              <li>Up to 2 clients</li>
              <li>Basic invoicing &amp; PDF export</li>
              <li>Stripe payouts</li>
            </ul>
            <a className="btn btn-ghost" href="#start" style={{ alignSelf: "flex-start" }}>
              Start free, no card needed
            </a>
          </div>

          <div className="price-card pop">
            <span className="price-tag">Most freelancers</span>
            <div>
              <h3>Studio</h3>
              <p className="desc">When you're juggling clients and not just one big one.</p>
            </div>
            <div className="price-amount">
              {yearly ? "€119" : "€14"}
              <span className="per">{yearly ? "/ year" : "/ month"}</span>
            </div>
            <ul className="price-features">
              <li>Unlimited projects &amp; clients</li>
              <li>White-labelled client portal</li>
              <li>Automated invoice reminders</li>
              <li>Proposal &amp; contract templates</li>
              <li>Time tracking, exports, VAT-aware billing</li>
            </ul>
            <a className="btn btn-primary" href="#start" style={{ alignSelf: "flex-start" }}>
              Start 14-day trial
              <svg className="arrow-i" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M7.5 3.5 11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <div className="pricing-foot">
          <em>We don't do enterprise pricing or sales calls. It's just software.</em>
        </div>
      </div>
    </section>);

};

/* ---------------- FAQ ---------------- */
const FAQS = [
{
  q: "Is it actually free to start?",
  a: "Yes — really. The Solo plan is free forever, no card needed. We only ask for payment when you outgrow it, and you'll know when that happens because we'll show you a small in-app nudge, not lock the door."
},
{
  q: "Do my clients need to make an account?",
  a: "No. They get a single link to your branded portal. They can view files, sign proposals, comment, and pay invoices without ever creating a login."
},
{
  q: "Can I use my own branding on proposals?",
  a: "Yes. Studio includes a white-labelled portal and proposal templates — your logo, your colours, your fonts. Clients won't see Hearthpad branding unless they look really hard at the footer."
},
{
  q: "What happens if I go over the free limits?",
  a: "Nothing dramatic. Existing projects keep working. We'll show a banner suggesting Studio, and stop you from starting a fourth active project until you upgrade — or finish one of the three."
},
{
  q: "Does it connect to Stripe or PayPal?",
  a: "Both. Connect your account in two minutes, set a default currency, and invoices become payable in one click. Multi-currency and basic VAT handling are included on both plans."
},
{
  q: "Can I cancel without calling anyone?",
  a: "Yes. One click. We'll be sad but we'll respect it. You can export everything as CSV and PDF on the way out."
}];


const FAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" data-screen-label="08 FAQ">
      <div className="wrap">
        <div className="faq-grid">
          <div className="faq-head">
            <div className="eyebrow">Reasonable questions</div>
            <h2 className="serif">Things people actually <em>email us</em> about.</h2>
            <p>Couldn't find an answer? Drop us a line — a real person replies, usually within a day.</p>
            <a className="btn btn-ghost btn-sm" href="#contact">Email a human</a>
          </div>
          <div className="faq-list">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div className={"faq-item" + (isOpen ? " open" : "")} key={i}>
                  <button className="faq-q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                    <span>{f.q}</span>
                    <span className="faq-toggle">
                      <svg width="12" height="12" viewBox="0 0 12 12">
                        <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <div className="faq-a" style={{ maxHeight: isOpen ? 240 : 0 }}>
                    <div className="faq-a-inner">{f.a}</div>
                  </div>
                </div>);

            })}
          </div>
        </div>
      </div>
    </section>);

};

/* ---------------- BIG CTA ---------------- */
const BigCTA = () => {
  const [subscribed, setSubscribed] = useState(false);
  const onSubmit = (e) => {e.preventDefault();setSubscribed(true);};
  return (
    <section className="bigcta" data-screen-label="09 Big CTA">
      <div className="wrap bigcta-inner">
        <h2>Stop running your business from <em>seven different tabs.</em></h2>
        <a className="btn btn-primary" href="#start" style={{ padding: "16px 28px", fontSize: 16 }}>
          Start free — it takes 90 seconds
          <svg className="arrow-i" viewBox="0 0 14 14" fill="none">
            <path d="M3 7h8M7.5 3.5 11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <div className="news">
          <div>Or quietly sign up for <span className="news-name">The Freelance Dispatch</span> — one short letter, every Friday.</div>
          {subscribed ?
          <div style={{ color: "var(--accent)", fontSize: 14 }}>
              ✓ You're in. First issue lands Friday.
            </div> :

          <form className="news-form" onSubmit={onSubmit}>
              <input type="email" required placeholder="you@studio.com" aria-label="email" />
              <button type="submit">Subscribe</button>
            </form>
          }
        </div>
      </div>
    </section>);

};

/* ---------------- FOOTER ---------------- */
const Footer = () =>
<footer className="foot" data-screen-label="10 Footer">
    <div className="wrap">
      <div className="foot-grid">
        <div className="foot-brand">
          <a href="#top" className="logo"><span className="logo-mark">H</span><span>Hearthpad</span></a>
          <p>The calm dashboard for freelancers who'd rather be making things.</p>
          <div className="foot-social">
            <a href="#" aria-label="Twitter / X">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1.5 1.5h2.5L7 6l3-4.5h1.5L8 7.5l4 5h-2.5L7 9 4 12.5H2.5L6.5 8l-5-6.5z" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1.5" y="1.5" width="11" height="11" rx="3" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="7" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="10.4" cy="3.6" r="0.6" fill="currentColor" />
              </svg>
            </a>
            <a href="#" aria-label="Mastodon">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1.5c2.8 0 4.5 1.5 4.5 4v2.5c0 1.5-1 2-2.5 2H7v-2h1.5c.5 0 .8-.3.8-1V5.5c0-.7-.3-1-.8-1S7.7 4.8 7.7 5.5V8H6.3V5.5c0-.7-.3-1-.8-1s-.8.3-.8 1V8c0 .7.3 1 .8 1H7v2H4.5C3 11 2 10.5 2 9V6c0-2.5 1.7-4 4.5-4z" stroke="currentColor" strokeWidth="1" />
              </svg>
            </a>
            <a href="#" aria-label="Email">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1.5" y="3" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                <path d="m2 4 5 4 5-4" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </a>
          </div>
        </div>

        <div className="foot-col">
          <h4>Product</h4>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#templates">Templates</a></li>
            <li><a href="#changelog">Changelog</a></li>
          </ul>
        </div>
        <div className="foot-col">
          <h4>Studio</h4>
          <ul>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#dispatch">The Dispatch</a></li>
            <li><a href="#stories">Freelancer stories</a></li>
            <li><a href="#guides">Field guides</a></li>
          </ul>
        </div>
        <div className="foot-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#privacy">Privacy</a></li>
            <li><a href="#terms">Terms</a></li>
          </ul>
        </div>
      </div>

      <div className="foot-base">
        <div>© 2026 Hearthpad. Made by people who freelance.</div>
        <div className="made">Built in Lisbon, Berlin, and a kitchen in Cork.</div>
      </div>
    </div>
  </footer>;


/* ---------------- TWEAKS ---------------- */
function shade(hex, amt) {
  // amt in [-1, 1] — negative darkens
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const adj = (v) => Math.max(0, Math.min(255, Math.round(v + 255 * amt)));
  const toHex = (v) => v.toString(16).padStart(2, "0");
  return "#" + toHex(adj(r)) + toHex(adj(g)) + toHex(adj(b));
}

/* ---------------- APP ---------------- */
const App = () => {
  const [t, setTweak] = useTweaks(window.__HEARTHPAD_TWEAKS_DEFAULTS);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", t.accent);
    root.style.setProperty("--accent-deep", shade(t.accent, -0.12));
    root.style.setProperty(
      "--serif",
      t.serifHeadlines ? `"DM Serif Display", "Times New Roman", serif` : `"DM Sans", sans-serif`
    );
  }, [t.accent, t.serifHeadlines]);

  return (
    <>
      <Nav />
      <Hero showNote={t.showStickyNote} />
      <Logos />
      <Problem />
      <Features />
      <Testimonials />
      <Pricing />
      <FAQ />
      <BigCTA />
      <Footer />
      <TweaksPanel title="Tweaks">
        <TweakSection label="Brand">
          <TweakColor
            label="Accent colour"
            value={t.accent}
            options={["#C4541A", "#1F6B6E", "#5C7A65", "#8A4A6E"]}
            onChange={(v) => setTweak("accent", v)} />
          
          <TweakToggle
            label="Serif headlines"
            value={t.serifHeadlines}
            onChange={(v) => setTweak("serifHeadlines", v)} />
          
        </TweakSection>
        <TweakSection label="Hero">
          <TweakToggle
            label="Sticky note"
            value={t.showStickyNote}
            onChange={(v) => setTweak("showStickyNote", v)} />
          
        </TweakSection>
      </TweaksPanel>
    </>);

};

ReactDOM.createRoot(document.getElementById("app")).render(<App />);