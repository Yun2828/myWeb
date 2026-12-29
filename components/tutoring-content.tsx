"use client";

import { FormEvent, useState } from "react";

const services = [
  { name: "Computer Science", description: "Programming, data structures, algorithms, object-oriented programming, and web development." },
  { name: "Mathematics", description: "Linear algebra, multivariable calculus, statistics, and mathematical problem-solving." },
  { name: "Academic Consultation", description: "Educational pathways, academic planning, and navigating opportunities in the United States." },
  { name: "Technical Mentorship", description: "Independent learning habits, technical concepts, and a structured learning plan." },
] as const;

export function TutoringContent() {
  const [service, setService] = useState("Computer Science");
  const [error, setError] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const selectedService = String(form.get("service") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    if (!name || !email || !selectedService || !message) { setError("Please complete all fields."); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { setError("Please enter a valid email address."); return; }
    setError("");
    const subject = encodeURIComponent(`${selectedService} inquiry`);
    const body = encodeURIComponent(`Full name: ${name}\nEmail: ${email}\nSelected service: ${selectedService}\n\nLearning goals or questions:\n${message}`);
    window.location.href = `mailto:yunwaddyoo01@gmail.com?subject=${subject}&body=${body}`;
  };
  return <div className="tutoring-content-grid"><section className="tutoring-overview"><div className="tutoring-overview-inner"><h1>Tutoring and Consultation</h1><section className="teaching-indicators" aria-label="Teaching experience"><div><strong>200+</strong><span>Students mentored</span></div><div><strong>5+ years</strong><span>Teaching experience</span></div></section><p className="tutoring-award"><span aria-hidden="true">✦</span> Winner of STEM Tutor Award · 2025</p><div className="consultation-section-heading"><h2>Areas of Support</h2></div><div className="service-grid">{services.map((item) => <button type="button" className={`service-card ${service === item.name ? "is-selected" : ""}`} key={item.name} onClick={() => { setService(item.name); setError(""); }} aria-pressed={service === item.name}><h3>{item.name}</h3><p>{item.description}</p></button>)}</div></div></section><section className="tutoring-inquiry"><div className="tutoring-inquiry-inner"><p className="content-kicker">02 / CONTACT</p><h2>Get in touch.</h2><form onSubmit={submit} noValidate><label>Service<select name="service" value={service} onChange={(event) => setService(event.target.value)}>{services.map((item) => <option key={item.name}>{item.name}</option>)}<option>Other</option></select></label><label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label><label>Email<input name="email" type="email" autoComplete="email" placeholder="Your email" required /></label><label>Message<textarea name="message" rows={6} placeholder="What would you like help with?" required /></label>{error && <p className="inquiry-error" role="alert">{error}</p>}<button className="inquiry-submit" type="submit">Send inquiry by email</button><p className="inquiry-note">Opens a prepared email draft.</p></form></div></section></div>;
}
