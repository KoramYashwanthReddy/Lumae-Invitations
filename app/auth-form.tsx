"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import type { FormEvent } from "react";
import { useState } from "react";

type AuthFormProps = {
  mode: "login" | "signup";
};

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [remember, setRemember] = useState(false);

  const isSignup = mode === "signup";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(isSignup ? "/login?created=1" : "/");
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {isSignup ? (
        <div className="auth-field-grid">
          <label className="auth-field">
            <span>Full name</span>
            <input type="text" name="name" placeholder="Maya Jones" required />
          </label>
          <label className="auth-field">
            <span>Work email</span>
            <input type="email" name="email" placeholder="maya@studio.com" required />
          </label>
          <label className="auth-field">
            <span>Workspace name</span>
            <input type="text" name="workspace" placeholder="Lumae Studio" required />
          </label>
          <label className="auth-field">
            <span>Template focus</span>
            <select name="template" defaultValue="wedding">
              <option value="wedding">Wedding</option>
              <option value="birthday">Birthday</option>
              <option value="dinner">Dinner</option>
              <option value="baby-shower">Baby shower</option>
            </select>
          </label>
        </div>
      ) : (
        <>
          <label className="auth-field">
            <span>Email address</span>
            <input type="email" name="email" placeholder="maya@studio.com" required />
          </label>
          <label className="auth-field">
            <span>Password</span>
            <input type="password" name="password" placeholder="••••••••" required />
          </label>
        </>
      )}

      <div className="auth-row">
        <label className="auth-check">
          <input
            type="checkbox"
            checked={remember}
            required={isSignup}
            onChange={(event) => setRemember(event.target.checked)}
          />
          <span>
            {isSignup
              ? "I agree to the terms and privacy policy"
              : "Keep me signed in on this device"}
          </span>
        </label>

        {!isSignup ? (
          <Link className="auth-link" href="/signup">
            Need an account?
          </Link>
        ) : (
          <Link className="auth-link" href="/login">
            Already have one?
          </Link>
        )}
      </div>

      <button className="button auth-submit" type="submit">
        {isSignup ? "Create template" : "Sign in"} <Arrow />
      </button>

      <div className="auth-footer">
        <p>
          {isSignup
            ? "You can personalize every detail after sign up."
            : "Forgot your password? We can help you reset it in a minute."}
        </p>
        {!isSignup ? (
          <a className="auth-footer-link" href="mailto:hello@lumae.example">
            Reset with email <Arrow />
          </a>
        ) : (
          <Link className="auth-footer-link" href="/login">
            Go to sign in <Arrow />
          </Link>
        )}
      </div>
    </form>
  );
}
