"use client";

import { FormEvent, useMemo, useState } from "react";
import { bookable } from "@/lib/content";

type InquiryFormProps = {
  intent: "book" | "contact";
  initialExperience?: string;
};

export function InquiryForm({ intent, initialExperience = "" }: InquiryFormProps) {
  const [sent, setSent] = useState(false);
  const defaultExperience = useMemo(() => {
    return bookable.some((item) => item.id === initialExperience)
      ? initialExperience
      : "";
  }, [initialExperience]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const contact = String(data.get("contact") ?? "").trim();
    if (!name || !contact) return;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-sm border border-gold/40 bg-forest-card p-6" role="status">
        <p className="font-display text-3xl text-bone">Request received.</p>
        <p className="mt-3 leading-7 text-moss">
          This preview holds the request on this page. The lodge will confirm
          dates, license needs, and the deposit before anything is booked.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="grid gap-2 text-sm">
        <span className="text-bone">Name</span>
        <input
          name="name"
          required
          autoComplete="name"
          className="rounded-sm border border-gold/30 bg-forest-deep px-3 py-3 text-bone"
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="text-bone">Phone or email</span>
        <input
          name="contact"
          required
          autoComplete="tel"
          className="rounded-sm border border-gold/30 bg-forest-deep px-3 py-3 text-bone"
        />
      </label>
      <label className="grid gap-2 text-sm">
        <span className="text-bone">Experience</span>
        <select
          name="experience"
          defaultValue={defaultExperience}
          className="rounded-sm border border-gold/30 bg-forest-deep px-3 py-3 text-bone"
        >
          <option value="">Not sure yet</option>
          {bookable.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} · {item.detail} · {item.priceLabel}
            </option>
          ))}
        </select>
      </label>
      {intent === "book" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm">
            <span className="text-bone">Preferred date</span>
            <input
              name="date"
              type="date"
              className="rounded-sm border border-gold/30 bg-forest-deep px-3 py-3 text-bone"
            />
          </label>
          <label className="grid gap-2 text-sm">
            <span className="text-bone">Party size</span>
            <input
              name="party"
              type="number"
              min={1}
              max={12}
              defaultValue={2}
              className="rounded-sm border border-gold/30 bg-forest-deep px-3 py-3 text-bone"
            />
          </label>
        </div>
      ) : null}
      <label className="grid gap-2 text-sm">
        <span className="text-bone">Note</span>
        <textarea
          name="note"
          rows={4}
          className="rounded-sm border border-gold/30 bg-forest-deep px-3 py-3 text-bone"
          placeholder={
            intent === "book"
              ? "Class, season, or how you want the day to run."
              : "Ask about the land, a date, or a group."
          }
        />
      </label>
      <button
        type="submit"
        className="rounded-sm bg-gold px-5 py-3 font-semibold text-forest hover:bg-gold-bright"
      >
        {intent === "book" ? "Request this date" : "Send to the lodge"}
      </button>
    </form>
  );
}
