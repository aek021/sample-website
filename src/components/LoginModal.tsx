"use client";

import { useState } from "react";
import { LOGIN_MODAL_CONTENT } from "@/content/loginModal";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
}

export function LoginModal({ open, onClose }: LoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setMessage(LOGIN_MODAL_CONTENT.demoPortalPreviewPleaseContactYour);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg border border-border bg-background p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
              {LOGIN_MODAL_CONTENT.clientPortal}</p>
            <h2
              id="login-modal-title"
              className="mt-1 text-2xl font-bold tracking-tight text-foreground"
            >
              {LOGIN_MODAL_CONTENT.signInToTelemko}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={LOGIN_MODAL_CONTENT.closeLoginModal}
            className="inline-flex h-8 w-8 items-center justify-center rounded text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="portal-email" className="mb-1.5 block text-xs font-semibold text-foreground">
              {LOGIN_MODAL_CONTENT.workEmail}</label>
            <input
              id="portal-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage(null);
              }}
              placeholder={LOGIN_MODAL_CONTENT.nameCompanyCom}
              className="h-11 w-full rounded border border-border-strong bg-background px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="portal-password" className="mb-1.5 block text-xs font-semibold text-foreground">
              {LOGIN_MODAL_CONTENT.password}</label>
            <input
              id="portal-password"
              type="password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setMessage(null);
              }}
              placeholder={LOGIN_MODAL_CONTENT.enterYourPassword}
              className="h-11 w-full rounded border border-border-strong bg-background px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
            />
          </div>

          {message && (
            <p className="rounded border border-brand/25 bg-brand-soft px-3.5 py-2.5 text-xs leading-relaxed text-brand">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center rounded-[4px] bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            {LOGIN_MODAL_CONTENT.login}</button>
        </form>
      </div>
    </div>
  );
}
