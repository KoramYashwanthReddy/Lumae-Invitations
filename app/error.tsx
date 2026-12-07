"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  return (
    <main className="error-screen">
      <Card className="error-screen__card">
        <p className="error-screen__eyebrow">Something went wrong</p>
        <h1>We could not render this view.</h1>
        <p>{error.message}</p>
        {error.digest ? <code>Digest: {error.digest}</code> : null}
        <div className="error-screen__actions">
          <Button onClick={reset}>Try again</Button>
          <Button asLink variant="secondary" href="/">
            Go home
          </Button>
        </div>
      </Card>
    </main>
  );
}
