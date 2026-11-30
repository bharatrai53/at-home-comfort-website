"use client";

import { useState } from "react";
import Link from "next/link";
import { buildTourSubmission, SMS_CONSENT_STATEMENT, SMS_CONSENT_TERMS, SMS_DISCLOSURE, SMS_DISCLOSURE_VERSION, TOUR_SOURCE } from "../lib/tourSubmission.mjs";
import { T, F } from "../tokens";
import { ADDRESS_LINE, MAPS_URL, MAP_EMBED_URL } from "../seo/site";
import { Ico } from "../components/Icons";
import { Section } from "../components/ui/Section";
import { SectionLabel } from "../components/ui/SectionLabel";
import { Reveal } from "../components/ui/Reveal";
import { PageSEO } from "../components/PageSEO";

export function ScheduleTourPage() {
  const [smsConsent, setSmsConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [fields, setFields] = useState({
    name: "",
    email: "",
    phone: "",
    relationship: "",
    message: "",
  });

  const inputStyle = {
    width: "100%",
    padding: "10px 14px",
    borderRadius: T.radius,
    border: `1px solid ${T.border}`,
    fontFamily: F.body,
    fontSize: 15,
    color: T.navy,
    boxSizing: "border-box",
    background: T.cream,
  };

  const labelStyle = {
    fontFamily: F.body,
    fontSize: 12,
    fontWeight: 600,
    color: T.navy,
    display: "block",
    marginBottom: 4,
    letterSpacing: "0.05em",
  };

  const cardStyle = { flex: 1, minWidth: 0, background: T.white, borderRadius: T.radiusLg, border: `1px solid ${T.border}`, boxShadow: "0 4px 24px rgba(0,0,0,0.04)" };

  const updateField = (key) => (event) => {
    setFields((current) => ({ ...current, [key]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (submitting) return;
    setError(false);
    setSubmitting(true);
    fetch("/tour-form.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: buildTourSubmission(fields, smsConsent).toString(),
    })
      .then((response) => {
        if (!response.ok) throw new Error("Tour request failed");
        setSubmitted(true);
      })
      .catch(() => setError(true))
      .finally(() => setSubmitting(false));
  };

  return (
    <>
      <PageSEO
        title="Schedule a Tour | Assisted Living in Manteca, CA"
        description="Contact At Home Comfort Assisted Living to schedule a private tour and discuss care options for your loved one in Manteca, CA."
        path="/schedule-a-tour/"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Schedule a Tour", path: "/schedule-a-tour/" },
        ]}
      />
      <Section bg={T.cream} style={{ padding: "112px 24px 32px" }}>
        <div className="tour-layout">
          <Reveal style={{ display: "flex" }}>
            <div className="tour-form-card" style={{ ...cardStyle, padding: 24 }}>
              {submitted ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div style={{ width: 64, height: 64, borderRadius: "50%", background: T.goldMuted, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", color: T.gold }}>
                    <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h2 style={{ fontFamily: F.display, fontSize: 28, fontWeight: 600, color: T.navy, marginBottom: 10 }}>
                    Thank You
                  </h2>
                  <p style={{ fontFamily: F.body, fontSize: 16, color: T.textBody, lineHeight: 1.7 }}>
                    We have received your request and will reach out shortly to confirm a tour time.
                  </p>
                </div>
              ) : (
                <>
                  <h1 style={{ fontFamily: F.display, fontSize: 28, fontWeight: 600, color: T.navy, marginBottom: 4 }}>
                    Schedule a Tour
                  </h1>
                  <p style={{ fontFamily: F.body, fontSize: 14, color: T.textLight, marginBottom: 12, lineHeight: 1.6 }}>
                    Fill out the form below and we will reach out to confirm a time that works for you.
                  </p>
                  <form onSubmit={handleSubmit} name="tour-request" data-netlify="true" data-netlify-honeypot="bot-field">
                    <input type="hidden" name="form-name" value="tour-request" />
                    <input type="hidden" name="bot-field" />
                    <div className="tour-fields">
                    <div>
                      <label style={labelStyle} htmlFor="tour-name">Your Name</label>
                      <input id="tour-name" required type="text" name="name" value={fields.name} onChange={updateField("name")} style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle} htmlFor="tour-email">Email Address</label>
                      <input id="tour-email" required type="email" name="email" value={fields.email} onChange={updateField("email")} style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle} htmlFor="tour-phone">Phone Number</label>
                      <input id="tour-phone" required type="tel" name="phone" value={fields.phone} onChange={updateField("phone")} style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle} htmlFor="tour-relationship">Relationship to Resident</label>
                      <input id="tour-relationship" type="text" name="relationship" value={fields.relationship} onChange={updateField("relationship")} style={inputStyle} />
                    </div>
                    <div className="tour-message-field">
                      <label style={labelStyle} htmlFor="tour-message">Tell Us About Your Loved One</label>
                      <textarea id="tour-message" rows={2} name="message" value={fields.message} onChange={updateField("message")} style={{ ...inputStyle, resize: "vertical" }} />
                    </div>
                    </div>
                    <div style={{ margin: "0 0 16px", padding: "12px 14px", background: T.offWhite, borderRadius: T.radius }}>
                      <label htmlFor="tour-sms-consent" style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer" }}>
                        <input id="tour-sms-consent" name="sms-consent" type="checkbox" value="yes" checked={smsConsent} onChange={event => setSmsConsent(event.target.checked)} aria-describedby="tour-sms-terms" style={{ flexShrink: 0, width: 18, height: 18, marginTop: 1, accentColor: T.navy }} />
                        <span style={{ fontFamily: F.body, lineHeight: 1.4 }}>
                          <span style={{ display: "block", fontSize: 14, fontWeight: 600, color: T.navy }}>
                            Get tour reminders and updates by text <span style={{ fontSize: 12, fontWeight: 400, color: T.textBody }}>(optional)</span>
                          </span>
                          <span style={{ display: "block", marginTop: 4, fontSize: 12, color: T.textBody, lineHeight: 1.55 }}>{SMS_CONSENT_STATEMENT}</span>
                        </span>
                      </label>
                      <p id="tour-sms-terms" style={{ fontFamily: F.body, fontSize: 12, color: T.textBody, lineHeight: 1.55, margin: "2px 0 0 28px" }}>
                        {SMS_CONSENT_TERMS} I have read and acknowledge the <Link href="/privacy-policy/" target="_blank" rel="noopener noreferrer" aria-label="Privacy Policy (opens in a new tab)" style={{ color: T.navy, textDecoration: "underline" }}>Privacy Policy</Link>. Not required to request a tour.
                      </p>
                      <input type="hidden" name="sms-disclosure-version" value={SMS_DISCLOSURE_VERSION} />
                      <input type="hidden" name="sms-disclosure-text" value={SMS_DISCLOSURE} />
                      <input type="hidden" name="form-source" value={TOUR_SOURCE} />
                    </div>
                    {error ? <p role="alert" style={{ fontFamily: F.body, fontSize: 14, color: "#c0392b", marginBottom: 16 }}>Something went wrong. Please try again or call us directly.</p> : null}
                    <button type="submit" disabled={submitting} aria-busy={submitting} style={{ width: "100%", textAlign: "center", background: T.gold, color: T.white, border: "none", borderRadius: T.radius, padding: "14px 32px", fontFamily: F.body, fontSize: 15, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 20px rgba(196,154,82,0.25)" }}>
                      {submitting ? "Sending Request…" : "Submit Tour Request"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1} style={{ display: "flex" }}>
            <aside aria-labelledby="tour-visit-heading" style={{ ...cardStyle, padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <SectionLabel text="What to Expect" align="left" />
                <h2 id="tour-visit-heading" style={{ fontFamily: F.display, fontSize: 22, fontWeight: 600, color: T.navy, margin: "0 0 6px" }}>
                  Your Visit
                </h2>
                <p style={{ fontFamily: F.body, fontSize: 14, color: T.textBody, lineHeight: 1.6, margin: 0 }}>
                  Walk through the home, meet our care team, and get a feel for the daily rhythm. There is no pressure. This is about finding the right fit for your family.
                </p>
              </div>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { icon: Ico.phone, label: "925-605-6218", href: "tel:9256056218", note: "Fax (209) 647-2163" },
                  { icon: Ico.mail, label: "admin@athomecomfortliving.com", href: "mailto:admin@athomecomfortliving.com" },
                  { icon: Ico.location, label: ADDRESS_LINE, href: MAPS_URL, external: true },
                ].map((contact) => (
                  <li key={contact.label} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ width: 32, height: 32, borderRadius: 8, background: T.goldMuted, display: "flex", alignItems: "center", justifyContent: "center", color: T.gold, flexShrink: 0 }}>
                      {contact.icon}
                    </span>
                    <span style={{ minWidth: 0, lineHeight: 1.35 }}>
                      <a href={contact.href} {...(contact.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} style={{ fontFamily: F.body, fontSize: 14, fontWeight: 500, color: T.navy, textDecoration: "none", overflowWrap: "anywhere" }}>
                        {contact.label}
                      </a>
                      {contact.note ? <span style={{ display: "block", fontFamily: F.body, fontSize: 12, color: T.textBody }}>{contact.note}</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="tour-map" style={{ flex: 1, minHeight: 180, borderRadius: T.radius, overflow: "hidden", border: `1px solid ${T.border}`, background: T.cream }}>
                <iframe title={`Map showing ${ADDRESS_LINE}`} src={MAP_EMBED_URL} loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ display: "block", width: "100%", height: "100%", border: 0 }} />
              </div>
            </aside>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
