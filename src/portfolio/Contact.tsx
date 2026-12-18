import { useState, FormEvent } from "react";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { profile } from "./data";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (status === "sending") return;
    if (
      !String(data.get("name")).trim() ||
      String(data.get("message")).trim().length < 10
    ) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 18000);
    try {
      const response = await fetch(profile.form, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: controller.signal,
      });
      if (!response.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
  }
  return (
    <section id="contact" className="chapter">
      <span className="caption label">Hire me</span>
      <h2 data-reveal>
        Have an idea?
        <br />
        Let’s build something <em>meaningful.</em>
      </h2>
      <div className="reach">
        <div>
          <a className="under" href={"mailto:" + profile.email}>
            {profile.email}
            <ArrowUpRight />
          </a>
          <a className="blockPhone" href={"tel:" + profile.phone}>
            {profile.phone}
          </a>
          <div className="flex flex-wrap gap-6">
            <a href={profile.linkedin}>LinkedIn ↗</a>
            <a href={profile.github}>GitHub ↗</a>
            <a href={profile.resume} download>
              Résumé ↓
            </a>
          </div>
        </div>
        <form
          onSubmit={send}
          onInput={() => {
            if (status !== "sending") setStatus("idle");
          }}
        >
          <label>
            Your name
            <input name="name" required autoComplete="name" pattern=".*\S.*" />
          </label>
          <label>
            Email address
            <input type="email" name="email" required autoComplete="email" />
          </label>
          <label>
            Message <small>(10 characters minimum)</small>
            <textarea name="message" minLength={10} required rows={3} />
          </label>
          <button className="cta magnet" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
            <ArrowUpRight size={19} />
          </button>
          <p role="status">
            {status === "sent"
              ? "Thank you. Formspree accepted your message."
              : status === "error"
                ? "Check your name and message, then retry or email me directly."
                : ""}
          </p>
        </form>
      </div>
      <footer className="footer">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#intro" className="flex gap-2">
          Back to top <ArrowUp size={18} />
        </a>
      </footer>
    </section>
  );
}
