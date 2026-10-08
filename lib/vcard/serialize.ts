export interface VCardFields {
  firstName: string;
  lastName: string;
  organization: string;
  phone: string;
  email: string;
  website: string;
}

function escapeValue(value: string) {
  return value.trim().replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

export function serializeVCard(fields: VCardFields) {
  const first = escapeValue(fields.firstName);
  const last = escapeValue(fields.lastName);
  const lines = ["BEGIN:VCARD", "VERSION:3.0", `N:${last};${first};;;`, `FN:${[first, last].filter(Boolean).join(" ") || "Contact"}`];
  if (fields.organization.trim()) lines.push(`ORG:${escapeValue(fields.organization)}`);
  if (fields.phone.trim()) lines.push(`TEL;TYPE=CELL:${escapeValue(fields.phone)}`);
  if (fields.email.trim()) lines.push(`EMAIL:${escapeValue(fields.email)}`);
  if (fields.website.trim()) lines.push(`URL:${escapeValue(fields.website)}`);
  lines.push("END:VCARD");
  return `${lines.join("\r\n")}\r\n`;
}
