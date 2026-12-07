"use client";

import Link from "next/link";
import { MouseEvent, useEffect, useRef, useState } from "react";

const celebrations = [
  {
    name: "Birthday",
    kicker: "Make a wish",
    title: "A very good reason to celebrate",
    date: "Saturday · 7:30 PM",
    tone: "coral",
  },
  {
    name: "Wedding",
    kicker: "Together, always",
    title: "Mara & Theo are getting married",
    date: "June 28 · The Glasshouse",
    tone: "sage",
  },
  {
    name: "Dinner",
    kicker: "Pull up a chair",
    title: "Supper under the stars",
    date: "Friday · From 6:00 PM",
    tone: "cobalt",
  },
  {
    name: "Baby shower",
    kicker: "A little one",
    title: "Oh, baby — come celebrate",
    date: "Sunday · 11:00 AM",
    tone: "butter",
  },
  {
    name: "Just because",
    kicker: "No occasion needed",
    title: "Come over. Stay awhile.",
    date: "Whenever you get here",
    tone: "plum",
  },
];

const templates = [
  { name: "Berry Nice", type: "birthday", mark: "17", tone: "berry" },
  { name: "Afterglow", type: "dinner", mark: "Supper", tone: "sunset" },
  { name: "Wildflower", type: "wedding", mark: "M + T", tone: "meadow" },
  { name: "Blue Hour", type: "gathering", mark: "8 PM", tone: "blue" },
  { name: "Tutti Frutti", type: "birthday", mark: "Party", tone: "fruit" },
  { name: "Modern Vow", type: "wedding", mark: "06.28", tone: "ink" },
];

const journal = [
  {
    tag: "How to host",
    title: "The low-effort dinner party that feels anything but",
    image: "/images/studio-flatlay.webp",
  },
  {
    tag: "The guest list",
    title: "14 tiny details people remember long after the party",
    image: "/images/party-night.webp",
  },
  {
    tag: "Good ideas",
    title: "A grown-up guide to throwing a very fun birthday",
    image: "/images/hero-garden.webp",
  },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function InvitationArtwork({
  template,
  large = false,
}: {
  template: (typeof templates)[number];
  large?: boolean;
}) {
  return (
    <div className={`invite-art invite-${template.tone} ${large ? "invite-large" : ""}`}>
      <span className="paper-grain" />
      <span className="art-orbit art-orbit-one" />
      <span className="art-orbit art-orbit-two" />
      <span className="art-star">✦</span>
      <p>{template.type}</p>
      <strong>{template.mark}</strong>
      <small>you&apos;re invited</small>
    </div>
  );
}

export default function Home() {
  const [selected, setSelected] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (prefersReduced) {
      revealItems.forEach((item) => item.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.13, rootMargin: "0px 0px -6%" },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 28);
      document.documentElement.style.setProperty("--page-scroll", `${window.scrollY}px`);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty(
        "--scroll-progress",
        `${max > 0 ? (window.scrollY / max) * 100 : 0}%`,
      );
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (event: PointerEvent) => {
      cursor.style.setProperty("--cursor-x", `${event.clientX}px`);
      cursor.style.setProperty("--cursor-y", `${event.clientY}px`);
    };
    const hover = (event: Event) => {
      const target = event.target as HTMLElement;
      cursor.classList.toggle("cursor-active", Boolean(target.closest("a, button, summary")));
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", hover);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", hover);
    };
  }, []);

  const handleTilt = (event: MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt-x", `${x * 7}deg`);
    card.style.setProperty("--tilt-y", `${y * -7}deg`);
  };

  const resetTilt = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  const activeCelebration = celebrations[selected];

  return (
    <main>
      <div className="cursor-dot" ref={cursorRef} aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />

      <div className="announcement">
        <p>
          The summer edit is here <span>— fresh invitations for long, golden nights.</span>
        </p>
        <a href="#templates">Explore the edit <Arrow /></a>
      </div>

      <header className={scrolled ? "site-header header-scrolled" : "site-header"}>
        <a href="#top" className="brand" aria-label="Lumae home">
          lumae<span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#templates">Invitations</a>
          <a href="#toolkit">How it works</a>
          <a href="#features">For hosts</a>
          <a href="#journal">Journal</a>
        </nav>
        <div className="header-actions">
          <a className="login-link" href="/login">Sign in</a>
          <Link className="button button-small button-dark" href="/signup">
            Create template <Arrow />
          </Link>
          <button
            className="menu-button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
        <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
          <a href="#templates" onClick={() => setMenuOpen(false)}>Invitations</a>
          <a href="#toolkit" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>For hosts</a>
          <a href="#journal" onClick={() => setMenuOpen(false)}>Journal</a>
          <div className="mobile-menu-actions">
            <a href="/login" onClick={() => setMenuOpen(false)}>Sign in</a>
            <Link href="/signup" onClick={() => setMenuOpen(false)}>Create template</Link>
          </div>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span /> Digital invitations, thoughtfully made</p>
          <h1>
            Plans worth<br />
            <em>showing up for.</em>
          </h1>
          <p className="hero-lede">
            Beautiful invitations, effortless RSVPs, and every little detail in one place—so you can spend less time organizing and more time together.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#templates">Find your invitation <Arrow /></a>
            <a className="text-link" href="#toolkit">See how it works <Arrow /></a>
          </div>
          <div className="hero-proof" aria-label="Customer rating">
            <div className="proof-faces" aria-hidden="true">
              <span>ML</span><span>AN</span><span>RS</span><span>+</span>
            </div>
            <p><strong>4.9 / 5</strong><br />Loved by 80,000+ hosts</p>
          </div>
        </div>

        <div className="hero-visual" onMouseMove={handleTilt} onMouseLeave={resetTilt}>
          <div className="hero-image-wrap">
            <img src="/images/hero-garden.webp" alt="Friends gathering around a summer celebration table" width="1536" height="1024" fetchPriority="high" />
            <div className="image-wash" />
          </div>
          <div className="floating-invite">
            <InvitationArtwork template={templates[4]} large />
            <span className="card-shadow" />
          </div>
          <div className="rsvp-pill">
            <span className="rsvp-check">✓</span>
            <p><strong>Jules is coming</strong><small>and bringing the good playlist</small></p>
          </div>
          <div className="date-stamp" aria-hidden="true">
            <span>SUMMER</span><strong>21</strong><span>7:30 PM</span>
          </div>
          <p className="photo-note">For birthdays, dinners, weddings<br />and everything in between.</p>
        </div>
        <a className="scroll-cue" href="#templates" aria-label="Scroll to invitations">
          <span>Scroll to discover</span><i />
        </a>
      </section>

      <section className="ticker" aria-label="Product highlights">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy} aria-hidden={copy === 1}>
              <span>Beautiful by design</span><b>✦</b><span>RSVPs made simple</span><b>✦</b>
              <span>Planet-friendly</span><b>✦</b><span>Made for togetherness</span><b>✦</b>
            </div>
          ))}
        </div>
      </section>

      <section className="templates-section section-pad" id="templates">
        <div className="section-heading split-heading" data-reveal>
          <div>
            <p className="eyebrow"><span /> The invitation shop</p>
            <h2>Set the tone<br /><em>before they arrive.</em></h2>
          </div>
          <div className="heading-aside">
            <p>Original designs with the charm of paper and none of the post-office panic.</p>
            <a className="text-link" href="#occasions">Browse every design <Arrow /></a>
          </div>
        </div>

        <div className="template-rail" data-reveal>
          {templates.map((template, index) => (
            <article className="template-tile" key={template.name} style={{ "--delay": `${index * 55}ms` } as React.CSSProperties}>
              <button
                className="template-preview"
                aria-label={`Preview ${template.name} invitation`}
                onMouseMove={handleTilt}
                onMouseLeave={resetTilt}
                onClick={() => {
                  setSelected(index % celebrations.length);
                  document.querySelector("#occasions")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <InvitationArtwork template={template} />
                <span className="preview-action">Preview <Arrow diagonal /></span>
              </button>
              <div className="template-meta"><div><strong>{template.name}</strong><small>{template.type}</small></div><span>Free</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="occasion-section" id="occasions">
        <div className="occasion-copy" data-reveal>
          <p className="eyebrow"><span /> Start with the reason</p>
          <h2>What are we<br /><em>celebrating?</em></h2>
          <p className="occasion-intro">Pick a moment. We&apos;ll help you make it feel entirely yours.</p>
          <div className="occasion-tabs" role="tablist" aria-label="Celebration types">
            {celebrations.map((item, index) => (
              <button
                key={item.name}
                role="tab"
                aria-selected={selected === index}
                className={selected === index ? "occasion-tab active" : "occasion-tab"}
                onClick={() => setSelected(index)}
              >
                <span>0{index + 1}</span>{item.name}<Arrow />
              </button>
            ))}
          </div>
        </div>

        <div className={`occasion-stage stage-${activeCelebration.tone}`}>
          <span className="stage-word" aria-hidden="true">{activeCelebration.name}</span>
          <div className="stage-sticker sticker-one">good times<br />this way <Arrow /></div>
          <div className="stage-sticker sticker-two">✿</div>
          <div className="occasion-card-stack">
            <div className="back-card" />
            <div className="occasion-card">
              <span className="occasion-kicker">{activeCelebration.kicker}</span>
              <span className="occasion-flower">✦</span>
              <h3>{activeCelebration.title}</h3>
              <p>{activeCelebration.date}</p>
              <small>Lumae House · 82 Garden Lane</small>
            </div>
          </div>
          <div className="guest-bubble"><span>✓</span><p><strong>24 yes</strong><small>6 replies to go</small></p></div>
        </div>
      </section>

      <section className="studio-section section-pad" id="toolkit">
        <div className="studio-image" data-reveal>
          <img src="/images/studio-flatlay.webp" alt="Invitation cards, ribbon and stationery arranged on a studio table" width="1448" height="1086" loading="lazy" decoding="async" />
          <div className="studio-caption"><span>01</span><p>Made with feeling.<br />Sent in seconds.</p></div>
        </div>
        <div className="studio-content" data-reveal>
          <p className="eyebrow"><span /> The easy part</p>
          <h2>From idea to<br /><em>“I&apos;ll be there.”</em></h2>
          <p className="studio-lede">Every detail feels considered. Every step feels surprisingly simple.</p>
          <ol className="feature-list">
            <li><span>01</span><div><h3>Choose your design</h3><p>Start with original artwork and make it unmistakably yours.</p></div></li>
            <li><span>02</span><div><h3>Add the good stuff</h3><p>Dates, maps, menus, gift notes—everything guests actually need.</p></div></li>
            <li><span>03</span><div><h3>Send, track, relax</h3><p>Watch replies roll in and nudge the stragglers without the group chat.</p></div></li>
          </ol>
          <a className="button button-dark" href="#templates">Make your invitation <Arrow /></a>
        </div>
      </section>

      <section className="party-break" data-reveal>
        <img src="/images/party-night.webp" alt="Friends dancing together at a colorful evening celebration" width="1536" height="1024" loading="lazy" decoding="async" />
        <div className="party-overlay" />
        <div className="party-copy">
          <p className="eyebrow light"><span /> The whole point</p>
          <blockquote>Less time chasing replies.<br /><em>More time making memories.</em></blockquote>
          <a className="button button-light" href="#features">See the host toolkit <Arrow /></a>
        </div>
        <span className="party-note">No clipboards were harmed<br />in the making of this party.</span>
      </section>

      <section className="features-section section-pad" id="features">
        <div className="section-heading centered" data-reveal>
          <p className="eyebrow"><span /> More than an invitation</p>
          <h2>Everything your guests need.<br /><em>Nothing they don&apos;t.</em></h2>
        </div>
        <div className="product-grid">
          <article className="product-card product-olive" data-reveal>
            <div className="product-copy">
              <span className="product-number">01 / Invitations</span>
              <h3>A first impression<br />worth opening.</h3>
              <p>Animated arrivals, custom colors, your photos and words—down to the last delightful detail.</p>
              <a href="#templates">Explore invitations <Arrow /></a>
            </div>
            <div className="phone-mock invitation-phone">
              <span className="phone-speaker" />
              <div className="phone-screen"><InvitationArtwork template={templates[2]} /></div>
            </div>
            <span className="floating-label">tap to unfold</span>
          </article>

          <article className="product-card product-blue" data-reveal>
            <div className="product-copy">
              <span className="product-number">02 / Event pages</span>
              <h3>The plan, beautifully<br />put together.</h3>
              <p>One lovely place for schedules, locations, questions, photos, updates and every single RSVP.</p>
              <a href="#toolkit">See event pages <Arrow /></a>
            </div>
            <div className="phone-mock event-phone">
              <span className="phone-speaker" />
              <div className="phone-screen event-screen">
                <p>YOU&apos;RE INVITED</p><h4>Supper<br />Club</h4><span>FRIDAY · 7:30</span>
                <button>RSVP</button>
              </div>
            </div>
            <span className="ribbon" />
          </article>
        </div>
      </section>

      <section className="tools-section section-pad">
        <div className="tools-title" data-reveal>
          <p className="eyebrow"><span /> Built for real hosting</p>
          <h2>The calm behind<br /><em>every good party.</em></h2>
        </div>
        <div className="tools-list">
          <article data-reveal><span className="tool-index">01</span><h3>Smart RSVPs</h3><p>Custom questions, plus-ones and meal choices collected in one tidy view.</p><div className="tool-demo rsvp-demo"><span>✓</span><p>Maya + 1</p><small>Vegetarian</small></div></article>
          <article data-reveal><span className="tool-index">02</span><h3>Guest updates</h3><p>Send a thoughtful note to everyone—or only the people who need it.</p><div className="tool-demo message-demo"><span>Quick update</span><p>Dinner has moved<br />to the garden.</p><i>Sent to 28 guests</i></div></article>
          <article data-reveal><span className="tool-index">03</span><h3>Shared galleries</h3><p>Let every guest add their point of view to one beautifully messy album.</p><div className="tool-demo gallery-demo"><i /><i /><i /><span>+37</span></div></article>
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-track" aria-hidden="true">
          <span>Invite beautifully</span><b>✦</b><span>Gather often</span><b>✦</b><span>Stay longer</span><b>✦</b>
        </div>
        <div className="manifesto-inner" data-reveal>
          <span className="quote-mark">“</span>
          <blockquote>There&apos;s more to hosting than the party itself.<br /><em>There&apos;s how it all comes together.</em></blockquote>
          <div className="manifesto-signoff"><span>With love,</span><strong>lumae.</strong></div>
        </div>
      </section>

      <section className="journal-section section-pad" id="journal">
        <div className="section-heading split-heading" data-reveal>
          <div><p className="eyebrow"><span /> Notes from the table</p><h2>Ideas for making<br /><em>it a good one.</em></h2></div>
          <div className="heading-aside"><p>Hosting wisdom, party inspiration, and very good excuses to gather.</p><a className="text-link" href="#footer">Read the journal <Arrow /></a></div>
        </div>
        <div className="journal-grid">
          {journal.map((item, index) => (
            <article className={`journal-card journal-${index + 1}`} key={item.title} data-reveal>
              <a href="#footer" className="journal-image" aria-label={item.title}><img src={item.image} alt="" width="1536" height="1024" loading="lazy" decoding="async" /><span><Arrow diagonal /></span></a>
              <p>{item.tag} · 5 min read</p><h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="love-section section-pad">
        <div className="love-title" data-reveal><p className="eyebrow"><span /> Sent with love</p><h2>Hosts say the<br /><em>nicest things.</em></h2></div>
        <div className="quote-cards">
          <article className="quote-card quote-coral" data-reveal><span>★★★★★</span><blockquote>“It looked like I had hired a designer. I made it on my sofa in twelve minutes.”</blockquote><p>AMELIA · BIRTHDAY HOST</p></article>
          <article className="quote-card quote-butter" data-reveal><span>★★★★★</span><blockquote>“My aunt found the venue. My friends chose their meals. Nobody texted me a single question.”</blockquote><p>NORA · BRIDE-TO-BE</p></article>
          <article className="quote-card quote-sage" data-reveal><span>★★★★★</span><blockquote>“The RSVP notifications became my favorite little dopamine hit.”</blockquote><p>JONAH · DINNER PARTY PERSON</p></article>
        </div>
      </section>

      <section className="faq-section section-pad">
        <div className="faq-heading" data-reveal><p className="eyebrow"><span /> Good to know</p><h2>A few things<br /><em>people ask us.</em></h2><p>Still wondering? <a href="mailto:hello@lumae.example">We&apos;re lovely by email.</a></p></div>
        <div className="faq-list" data-reveal>
          <details><summary>Is Lumae free to use?<span>+</span></summary><p>Yes. You can create, personalize and send from our free collection. Lumae Plus unlocks premium artwork and advanced hosting tools.</p></details>
          <details><summary>Can I use my own photos?<span>+</span></summary><p>Absolutely. Add one favorite image or build a full photo-led invitation, then fine-tune the crop on any screen.</p></details>
          <details><summary>How do guests receive an invitation?<span>+</span></summary><p>Send it by text, email, messaging app, or a private link. Guests can RSVP without creating an account.</p></details>
          <details><summary>Can I change details after sending?<span>+</span></summary><p>Of course. Update your event page anytime and let every guest know with one beautifully simple message.</p></details>
        </div>
      </section>

      <section className="final-cta">
        <span className="cta-orbit orbit-one" /><span className="cta-orbit orbit-two" />
        <p className="eyebrow light"><span /> Your people are waiting</p>
        <h2>Make a plan.<br /><em>Make it beautiful.</em></h2>
        <p>No stamps. No spreadsheets. No reason not to.</p>
        <a className="button button-light" href="#templates">Create your invitation <Arrow /></a>
      </section>

      <footer id="footer">
        <div className="footer-top">
          <a className="footer-brand" href="#top">lumae<span>.</span></a>
          <div className="footer-note"><p>Invitations for the plans<br />you&apos;ll talk about later.</p><a href="#templates">Start creating <Arrow /></a></div>
        </div>
        <div className="footer-links">
          <div><h3>Create</h3><a href="#templates">Invitations</a><a href="#features">Event pages</a><a href="#occasions">Birthdays</a><a href="#occasions">Weddings</a></div>
          <div><h3>Discover</h3><a href="#journal">Journal</a><a href="#toolkit">How it works</a><a href="#features">For hosts</a><a href="#footer">Pricing</a></div>
          <div><h3>Company</h3><a href="#footer">About</a><a href="#footer">Careers</a><a href="#footer">Help</a><a href="#footer">Contact</a></div>
          <div className="footer-newsletter"><h3>The good-inbox club</h3><p>Party ideas and excellent excuses to gather, occasionally.</p><form onSubmit={(event) => event.preventDefault()}><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" placeholder="Email address" required /><button aria-label="Subscribe"><Arrow /></button></form></div>
        </div>
        <div className="footer-bottom"><p>© 2026 Lumae Studio</p><div><a href="#footer">Instagram</a><a href="#footer">Pinterest</a><a href="#footer">TikTok</a></div><p>Made for good times.</p></div>
      </footer>
    </main>
  );
}
