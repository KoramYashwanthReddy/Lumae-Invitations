import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <main className="error-screen">
      <Card className="error-screen__card">
        <p className="error-screen__eyebrow">404</p>
        <h1>That page does not exist.</h1>
        <p>The route may have moved, or the module is not implemented yet.</p>
        <Button asLink href="/">
          Return to home
        </Button>
      </Card>
    </main>
  );
}
