import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <AppShell
      title="Settings"
      description="Foundation-level preferences for theme, runtime, and platform information."
      actions={<Button variant="secondary">Manage preferences</Button>}
    >
      <section className="grid grid--split">
        <Card className="surface-card">
          <Badge tone="success">Theme</Badge>
          <h2>Light, dark, and system themes are ready.</h2>
          <p>Use the theme toggle in the shell to switch modes.</p>
        </Card>
        <Card className="surface-card">
          <Badge tone="neutral">Configuration</Badge>
          <h2>Runtime configuration is centralized.</h2>
          <p>
            The app now has a shared config, logger, and environment helper for
            future modules.
          </p>
        </Card>
      </section>
    </AppShell>
  );
}
