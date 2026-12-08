"use client";

import { FormEvent, MouseEvent, useState } from "react";
import { company, type Project } from "@/lib/content";

export function EnquiryForm({
  projects,
  initialProject = "",
}: {
  projects: Pick<Project, "slug" | "name">[];
  initialProject?: string;
}) {
  const [error, setError] = useState("");

  function payload(form: HTMLFormElement) {
    const fields = new FormData(form);
    const name = String(fields.get("name") || "").trim();
    const phone = String(fields.get("phone") || "").trim();
    const email = String(fields.get("email") || "").trim();
    const project = String(fields.get("project") || "").trim();
    const message = String(fields.get("message") || "").trim();
    if (name.length < 2) return { error: "Please enter your name." };
    if (!/^[0-9+\s()-]{8,}$/.test(phone)) return { error: "Please enter a phone number we can call." };
    const projectName = projects.find((item) => item.slug === project)?.name || "General enquiry";
    const text = [
      `Hello, I'm ${name}.`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : "",
      `Project: ${projectName}`,
      message ? `\n${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return { text, name, phone, email, projectName };
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = payload(event.currentTarget);
    if ("error" in result && result.error) {
      setError(result.error);
      return;
    }
    if (!("text" in result) || !result.text) return;
    setError("");
    window.location.href = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(result.text)}`;
  }

  function emailInstead(event: MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form;
    if (!form) return;
    const result = payload(form);
    if ("error" in result && result.error) {
      setError(result.error);
      return;
    }
    if (!("text" in result) || !result.text) return;
    setError("");
    const subject = encodeURIComponent(`Plot enquiry — ${result.projectName}`);
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${encodeURIComponent(result.text)}`;
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div>
        <h2>Plan a visit</h2>
        <p className="form-note" style={{ marginTop: 6 }}>
          This opens WhatsApp with your message ready. The website does not store it.
        </p>
      </div>
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" inputMode="tel" required />
      </label>
      <label>
        Email <span style={{ fontWeight: 500, color: "var(--muted)" }}>(optional)</span>
        <input name="email" type="email" autoComplete="email" />
      </label>
      <label>
        Project
        <select name="project" defaultValue={initialProject}>
          <option value="">General enquiry</option>
          {projects.map((project) => (
            <option key={project.slug} value={project.slug}>
              {project.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Message <span style={{ fontWeight: 500, color: "var(--muted)" }}>(optional)</span>
        <textarea name="message" placeholder="Plot size, budget, or a time to visit the site." />
      </label>
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn" type="submit">
        Send on WhatsApp
      </button>
      <button className="btn btn-line" type="button" onClick={emailInstead}>
        Email this enquiry
      </button>
    </form>
  );
}
