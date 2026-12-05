"use client";

import { FormEvent, useMemo, useState } from "react";
import { bookable } from "@/lib/content";

type InquiryFormProps = {
  intent: "book" | "contact";
  initialExperience?: string;
};

export function InquiryForm({ intent, initialExperience = "" }: InquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const defaultExperience = useMemo(() => {
    return bookable.some((item) => item.id === initialExperience)
      ? initialExperience
      : "";
  }, [initialExperience]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent,
          name: data.get("name"),
          contact: data.get("contact"),
          experience: data.get("experience"),
          date: data.get("date") ?? "",
          party: data.get("party") ?? "",
          note: data.get("note") ?? "",
          company: data.get("company") ?? "",
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(payload.error || "The lodge book did not take the request.");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setMessage("The lodge book did not take the request. Check the connection and try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-sm border border-gold/40 bg-forest-card p-6" role="status">
        <p className="font-display text-3xl text-bone">Request saved.</p>
        <p className="mt-3 leading-7 text-moss">
          The lodge has this request. It is not a confirmed date. We still check
          season, license, water, and the deposit before anything is booked.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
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
          autoComplete="on"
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
      {status === "error" ? (
        <p className="text-sm text-gold-bright" role="alert">
          {message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-sm bg-gold px-5 py-3 font-semibold text-forest hover:bg-gold-bright disabled:opacity-60"
      >
        {status === "sending"
          ? "Sending"
          : intent === "book"
            ? "Request this date"
            : "Send to the lodge"}
      </button>
      <p className="text-xs leading-5 text-moss">
        A saved request still waits on season, license, and a deposit. We do not
        charge this form.
      </p>
    </form>
  );
}
