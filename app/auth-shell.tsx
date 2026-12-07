import Link from "next/link";
import type { ReactNode } from "react";

type Highlight = {
  title: string;
  copy: string;
};

type Metric = {
  value: string;
  label: string;
};

type AuthShellProps = {
  mode: "login" | "signup";
  announcement: string;
  announcementHref: string;
  announcementLabel: string;
  homeLabel: string;
  homeHref: string;
  switchLabel: string;
  switchHref: string;
  eyebrow: string;
  title: ReactNode;
  lead: string;
  highlights: Highlight[];
  metrics: Metric[];
  previewTag: string;
  previewTitle: string;
  previewCopy: string;
  previewFooter: string;
  children: ReactNode;
};

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export function AuthShell({
  mode,
  announcement,
  announcementHref,
  announcementLabel,
  homeLabel,
  homeHref,
  switchLabel,
  switchHref,
  eyebrow,
  title,
  lead,
  highlights,
  metrics,
  previewTag,
  previewTitle,
  previewCopy,
  previewFooter,
  children,
}: AuthShellProps) {
  return (
    <main className="auth-page">
      <div className="announcement auth-announcement">
        <p>{announcement}</p>
        <Link href={announcementHref}>
          {announcementLabel} <Arrow />
        </Link>
      </div>

      <header className="site-header auth-header">
        <Link href="/" className="brand" aria-label="Lumae home">
          lumae<span>.</span>
        </Link>
        <div className="header-actions auth-header-actions">
          <Link className="login-link" href={homeHref}>
            {homeLabel}
          </Link>
          <Link className="button button-small button-dark" href={switchHref}>
            {switchLabel} <Arrow />
          </Link>
        </div>
      </header>

      <section className={`auth-shell auth-shell-${mode}`}>
        <aside className="auth-copy-panel">
          <p className="eyebrow">
            <span />
            {eyebrow}
          </p>
          <h1>{title}</h1>
          <p className="auth-lede">{lead}</p>

          <div className="auth-highlight-list" aria-label="Key benefits">
            {highlights.map((item, index) => (
              <article className="auth-highlight" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="auth-metric-grid" aria-label="Product proof">
            {metrics.map((metric) => (
              <div className="auth-metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>

          <div className="auth-preview">
            <span className="auth-preview-tag">{previewTag}</span>
            <strong>{previewTitle}</strong>
            <p>{previewCopy}</p>
            <small>{previewFooter}</small>
          </div>
        </aside>

        <div className="auth-form-panel">
          <div className="auth-form-card">
            <div className="auth-form-header">
              <p className="eyebrow">
                <span />
                {mode === "signup" ? "Create your account" : "Welcome back"}
              </p>
              <h2>{mode === "signup" ? "Start your template workspace" : "Pick up where you left off"}</h2>
              <p>
                {mode === "signup"
                  ? "Create a clean workspace for invitations, guest lists, and polished event pages."
                  : "Your drafts, templates, and RSVP updates stay right where you left them."}
              </p>
            </div>

            {children}
          </div>
        </div>
      </section>
    </main>
  );
}
