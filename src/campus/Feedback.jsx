// Feedback.jsx: Varshini asks how the journey was. One click sends the answer to her inbox; the visitor can also skip it.
import { useEffect, useRef, useState } from "react";
import { RATINGS, gmailLink, mailLink, oneClick, sendNow } from "./send";

export default function Feedback({ onDone }) {
  const head = useRef(null);
  const words = useRef(null);
  const gmail = useRef(null);
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [empty, setEmpty] = useState(false);
  const [step, setStep] = useState(oneClick ? "ready" : "email"); // ready, sending, or email when it has to go by email

  useEffect(() => head.current.focus(), []);

  const form = { rating, message: message.trim(), name: name.trim() };
  const missing = () => {
    if (form.message) return false;
    setEmpty(true);
    words.current.focus();
    return true;
  };
  const send = async () => {
    if (step === "sending" || missing()) return;
    setStep("sending");
    try {
      await sendNow(form);
      onDone(true);
    } catch (error) {
      console.warn("Feedback was not sent:", error.message);
      setStep("email");
    }
  };
  // The link itself opens the email; here we only check that there is something to send, and let the story go on.
  const open = (e) => {
    if (missing()) e.preventDefault();
    else setTimeout(() => onDone(true), 600);
  };
  const failed = oneClick && step === "email";

  return (
    <form
      className="f-panel"
      aria-labelledby="f-title"
      onSubmit={(e) => {
        e.preventDefault();
        if (step === "email") gmail.current.click();
        else send();
      }}
    >
      <h2 id="f-title" ref={head} tabIndex={-1}>
        How was your journey?
      </h2>
      <fieldset>
        <legend>Your rating (optional)</legend>
        <div className="f-stars">
          {RATINGS.map((label, i) => (
            <label key={label} className={i < rating ? "on" : ""} title={label}>
              <input type="radio" name="rating" value={i + 1} checked={rating === i + 1} onChange={() => setRating(i + 1)} />
              <span aria-hidden="true">★</span>
              <span className="w-sr">{`${i + 1} out of 5, ${label}`}</span>
            </label>
          ))}
          <b aria-hidden="true">{rating ? RATINGS[rating - 1] : ""}</b>
        </div>
      </fieldset>
      <label className="f-field">
        <span>Your message to Varshini</span>
        <textarea
          ref={words}
          rows={2}
          maxLength={1200}
          value={message}
          aria-invalid={empty}
          aria-describedby="f-note"
          onChange={(e) => {
            setMessage(e.target.value);
            setEmpty(false);
          }}
        />
      </label>
      <label className="f-field">
        <span>Your name (optional)</span>
        <input type="text" autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <p id="f-note" className={`f-note ${empty ? "empty" : ""}`} role="status">
        {empty
          ? "Please write a few words first."
          : step === "ready"
            ? "This goes straight to Varshini’s inbox."
            : step === "sending"
              ? "Sending your message…"
              : `${failed ? "Sorry, that did not go through. " : ""}Your email opens with the message ready. Just press Send there.`}
      </p>
      <div className="w-row">
        {step === "email" ? (
          <>
            <a ref={gmail} className="w-btn" href={gmailLink(form)} target="_blank" rel="noopener noreferrer" onClick={open}>
              Send with Gmail
            </a>
            <a className="w-btn soft" href={mailLink(form)} onClick={open}>
              Other email app
            </a>
          </>
        ) : (
          <button className="w-btn" type="submit" disabled={step === "sending"}>
            {step === "sending" ? "Sending…" : "Send to Varshini"}
          </button>
        )}
        <button className="w-btn soft" type="button" disabled={step === "sending"} onClick={() => onDone(false)}>
          No thanks
        </button>
      </div>
    </form>
  );
}
