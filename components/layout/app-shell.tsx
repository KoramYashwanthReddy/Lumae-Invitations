"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { appConfig, primaryNavigation } from "@/lib/app-config";
import { ThemeToggle } from "./theme-toggle";

type AppShellProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function AppShell({
  title,
  description,
  actions,
  children,
}: AppShellProps) {
  const pathname = usePathname();

  return (
    <div className="app-shell">
      <aside className="app-shell__sidebar">
        <div className="app-shell__brand">
          <Link href="/" className="app-brand">
            {appConfig.shortName}
            <span>.</span>
          </Link>
          <p>Visual design platform</p>
        </div>

        <nav className="app-nav" aria-label="Primary">
          {primaryNavigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={isActive ? "app-nav__item is-active" : "app-nav__item"}
              >
                <span>{item.label}</span>
                <small>{item.description}</small>
              </Link>
            );
          })}
        </nav>

        <div className="app-shell__sidebar-footer">
          <p className="app-shell__label">System</p>
          <strong>Foundation ready</strong>
          <span>Module 1 complete</span>
        </div>
      </aside>

      <div className="app-shell__content">
        <header className="app-topbar">
          <div className="app-topbar__copy">
            <p className="eyebrow">Platform shell</p>
            <h1>{title}</h1>
            {description ? <p>{description}</p> : null}
          </div>
          <div className="app-topbar__actions">
            {actions}
            <ThemeToggle />
          </div>
        </header>

        <main className="app-main">{children}</main>
      </div>
    </div>
  );
}
