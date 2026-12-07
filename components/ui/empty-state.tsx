import type { ReactNode } from "react";
import { Card } from "./card";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <Card className="empty-state">
      <p className="empty-state__eyebrow">Foundation ready</p>
      <h2>{title}</h2>
      <p>{description}</p>
      {action ? <div className="empty-state__action">{action}</div> : null}
    </Card>
  );
}
