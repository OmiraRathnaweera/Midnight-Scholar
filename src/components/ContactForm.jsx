import { useState } from "react";
import emailjs from "@emailjs/browser";

// ─── Config ────────────────────────────────────────────────
const SERVICE_ID  = "service_bxsd4fh";   // ← paste your EmailJS Service ID
const TEMPLATE_ID = "template_6cea9uq";  // ← paste your EmailJS Template ID
const PUBLIC_KEY  = "tV9jPIbLYWdZNhD-1";      // ← paste your EmailJS Public Key
const TO_EMAIL    = "midnightscholarlk@gmail.com"; // ← change to recipient email

// ───────────────────────────────────────────────────────────

const COLORS = {
  navy: "#0D1B3E",
  gold: "#C9922A",
  goldLight: "#E8AF48",
  white: "#FFFFFF",
  text: "#2C2A1E",
  textMuted: "#6B6760",
};

const SERVICES = [
  "Assignment Writing",
  "Dissertation Writing",
  "Thesis Help",
  "Essay Writing",
  "Report Writing",
  "SOP Writing",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const validate = () => {
    if (!form.name.trim()) return "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return "Please enter a valid email address.";
    if (!form.service) return "Please select a service.";
    if (form.message.trim().length < 20)
      return "Please describe your requirements (at least 20 characters).";
    return null;
  };

  const handleSubmit = async () => {
    const err = validate();
    if (err) {
      setErrorMsg(err);
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          to_email:   TO_EMAIL,
          from_name:  form.name,
          from_email: form.email,
          service:    form.service,
          message:    form.message,
        },
        PUBLIC_KEY
      );
      setStatus("success");
      setForm({ name: "", email: "", service: "", message: "" });
    } catch (e) {
      console.error(e);
      setErrorMsg(
        "Failed to send. Please contact us directly on WhatsApp."
      );
      setStatus("error");
    }
  };

  const inputStyle = {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 14,
    width: "100%",
    padding: "12px 16px",
    border: "1.5px solid #D9D4CA",
    borderRadius: 6,
    background: COLORS.white,
    color: COLORS.text,
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  const focusGold = (e) => (e.target.style.borderColor = COLORS.gold);
  const blurReset = (e) => (e.target.style.borderColor = "#D9D4CA");

  // ── Success screen ──────────────────────────────────────
  if (status === "success") {
    return (
      <div
        style={{
          background: COLORS.white,
          borderRadius: 12,
          padding: 48,
          border: "1px solid #E8E4DC",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            background: "rgba(39,174,96,0.1)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
          }}
        >
          <i className="fas fa-check" style={{ fontSize: 28, color: "#27ae60" }} />
        </div>
        <h3
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 20,
            fontWeight: 600,
            color: COLORS.navy,
            marginBottom: 10,
          }}
        >
          Message sent!
        </h3>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14,
            color: COLORS.textMuted,
            lineHeight: 1.7,
            marginBottom: 28,
          }}
        >
          Thanks for reaching out. We'll get back to you within 24 hours.
        </p>
        <button
          onClick={() => setStatus("idle")}
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            fontSize: 14,
            background: "none",
            border: `1.5px solid ${COLORS.navy}`,
            borderRadius: 4,
            color: COLORS.navy,
            padding: "10px 24px",
            cursor: "pointer",
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  // ── Form ────────────────────────────────────────────────
  return (
    <div
      style={{
        background: COLORS.white,
        borderRadius: 12,
        padding: 36,
        border: "1px solid #E8E4DC",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

        {/* Name + Email */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <input
            style={inputStyle}
            placeholder="Your Name"
            value={form.name}
            onChange={set("name")}
            disabled={status === "sending"}
            onFocus={focusGold}
            onBlur={blurReset}
          />
          <input
            style={inputStyle}
            placeholder="Email Address"
            type="email"
            value={form.email}
            onChange={set("email")}
            disabled={status === "sending"}
            onFocus={focusGold}
            onBlur={blurReset}
          />
        </div>

        {/* Service */}
        <select
          style={inputStyle}
          value={form.service}
          onChange={set("service")}
          disabled={status === "sending"}
          onFocus={focusGold}
          onBlur={blurReset}
        >
          <option value="">Select a Service</option>
          {SERVICES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        {/* Message */}
        <textarea
          style={{ ...inputStyle, resize: "vertical" }}
          rows={4}
          placeholder="Tell us about your assignment, subject, deadline, and any other details…"
          value={form.message}
          onChange={set("message")}
          disabled={status === "sending"}
          onFocus={focusGold}
          onBlur={blurReset}
        />

        {/* Error */}
        {status === "error" && errorMsg && (
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              color: "#e74c3c",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <i className="fas fa-exclamation-circle" />
            {errorMsg}
          </div>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={status === "sending"}
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            fontSize: 15,
            background: status === "sending" ? COLORS.textMuted : COLORS.gold,
            color: COLORS.white,
            border: "none",
            borderRadius: 4,
            cursor: status === "sending" ? "not-allowed" : "pointer",
            padding: "14px 0",
            width: "100%",
            marginTop: 4,
            transition: "background 0.2s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
          onMouseEnter={(e) => {
            if (status !== "sending") e.currentTarget.style.background = COLORS.goldLight;
          }}
          onMouseLeave={(e) => {
            if (status !== "sending") e.currentTarget.style.background = COLORS.gold;
          }}
        >
          {status === "sending" ? (
            <>
              <i className="fas fa-circle-notch fa-spin" style={{ fontSize: 14 }} />
              Sending…
            </>
          ) : (
            <>
              Send Message &nbsp;
              <i className="fas fa-paper-plane" />
            </>
          )}
        </button>

      </div>
    </div>
  );
}