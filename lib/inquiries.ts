import { neon } from "@neondatabase/serverless";
import { bookable } from "@/lib/content";

const experiences = new Set(bookable.map((item) => item.id));

export type InquiryInput = {
  intent: "book" | "contact";
  name: string;
  contact: string;
  experience: string;
  date: string;
  party: string;
  note: string;
  company: string;
};

export type InquiryRow = {
  intent: "book" | "contact";
  name: string;
  contact: string;
  experience: string | null;
  preferredDate: string | null;
  partySize: number | null;
  note: string | null;
};

export function parseInquiry(body: unknown): InquiryRow | { error: string } {
  if (!body || typeof body !== "object") return { error: "Send the request as JSON." };
  const raw = body as Partial<InquiryInput>;
  if (typeof raw.company === "string" && raw.company.trim() !== "") {
    return { error: "Rejected." };
  }
  if (raw.intent !== "book" && raw.intent !== "contact") {
    return { error: "Choose a booking or a contact request." };
  }
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const contact = typeof raw.contact === "string" ? raw.contact.trim() : "";
  const experience = typeof raw.experience === "string" ? raw.experience.trim() : "";
  const date = typeof raw.date === "string" ? raw.date.trim() : "";
  const note = typeof raw.note === "string" ? raw.note.trim() : "";
  if (name.length < 2 || name.length > 80) return { error: "Enter the name we should ask for." };
  if (contact.length < 5 || contact.length > 120) {
    return { error: "Enter a phone number or email we can answer." };
  }
  if (experience && !experiences.has(experience)) {
    return { error: "Choose an experience from the list." };
  }
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { error: "Use a real preferred date." };
  }
  if (note.length > 1000) return { error: "Keep the note under 1000 characters." };
  let partySize: number | null = null;
  if (raw.intent === "book" && raw.party !== undefined && String(raw.party).trim() !== "") {
    const party = Number(raw.party);
    if (!Number.isInteger(party) || party < 1 || party > 12) {
      return { error: "Party size is 1 to 12." };
    }
    partySize = party;
  }
  return {
    intent: raw.intent,
    name,
    contact,
    experience: experience || null,
    preferredDate: date || null,
    partySize,
    note: note || null,
  };
}

export async function saveInquiry(row: InquiryRow) {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("STORE_UNAVAILABLE");
  }
  const sql = neon(databaseUrl);
  const inserted = await sql`
    insert into inquiries (
      intent,
      name,
      contact,
      experience,
      preferred_date,
      party_size,
      note
    )
    values (
      ${row.intent},
      ${row.name},
      ${row.contact},
      ${row.experience},
      ${row.preferredDate},
      ${row.partySize},
      ${row.note}
    )
    returning cast(id as text) as id
  `;
  const id = inserted[0]?.id;
  if (!id) throw new Error("STORE_FAILED");
  return id;
}
