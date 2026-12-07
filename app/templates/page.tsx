import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const templates = [
  "Presentation starter",
  "Instagram story",
  "Invitation frame",
  "Pitch deck",
  "Certificate",
  "Flyer",
];

export default function TemplatesPage() {
  return (
    <AppShell
      title="Templates"
      description="A structured template catalog with categories, editable regions, and reusable design systems."
    >
      <section className="grid grid--cards">
        {templates.map((template) => (
          <Card key={template} className="template-card">
            <Badge tone="accent">Template</Badge>
            <h2>{template}</h2>
            <p>Template engine scaffolding will live here in the next phase.</p>
          </Card>
        ))}
      </section>
    </AppShell>
  );
}
