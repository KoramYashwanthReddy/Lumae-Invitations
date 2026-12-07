import type { Metadata } from "next";
import { AuthForm } from "../auth-form";
import { AuthShell } from "../auth-shell";

export const metadata: Metadata = {
  title: "Sign up | Lumae",
  description: "Create a Lumae workspace and start building polished invitation templates.",
};

const highlights = [
  {
    title: "Brand-ready from the first click",
    copy: "Start from the same elegant system as the homepage and keep every template on-brand.",
  },
  {
    title: "Set up once, use everywhere",
    copy: "Your workspace, guest list, and event details stay organized in one clean flow.",
  },
  {
    title: "Launch without friction",
    copy: "Create a template in minutes and move straight into invitations and RSVPs.",
  },
];

const metrics = [
  { value: "12 min", label: "average setup" },
  { value: "24", label: "starter templates" },
  { value: "4.9/5", label: "host satisfaction" },
];

export default function SignupPage() {
  return (
    <AuthShell
      mode="signup"
      announcement="The invitation studio is open for new accounts."
      announcementHref="/"
      announcementLabel="Browse templates"
      homeLabel="Home"
      homeHref="/"
      switchLabel="Sign in"
      switchHref="/login"
      eyebrow="Create your account"
      title={
        <>
          Turn a blank page into a polished invite in minutes.
        </>
      }
      lead="Pick a template, shape the copy, and launch a create-template flow that feels as considered as the rest of Lumae."
      highlights={highlights}
      metrics={metrics}
      previewTag="Template workspace"
      previewTitle="Berry Nice"
      previewCopy="A warm, editorial starting point for birthdays, dinners, weddings, and everything in between."
      previewFooter="Setup is fast. Customization is deep."
    >
      <AuthForm mode="signup" />
    </AuthShell>
  );
}
