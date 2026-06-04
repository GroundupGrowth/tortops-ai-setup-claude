import { useEffect, useState, type FormEvent } from "react";
import {
  BRAND,
  HERO,
  TRUST,
  PAINS,
  OUTCOME,
  INCLUDES,
  MECHANISM,
  PROCESS,
  PROOF,
  PACKAGES,
  FAQ,
  FINAL_CTA,
  FOOTER,
  NAV_LINKS,
  DISCLAIMER,
  type Pillar,
  type Tier,
} from "./content";
import { Icon, ArrowRight, Check, X, Menu, Phone, ChevronDown } from "./icons";

const BOOKING_ANCHOR = "#book";

function Star({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function Stars() {
  return (
    <span className="stars" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} />
      ))}
    </span>
  );
}

/* --------------------------------- Header --------------------------------- */

function Logo() {
  return (
    <span className="logo">
      Tort<span className="logo-dot">Ops</span>
    </span>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#top" aria-label={`${BRAND.shortName} home`}>
          <Logo />
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="desktop-ctas">
          <a href={BRAND.phoneHref} className="phone-link">
            <Phone className="" />
            <span>{BRAND.phoneDisplay}</span>
          </a>
          <a href={BOOKING_ANCHOR} className="btn btn-primary">
            {BRAND.ctaPrimary}
          </a>
        </div>
        <div className="mobile-actions">
          <a href={BRAND.phoneHref} aria-label={`Call ${BRAND.phoneDisplay}`} className="icon-button">
            <Phone className="" />
          </a>
          <button type="button" aria-label="Open menu" className="icon-button" onClick={() => setMobileOpen(true)}>
            <Menu className="" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-sheet" role="dialog" aria-modal="true" aria-label="Site menu" onClick={() => setMobileOpen(false)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-head">
              <Logo />
              <button className="icon-button" type="button" aria-label="Close menu" onClick={() => setMobileOpen(false)}>
                <X className="" />
              </button>
            </div>
            <nav className="sheet-nav" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="sheet-foot">
              <a href={BOOKING_ANCHOR} className="btn btn-primary btn-block" onClick={() => setMobileOpen(false)}>
                {BRAND.ctaPrimary}
              </a>
              <a href={BRAND.phoneHref} className="btn btn-secondary btn-block" onClick={() => setMobileOpen(false)}>
                Call {BRAND.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/* ------------------------------- Placeholders ------------------------------ */

function PlaceholderImage({
  label,
  aspect = "landscape",
}: {
  label: string;
  aspect?: "portrait" | "landscape" | "square";
}) {
  return (
    <div className={`placeholder-image placeholder-image--${aspect}`} role="img" aria-label={label}>
      <div className="placeholder-pattern" aria-hidden />
      <p>
        Placeholder <span>{label}</span>
      </p>
    </div>
  );
}

/* ---------------------------------- Hero ---------------------------------- */

function Hero() {
  return (
    <section className="section hero" id="top">
      <div className="container two-col hero-grid">
        <div>
          <span className="eyebrow">{HERO.eyebrow}</span>
          <h1 className="text-balance">
            {HERO.headlineLead}
            <span className="hl">{HERO.headlineHighlight}</span>
            {HERO.headlineTail}
          </h1>
          <p className="hero-lede">{HERO.subhead}</p>
          <ul className="hero-chips">
            {HERO.chips.map((chip) => (
              <li className="chip" key={chip}>
                <Check className="" />
                {chip}
              </li>
            ))}
          </ul>
          <div className="button-row">
            <a href={BOOKING_ANCHOR} className="btn btn-primary btn-lg">
              {BRAND.ctaPrimary}
            </a>
            <a href="#includes" className="btn btn-secondary btn-lg">
              {BRAND.ctaSecondary}
            </a>
          </div>
          <p className="hero-note">{HERO.reassurance}</p>
        </div>
        <div className="hero-art">
          <PlaceholderImage
            label="Hero — warm, professional law-office consultation scene. Slightly desaturated, natural light."
            aspect="portrait"
          />
          <p className="hero-microproof">{HERO.microProof}</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Trust strip ------------------------------ */

function TrustBar() {
  return (
    <section className="trustbar surface-cream">
      <div className="container trust-inner">
        <p className="trust-lead">{TRUST.lead}</p>
        <ul className="trust-points">
          {TRUST.points.map((point) => (
            <li key={point}>
              <Check className="" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------- Pains --------------------------------- */

function Pains() {
  return (
    <section className="section" id="bottleneck">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">{PAINS.eyebrow}</span>
          <h2>{PAINS.heading}</h2>
          <p>{PAINS.sub}</p>
        </div>
        <div className="pain-grid">
          {PAINS.items.map((item) => (
            <article className="pain-card" key={item.title}>
              <span className="card-icon">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Outcome -------------------------------- */

function Outcome() {
  return (
    <section className="section surface-cream">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">{OUTCOME.eyebrow}</span>
          <h2>{OUTCOME.heading}</h2>
          <p>{OUTCOME.sub}</p>
        </div>
        <div className="ba-grid">
          <div className="ba-col is-before">
            <h3>
              <span className="ba-label">Before</span>
            </h3>
            <ul className="ba-list">
              {OUTCOME.before.map((line) => (
                <li key={line}>
                  <X className="" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="ba-col is-after">
            <h3>
              <span className="ba-label">After the setup</span>
            </h3>
            <ul className="ba-list">
              {OUTCOME.after.map((line) => (
                <li key={line}>
                  <Check className="" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Includes -------------------------------- */

function Includes() {
  return (
    <section className="section" id="includes">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">{INCLUDES.eyebrow}</span>
          <h2>{INCLUDES.heading}</h2>
          <p>{INCLUDES.sub}</p>
        </div>
        <div className="includes-grid">
          {INCLUDES.items.map((item) => (
            <article className="include-card" key={item.number}>
              <div className="include-top">
                <span className="card-icon">
                  <Icon name={item.icon} />
                </span>
                <span className="include-number">{item.number}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="include-tag">{item.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Mechanism ------------------------------- */

function PillarSection({ pillar, index }: { pillar: Pillar; index: number }) {
  const imageLeft = index % 2 === 1;
  return (
    <div className={`two-col deep-dive ${imageLeft ? "image-left" : ""}`}>
      <div className="deep-copy">
        <span className="pillar-badge">{pillar.eyebrow}</span>
        <h2 className="pillar-name">{pillar.name}</h2>
        <p className="deep-sub">{pillar.lead}</p>
        <p className="body-copy">{pillar.body}</p>
        <ul className="check-list">
          {pillar.points.map((point) => (
            <li key={point}>
              <Check className="" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      <PlaceholderImage label={pillar.imageLabel} aspect="landscape" />
    </div>
  );
}

function Mechanism() {
  return (
    <section className="section surface-cream" id="how-it-works">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">{MECHANISM.eyebrow}</span>
          <h2>{MECHANISM.heading}</h2>
          <p>{MECHANISM.sub}</p>
        </div>
        <div style={{ display: "grid", gap: "4rem" }}>
          {MECHANISM.pillars.map((pillar, index) => (
            <PillarSection key={pillar.name} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Process -------------------------------- */

function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">{PROCESS.eyebrow}</span>
          <h2>{PROCESS.heading}</h2>
          <p>{PROCESS.sub}</p>
        </div>
        <div className="process-grid">
          {PROCESS.steps.map((step) => (
            <article className="process-card" key={step.n}>
              <span>{step.n}</span>
              <div className="process-rule" />
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Proof / stats ----------------------------- */

function StatsStrip() {
  return (
    <section className="stats-strip surface-navy" id="proof">
      <div className="container stats-inner">
        {PROOF.stats.map((stat) => (
          <div className="stat-item" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">{PROOF.eyebrow}</span>
          <h2>{PROOF.heading}</h2>
          <p>{PROOF.sub}</p>
        </div>
        <div className="quote-grid">
          {PROOF.testimonials.map((t) => (
            <figure className="quote-card" key={t.name}>
              <Stars />
              <blockquote>"{t.quote}"</blockquote>
              <figcaption>
                <span className="avatar" aria-hidden>
                  {t.initials}
                </span>
                <span className="who">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="note-line">{PROOF.testimonialNote}</p>
      </div>
    </section>
  );
}

/* -------------------------------- Packages -------------------------------- */

function PackageCard({ tier }: { tier: Tier }) {
  return (
    <article className={`tier-card ${tier.featured ? "is-featured" : ""}`}>
      {tier.featured && <span className="tier-flag">{tier.best}</span>}
      {!tier.featured && <span className="tier-best">{tier.best}</span>}
      <h3>{tier.name}</h3>
      <p className="tier-price">{tier.price}</p>
      <p className="tier-blurb">{tier.blurb}</p>
      <ul className="tier-features">
        {tier.features.map((feature) => (
          <li key={feature}>
            <Check className="" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <a href={BOOKING_ANCHOR} className={`btn btn-block ${tier.featured ? "btn-primary" : "btn-secondary"}`}>
        {tier.cta}
      </a>
    </article>
  );
}

function Packages() {
  return (
    <section className="section surface-cream" id="packages">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">{PACKAGES.eyebrow}</span>
          <h2>{PACKAGES.heading}</h2>
          <p>{PACKAGES.sub}</p>
        </div>
        <div className="tier-grid">
          {PACKAGES.tiers.map((tier) => (
            <PackageCard key={tier.name} tier={tier} />
          ))}
        </div>
        <p className="tier-foot">{PACKAGES.footnote}</p>
      </div>
    </section>
  );
}

/* ---------------------------------- FAQ ----------------------------------- */

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="faq">
      <div className="container narrow">
        <div className="section-head center">
          <span className="eyebrow">{FAQ.eyebrow}</span>
          <h2>{FAQ.heading}</h2>
        </div>
        <div className="faq-list">
          {FAQ.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.q}>
                <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                  <span>{item.q}</span>
                  <ChevronDown className="faq-chevron" />
                </button>
                <div className="faq-answer">
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Booking CTA ------------------------------ */

function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section final-cta surface-navy" id="book">
      <div className="container two-col final-grid">
        <div>
          <h2>{FINAL_CTA.heading}</h2>
          <p className="final-sub">{FINAL_CTA.sub}</p>
          <p className="reassurance">
            <Check className="" /> {FINAL_CTA.reassurance}
          </p>
        </div>
        <div className="form-card">
          {!submitted ? (
            <form onSubmit={onSubmit} noValidate>
              <h3>Request your fit call</h3>
              <p>{BRAND.bookingNote}</p>
              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input name="name" placeholder="Jane Partner" required />
                </label>
                <label>
                  <span>Firm</span>
                  <input name="firm" placeholder="Partner &amp; Associates" required />
                </label>
              </div>
              <label>
                <span>Work email</span>
                <input type="email" name="email" placeholder="you@yourfirm.com" required />
              </label>
              <label>
                <span>Biggest bottleneck right now</span>
                <select name="bottleneck" defaultValue="">
                  <option value="" disabled>
                    Select one…
                  </option>
                  <option>Slow intake / leads going cold</option>
                  <option>Missed follow-ups</option>
                  <option>Scattered case context</option>
                  <option>Inconsistent marketing</option>
                  <option>I'm the bottleneck</option>
                </select>
              </label>
              <button type="submit" className="btn btn-gold btn-lg btn-block">
                {FINAL_CTA.cta}
              </button>
              <p className="fineprint">
                Demo form — submissions aren't stored or sent. Wire to your scheduler/CRM before launch.
              </p>
            </form>
          ) : (
            <div className="form-done" role="status">
              <div className="done-check">
                <Check className="" />
              </div>
              <h3>You're all set (almost)</h3>
              <p>
                This is a demo form with no backend, so nothing was sent. In production this would book your fit call
                and drop the lead into your CRM.
              </p>
              <button className="btn btn-secondary btn-block" onClick={() => setSubmitted(false)}>
                Back to form
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Footer --------------------------------- */

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cols">
          <div className="footer-brand">
            <Logo />
            <p>{FOOTER.blurb}</p>
            <div className="footer-news">
              <p className="footer-news-label">Stay in the loop</p>
              <form className="news-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" name="email" placeholder="you@yourfirm.com" aria-label="Email address" />
                <button type="submit" className="btn btn-primary" aria-label="Subscribe">
                  <ArrowRight className="" />
                </button>
              </form>
            </div>
          </div>

          <div className="footer-col">
            <h3>Services</h3>
            <ul>
              {FOOTER.services.map((s) => (
                <li key={s}>
                  <a href={BOOKING_ANCHOR} className="footer-link">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Useful Links</h3>
            <ul>
              {FOOTER.useful.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="footer-link">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Contact</h3>
            <address className="footer-contact">
              <span className="muted">{FOOTER.address}</span>
              <a href={BRAND.phoneHref} className="footer-link">
                Call {BRAND.phoneDisplay}
              </a>
              <a href={FOOTER.emailHref} className="footer-link">
                {FOOTER.emailDisplay}
              </a>
            </address>
          </div>
        </div>

        <p className="disclaimer">{DISCLAIMER}</p>

        <div className="footer-bottom">
          <span>© 2026 {BRAND.name}. {BRAND.tagline}.</span>
          <a href={BOOKING_ANCHOR} className="text-link">
            {BRAND.ctaPrimary} <ArrowRight className="" />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ----------------------------------- App ---------------------------------- */

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Pains />
        <Outcome />
        <Includes />
        <Mechanism />
        <Process />
        <StatsStrip />
        <Testimonials />
        <Packages />
        <Faq />
        <BookingForm />
      </main>
      <Footer />
    </>
  );
}
