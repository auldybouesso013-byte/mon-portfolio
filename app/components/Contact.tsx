"use client";

import { useState, type FormEvent } from "react";
import { Clock } from "./Live";

const EMAIL = "ermeilauldyb@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [sending, setSending] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setFeedback("Copie impossible sur ce navigateur.");
    }
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setFeedback("");
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result: { error?: string } = await response.json();
      if (!response.ok) {
        setFeedback(result.error || "Envoi échoué. Réessaie.");
        return;
      }
      form.reset();
      setFeedback("Message envoyé, merci !");
    } catch {
      setFeedback("Serveur injoignable. Réessaie plus tard.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div className="contact-info">
          <h2 className="rise">Un projet en tête ?</h2>
          <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <div className="row">
            <button className="btn dark" type="button" onClick={copyEmail}>
              {copied ? "Adresse copiée" : "Copier l’adresse"}
            </button>
            <a className="btn outline" href="tel:065609938">065609938</a>
          </div>
          <p>Brazzaville, il est <Clock /></p>
        </div>
        <form onSubmit={submit}>
          <label>Nom<input name="name" autoComplete="name" maxLength={100} required /></label>
          <label>E-mail<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
          <label>Message<textarea name="message" rows={4} maxLength={5000} required /></label>
          <div className="row">
            <button className="btn dark" type="submit" disabled={sending}>{sending ? "Envoi..." : "Envoyer"}</button>
            <span role="status">{feedback}</span>
          </div>
        </form>
      </div>
    </section>
  );
}
