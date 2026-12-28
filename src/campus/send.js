// Brings a visitor's feedback to Varshini's inbox with one click. A website cannot send email by itself, so Web3Forms does the sending.
// Its key belongs to Varshini's address and can only be used to write to her, so it may be public.
// Without a key, or if sending fails, the same words open as a ready-written email in the visitor's own account.
import { personalInfo } from "../data";

// Kept in .env.local as VITE_WEB3FORMS_KEY.
const KEY = import.meta.env.VITE_WEB3FORMS_KEY || "";
export const oneClick = KEY !== "";

export const RATINGS = ["Not for me", "It was okay", "Good", "Very good", "Loved it"];
const SUBJECT = "Feedback on your 3D portfolio";

const letter = ({ message, rating, name }) =>
  ["Hi Varshini,", message, rating ? `My rating: ${rating} out of 5 (${RATINGS[rating - 1]})` : "", name ? `From ${name}` : ""].filter(Boolean).join("\n\n");

export const gmailLink = (form) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(letter(form))}`;
export const mailLink = (form) => `mailto:${personalInfo.email}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(letter(form))}`;

export async function sendNow(form) {
  const reply = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: KEY,
      subject: SUBJECT,
      from_name: form.name || "A visitor of your portfolio",
      Message: form.message,
      Rating: form.rating ? `${form.rating} out of 5 (${RATINGS[form.rating - 1]})` : "Not given",
      Name: form.name || "Not given",
    }),
    keepalive: true, // goes on even if the visitor closes the page
    signal: AbortSignal.timeout(20000),
  });
  const answer = await reply.json().catch(() => ({}));
  if (!reply.ok || answer.success !== true) throw new Error(answer.message || answer.body?.message || `Status ${reply.status}`);
}
