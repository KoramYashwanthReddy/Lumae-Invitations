import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export default function AssetsPage() {
  return (
    <AppShell
      title="Assets"
      description="Upload, catalog, and reuse media once the asset pipeline is added."
      actions={<Button variant="secondary">Upload asset</Button>}
    >
      <section className="grid grid--split">
        <Card className="surface-card">
          <Badge tone="neutral">Asset library</Badge>
          <h2>Storage and metadata are not wired yet.</h2>
          <p>
            The asset module will later cover uploads, thumbnails, versions,
            scanning, and CDN delivery.
          </p>
        </Card>
        <EmptyState
          title="No uploads yet"
          description="This route exists so the platform shell already has a home for media workflows."
        />
      </section>
    </AppShell>
  );
}
