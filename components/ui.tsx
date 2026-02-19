"use client";

import * as React from "react";

export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-cream-50/80 backdrop-blur border border-cream-200 shadow-soft">
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="px-6 pt-6 pb-4">
      <div className="text-2xl font-semibold tracking-tight">{title}</div>
      <div className="mt-1 text-sm text-ink-500">{subtitle}</div>
    </div>
  );
}

export function CardContent({ children }: { children: React.ReactNode }) {
  return <div className="px-6 pb-6">{children}</div>;
}

export function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-sm font-medium text-ink-700">{children}</div>;
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={[
        "w-full rounded-2xl border border-cream-200 bg-cream-50/70 px-4 py-3",
        "outline-none focus:ring-2 focus:ring-cream-400/70 focus:border-cream-300",
        "placeholder:text-ink-500/60",
        props.className ?? "",
      ].join(" ")}
    />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={[
        "w-full rounded-2xl border border-cream-200 bg-cream-50/70 px-4 py-3",
        "outline-none focus:ring-2 focus:ring-cream-400/70 focus:border-cream-300",
        props.className ?? "",
      ].join(" ")}
    />
  );
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={[
        "w-full min-h-[110px] rounded-2xl border border-cream-200 bg-cream-50/70 px-4 py-3",
        "outline-none focus:ring-2 focus:ring-cream-400/70 focus:border-cream-300",
        "placeholder:text-ink-500/60",
        props.className ?? "",
      ].join(" ")}
    />
  );
}

export function Button(
  props: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" }
) {
  const variant = props.variant ?? "primary";
  return (
    <button
      {...props}
      className={[
        "rounded-2xl px-4 py-3 text-sm font-semibold transition active:scale-[0.99]",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        variant === "primary"
          ? "bg-ink-900 text-cream-50 shadow-soft hover:opacity-95"
          : "border border-cream-200 bg-cream-50/60 hover:bg-cream-100",
        props.className ?? "",
      ].join(" ")}
    />
  );
}

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-cream-200 bg-cream-50/70 px-3 py-1 text-xs text-ink-700">
      {children}
    </span>
  );
}

export function Divider() {
  return <div className="my-5 h-px w-full bg-cream-200" />;
}
