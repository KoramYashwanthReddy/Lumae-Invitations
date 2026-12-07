import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const projects = [
  {
    name: "Brand launch kit",
    status: "Draft",
    updated: "Updated 2 hours ago",
  },
  {
    name: "Event invite system",
    status: "Scaffold",
    updated: "Updated today",
  },
  {
    name: "Social template pack",
    status: "Planned",
    updated: "Updated yesterday",
  },
];

export default function ProjectsPage() {
  return (
    <AppShell
      title="Projects"
      description="A future-ready project surface for designs, folders, and document organization."
      actions={<Button>Create project</Button>}
    >
      <section className="stack">
        {projects.map((project) => (
          <Card key={project.name} className="list-row">
            <div>
              <strong>{project.name}</strong>
              <p>{project.updated}</p>
            </div>
            <Badge>{project.status}</Badge>
          </Card>
        ))}
      </section>
    </AppShell>
  );
}
