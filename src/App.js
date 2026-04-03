import { useState, useEffect, useRef } from "react";
import ChatBot from "./components/chatbot/Chatbot";
import LogoImg from "./assets/logo.png";
import ContactForm from "./components/ContactForm";

const COLORS = {
  navy: "#0D1B3E",
  navyLight: "#1a2d5a",
  gold: "#C9922A",
  goldLight: "#E8AF48",
  cream: "#F7F4EE",
  white: "#FFFFFF",
  text: "#2C2A1E",
  textMuted: "#6B6760",
  accent: "#3B5BA5",
};

const NAV_LINKS = ["Services", "About Us", "Reviews", "Pricing", "Contact Us"];

const SERVICES = [
  {
    icon: "fa-pen-nib",
    title: "Assignment Writing",
    desc: "Custom assignments tailored to your requirements with expert accuracy and originality.",
  },
  {
    icon: "fa-graduation-cap",
    title: "Dissertation Writing",
    desc: "Comprehensive support from proposal to final submission for your dissertation.",
  },
  {
    icon: "fa-book-open",
    title: "Thesis Help",
    desc: "Expert guidance and writing support throughout your entire thesis journey.",
  },
  {
    icon: "fa-feather-alt",
    title: "Essay Writing",
    desc: "Compelling, original essays crafted to meet your academic requirements and citation standards.",
  },
  {
    icon: "fa-file-alt",
    title: "Report Writing",
    desc: "Professionally structured academic and technical reports with clear analysis and sound conclusions.",
  },
  {
    icon: "fa-scroll",
    title: "SOP Writing",
    desc: "Persuasive Statements of Purpose designed to strengthen your applications.",
  },
];

const REVIEWS = [
  {
    name: "Anjali Karunarathna",
    subject: "Dissertation Writing",
    stars: 5,
    text: "Absolutely transformed my dissertation chapter. The depth of research and clarity of writing exceeded my expectations entirely.",
    id: "#2041882",
  },
  {
    name: "Rohan Balasooriya",
    subject: "Assignment Writing",
    stars: 5,
    text: "Fast turnaround without compromising quality. I submitted on time and got brilliant feedback from my lecturer.",
    id: "#1938471",
  },
  {
    name: "Charith Gamage",
    subject: "Thesis Help",
    stars: 4,
    text: "Very helpful with my literature review structure. Communication was smooth and revisions were handled quickly.",
    id: "#2209344",
  },
  {
    name: "Rashmi Perera",
    subject: "Essay Writing",
    stars: 5,
    text: "The essay was well-argued and properly cited. No AI-sounding fluff — exactly what I needed for my final submission.",
    id: "#1765023",
  },
  {
    name: "Piyumi Senanayake",
    subject: "SOP Writing",
    stars: 5,
    text: "My SOP went from generic to genuinely compelling. I got into my first-choice university. Truly grateful.",
    id: "#2387901",
  },
  {
    name: "Tharindu Wijesinghe",
    subject: "Report Writing",
    stars: 4,
    text: "Professional and detailed. The report was structured perfectly and the analysis was thorough and well-cited.",
    id: "#1499023",
  },
];

const PLANS = [
  {
    name: "Basic",
    price: "LKR 2,500",
    tag: "",
    desc: "Perfect for quick assignments",
    features: [
      "Single assignment",
      "3-day delivery",
      "1 free revision",
      "Plagiarism report",
    ],
  },
  {
    name: "Standard",
    price: "LKR 5,000",
    tag: "Most Popular",
    desc: "Ideal for essays & reports",
    features: [
      "Up to 3,000 words",
      "2-day delivery",
      "3 free revisions",
      "Plagiarism report",
      "Reference list included",
    ],
  },
  {
    name: "Premium",
    price: "LKR 8,000",
    tag: "",
    desc: "Comprehensive academic support",
    features: [
      "Thesis / Dissertation",
      "Priority delivery",
      "Unlimited revisions",
      "Plagiarism report",
      "Expert consultation",
      "SOP & letter support",
    ],
  },
];

const STATS = [
  { val: "1,200+", label: "Happy Students" },
  { val: "98%", label: "On-Time Delivery" },
  { val: "4.8★", label: "Average Rating" },
  { val: "6+", label: "Subjects Covered" },
];

// ─── Config ────────────────────────────────────────────────
// Change these to update where the modal links point
const WHATSAPP_LINK = "https://wa.me/94705230772";
const EMAIL_LINK = "mailto:midnightscholarlk@gmail.com";
// Set to true to show "Go to Contact Form" button, false to hide it
const SHOW_CONTACT_REDIRECT = true;
// ───────────────────────────────────────────────────────────

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Stars({ n }) {
  return (
    <span style={{ color: COLORS.gold, fontSize: 14 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <i
          key={i}
          className={`fas fa-star${i < n ? "" : "-half-alt"}`}
          style={{ marginRight: 2 }}
        />
      ))}
    </span>
  );
}

function AnimatedSection({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── Get Started Modal ─────────────────────────────────────
function GetStartedModal({ planName, onClose, onGoToContact }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Prevent body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999,
        background: "rgba(13, 27, 62, 0.75)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      {/* Card — stop clicks inside from closing */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: COLORS.white,
          borderRadius: 16,
          padding: "48px 40px",
          maxWidth: 460,
          width: "100%",
          textAlign: "center",
          position: "relative",
          boxShadow: "0 24px 80px rgba(13,27,62,0.3)",
          animation: "modalIn 0.25s ease",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "none",
            border: "none",
            cursor: "pointer",
            color: COLORS.textMuted,
            fontSize: 18,
            lineHeight: 1,
            padding: 4,
          }}
        >
          <i className="fas fa-times" />
        </button>

        {/* Icon */}
        <div
          style={{
            width: 64,
            height: 64,
            background: "rgba(201,146,42,0.12)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
          }}
        >
          <i
            className="fas fa-graduation-cap"
            style={{ fontSize: 26, color: COLORS.gold }}
          />
        </div>

        {/* Heading */}
        <h3
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 22,
            fontWeight: 700,
            color: COLORS.navy,
            marginBottom: 12,
          }}
        >
          Interested in the {planName} plan?
        </h3>

        {/* Message */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 15,
            color: COLORS.textMuted,
            lineHeight: 1.75,
            marginBottom: 32,
          }}
        >
          If you need any service, please contact us via{" "}
          <strong style={{ color: COLORS.navy }}>WhatsApp</strong> or{" "}
          <strong style={{ color: COLORS.navy }}>email</strong>. We'll get back
          to you quickly with a custom quote.
        </p>

        {/* Action buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* WhatsApp */}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              background: "#25D366",
              color: COLORS.white,
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              fontSize: 15,
              padding: "13px 0",
              borderRadius: 8,
              textDecoration: "none",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <i className="fab fa-whatsapp" style={{ fontSize: 18 }} />
            Chat on WhatsApp
          </a>

          {/* Email */}
          <a
            href={EMAIL_LINK}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              background: COLORS.navy,
              color: COLORS.white,
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              fontSize: 15,
              padding: "13px 0",
              borderRadius: 8,
              textDecoration: "none",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <i className="fas fa-envelope" style={{ fontSize: 15 }} />
            Send an Email
          </a>

          {/* Optional: Go to contact form */}
          {SHOW_CONTACT_REDIRECT && (
            <button
              onClick={onGoToContact}
              style={{
                background: "none",
                border: `1.5px solid #D9D4CA`,
                borderRadius: 8,
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: 14,
                color: COLORS.textMuted,
                padding: "12px 0",
                cursor: "pointer",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = COLORS.gold;
                e.currentTarget.style.color = COLORS.navy;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#D9D4CA";
                e.currentTarget.style.color = COLORS.textMuted;
              }}
            >
              Or fill in the contact form →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [modal, setModal] = useState(null); // null | { planName: string }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openModal = (planName) => setModal({ planName });
  const closeModal = () => setModal(null);

  const handleGoToContact = () => {
    closeModal();
    setTimeout(() => scrollTo("contact-us"), 100);
  };

  const visibleReviews = () => {
    const w = typeof window !== "undefined" ? window.innerWidth : 1200;
    if (w < 640) return 1;
    if (w < 1024) return 2;
    return 3;
  };

  const maxIndex = Math.max(0, REVIEWS.length - visibleReviews());

  return (
    <div
      style={{
        fontFamily: "'Crimson Pro', Georgia, serif",
        background: COLORS.white,
        color: COLORS.text,
        overflowX: "hidden",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,300;0,400;0,600;0,700;1,400&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        .sans { font-family: 'DM Sans', sans-serif; }
        .nav-link { font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500; color: ${COLORS.white}; background: none; border: none; cursor: pointer; padding: 6px 0; opacity: 0.85; transition: opacity 0.2s; letter-spacing: 0.02em; }
        .nav-link:hover { opacity: 1; }
        .btn-primary { font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 15px; background: ${COLORS.gold}; color: ${COLORS.white}; border: none; border-radius: 4px; cursor: pointer; transition: background 0.2s, transform 0.15s; letter-spacing: 0.01em; }
        .btn-primary:hover { background: ${COLORS.goldLight}; transform: translateY(-1px); }
        .btn-outline { font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 15px; background: transparent; color: ${COLORS.white}; border: 1.5px solid rgba(255,255,255,0.5); border-radius: 4px; cursor: pointer; transition: background 0.2s, border-color 0.2s; }
        .btn-outline:hover { background: rgba(255,255,255,0.1); border-color: ${COLORS.white}; }
        .service-card { background: ${COLORS.white}; border: 1px solid #E8E4DC; border-radius: 8px; padding: 32px 28px; transition: box-shadow 0.25s, transform 0.25s, border-color 0.25s; cursor: default; }
        .service-card:hover { box-shadow: 0 12px 40px rgba(13,27,62,0.1); transform: translateY(-4px); border-color: ${COLORS.gold}; }
        .review-card { background: ${COLORS.white}; border: 1px solid #E8E4DC; border-radius: 8px; padding: 28px 24px; flex: 1; min-width: 0; }
        .plan-card { border: 1.5px solid #E8E4DC; border-radius: 10px; padding: 36px 32px; transition: box-shadow 0.25s, transform 0.25s; }
        .plan-card:hover { box-shadow: 0 16px 48px rgba(13,27,62,0.12); transform: translateY(-4px); }
        .plan-featured { border-color: ${COLORS.gold}; background: ${COLORS.navy}; }
        .input-field { font-family: 'DM Sans', sans-serif; font-size: 14px; width: 100%; padding: 12px 16px; border: 1.5px solid #D9D4CA; border-radius: 6px; background: ${COLORS.white}; color: ${COLORS.text}; outline: none; transition: border-color 0.2s; }
        .input-field:focus { border-color: ${COLORS.gold}; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes pulse-ring { 0%{transform:scale(1);opacity:0.4} 100%{transform:scale(1.6);opacity:0} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes modalIn { from { opacity: 0; transform: scale(0.95) translateY(12px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .services-grid { grid-template-columns: 1fr !important; }
          .plans-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>

      {/* ── Modal ── */}
      {modal && (
        <GetStartedModal
          planName={modal.planName}
          onClose={closeModal}
          onGoToContact={handleGoToContact}
        />
      )}

      {/* NAVBAR */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? COLORS.navy : "transparent",
          transition: "background 0.4s, box-shadow 0.4s",
          boxShadow: scrolled ? "0 2px 24px rgba(13,27,62,0.25)" : "none",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 68,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              cursor: "pointer",
            }}
            onClick={() => scrollTo("hero")}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  background: COLORS.gold,
                  borderRadius: 50,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <img
                  src={LogoImg}
                  alt="Logo"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 18,
                  color: COLORS.white,
                  letterSpacing: "-0.01em",
                }}
              >
                Midnight<span style={{ color: COLORS.gold }}>Scholar</span>
              </span>
            </div>
          </div>

          <div
            style={{ display: "flex", alignItems: "center", gap: 32 }}
            className="desktop-nav"
          >
            <style>{`.desktop-nav { display: none; } @media(min-width:768px){.desktop-nav{display:flex!important;}} .mobile-menu-btn{display:flex!important;} @media(min-width:768px){.mobile-menu-btn{display:none!important;}}`}</style>
            {NAV_LINKS.map((l) => (
              <button
                key={l}
                className="nav-link"
                onClick={() => scrollTo(l.toLowerCase().replace(/\s+/g, "-"))}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: COLORS.white,
              fontSize: 22,
              display: "none",
            }}
          >
            <i className={`fas fa-${menuOpen ? "times" : "bars"}`} />
          </button>
        </div>

        {menuOpen && (
          <div
            style={{
              background: COLORS.navy,
              padding: "12px 24px 20px",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {NAV_LINKS.map((l) => (
              <button
                key={l}
                className="nav-link"
                style={{
                  textAlign: "left",
                  padding: "10px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  fontSize: 15,
                }}
                onClick={() => scrollTo(l.toLowerCase().replace(/\s+/g, "-"))}
              >
                {l}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="hero"
        style={{
          background: `linear-gradient(135deg, ${COLORS.navy} 0%, #162550 60%, #1F3370 100%)`,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "100px 24px 60px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 500,
            height: 500,
            borderRadius: "50%",
            border: "1px solid rgba(201,146,42,0.1)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -50,
            right: -50,
            width: 350,
            height: 350,
            borderRadius: "50%",
            border: "1px solid rgba(201,146,42,0.15)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -150,
            left: -100,
            width: 600,
            height: 600,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.04)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 60,
            alignItems: "center",
          }}
          className="hero-grid"
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(201,146,42,0.15)",
                border: "1px solid rgba(201,146,42,0.3)",
                borderRadius: 40,
                padding: "6px 16px",
                marginBottom: 24,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: COLORS.gold,
                  animation: "pulse 2s infinite",
                }}
              />
              <span
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: 12,
                  color: COLORS.gold,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Academic Support Services
              </span>
            </div>
            <h1
              style={{
                fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
                fontWeight: 300,
                color: COLORS.white,
                lineHeight: 1.15,
                marginBottom: 20,
                letterSpacing: "-0.02em",
              }}
            >
              Your path to
              <br />
              <em
                style={{
                  fontStyle: "italic",
                  color: COLORS.gold,
                  fontWeight: 400,
                }}
              >
                academic excellence
              </em>
              <br />
              starts here.
            </h1>
            <p
              style={{
                fontFamily: "'DM Sans',sans-serif",
                fontSize: 16,
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.75,
                marginBottom: 36,
                maxWidth: 460,
              }}
            >
              Professional writing support for students at every level. We help
              you communicate your ideas with clarity, structure, and
              confidence.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <button
                className="btn-primary"
                style={{ padding: "14px 32px" }}
                onClick={() => scrollTo("services")}
              >
                Explore Services &nbsp;
                <i className="fas fa-arrow-right" />
              </button>
              <button
                className="btn-outline"
                style={{ padding: "14px 28px" }}
                onClick={() => scrollTo("contact-us")}
              >
                Get a Quote
              </button>
            </div>
            <div
              style={{
                marginTop: 40,
                display: "flex",
                flexWrap: "wrap",
                gap: 24,
              }}
            >
              {[
                ["fa-shield-alt", "Plagiarism-Free"],
                ["fa-clock", "On-Time Delivery"],
                ["fa-user-check", "Expert Writers"],
              ].map(([icon, label]) => (
                <div
                  key={label}
                  style={{ display: "flex", alignItems: "center", gap: 8 }}
                >
                  <i
                    className={`fas ${icon}`}
                    style={{ color: COLORS.gold, fontSize: 14 }}
                  />
                  <span
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: 13,
                      color: "rgba(255,255,255,0.65)",
                    }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div style={{ position: "relative", width: 320, height: 360 }}>
              <div
                style={{
                  position: "absolute",
                  inset: -20,
                  borderRadius: "50%",
                  border: "1px solid rgba(201,146,42,0.2)",
                  animation: "float 4s ease-in-out infinite",
                }}
              />
              <div
                style={{
                  background: "rgba(255,255,255,0.06)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 16,
                  padding: 32,
                  animation: "float 4s ease-in-out infinite",
                }}
              >
                <div
                  style={{
                    marginBottom: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={LogoImg}
                      alt="Logo"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                </div>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 12 }}
                >
                  {SERVICES.slice(0, 4).map((s) => (
                    <div
                      key={s.title}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        background: "rgba(255,255,255,0.05)",
                        borderRadius: 8,
                        padding: "10px 14px",
                      }}
                    >
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          background: "rgba(201,146,42,0.2)",
                          borderRadius: 6,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <i
                          className={`fas ${s.icon}`}
                          style={{ color: COLORS.gold, fontSize: 13 }}
                        />
                      </div>
                      <span
                        style={{
                          fontFamily: "'DM Sans',sans-serif",
                          fontSize: 13,
                          color: COLORS.white,
                          fontWeight: 500,
                        }}
                      >
                        {s.title}
                      </span>
                    </div>
                  ))}
                  <div
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: 12,
                      color: "rgba(255,255,255,0.4)",
                      textAlign: "center",
                      paddingTop: 4,
                    }}
                  >
                    + 2 more services →
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section
        style={{ background: COLORS.cream, borderBottom: "1px solid #E8E4DC" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 24px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 24,
              textAlign: "center",
            }}
            className="stats-grid"
          >
            {STATS.map((s, i) => (
              <AnimatedSection key={s.label} delay={i * 100}>
                <div
                  style={{
                    fontSize: "clamp(1.6rem,3vw,2.2rem)",
                    fontWeight: 600,
                    color: COLORS.navy,
                    marginBottom: 4,
                  }}
                >
                  {s.val}
                </div>
                <div
                  style={{
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: 13,
                    color: COLORS.textMuted,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  {s.label}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        style={{ padding: "90px 24px", background: COLORS.white }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  color: COLORS.gold,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 12,
                }}
              >
                What We Offer
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.8rem,4vw,2.8rem)",
                  fontWeight: 300,
                  color: COLORS.navy,
                  letterSpacing: "-0.02em",
                  marginBottom: 16,
                }}
              >
                Academic Writing Services
              </h2>
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: 16,
                  color: COLORS.textMuted,
                  maxWidth: 520,
                  margin: "0 auto",
                  lineHeight: 1.7,
                }}
              >
                From quick assignments to full dissertations — professional
                academic support tailored to your needs.
              </p>
            </div>
          </AnimatedSection>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
            className="services-grid"
          >
            {SERVICES.map((s, i) => (
              <AnimatedSection key={s.title} delay={i * 80}>
                <div className="service-card">
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      background: "rgba(13,27,62,0.06)",
                      borderRadius: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 20,
                    }}
                  >
                    <i
                      className={`fas ${s.icon}`}
                      style={{ fontSize: 20, color: COLORS.navy }}
                    />
                  </div>
                  <h3
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: 17,
                      fontWeight: 600,
                      color: COLORS.navy,
                      marginBottom: 10,
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: 14,
                      color: COLORS.textMuted,
                      lineHeight: 1.7,
                    }}
                  >
                    {s.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section
        id="about-us"
        style={{
          background: COLORS.navy,
          padding: "90px 24px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -200,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "rgba(201,146,42,0.04)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 72,
            alignItems: "center",
          }}
          className="hero-grid"
        >
          <AnimatedSection>
            <div style={{ position: "relative" }}>
              <div
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  padding: 40,
                }}
              >
                <div style={{ fontSize: 40, marginBottom: 16 }}>🎓</div>
                <blockquote
                  style={{
                    fontSize: "clamp(1.1rem,2vw,1.4rem)",
                    fontStyle: "italic",
                    color: "rgba(255,255,255,0.85)",
                    lineHeight: 1.7,
                    marginBottom: 20,
                    fontWeight: 300,
                  }}
                >
                  "Academic writing should empower, not overwhelm. We're here to
                  bridge that gap."
                </blockquote>
                <div style={{ display: "flex", gap: 20, marginTop: 28 }}>
                  {[
                    ["20+", "Projects Done"],
                    ["1.5+", "Years Experience"],
                    ["100%", "Confidential"],
                  ].map(([val, lab]) => (
                    <div key={lab} style={{ textAlign: "center" }}>
                      <div
                        style={{
                          fontFamily: "'DM Sans',sans-serif",
                          fontSize: 22,
                          fontWeight: 700,
                          color: COLORS.gold,
                        }}
                      >
                        {val}
                      </div>
                      <div
                        style={{
                          fontFamily: "'DM Sans',sans-serif",
                          fontSize: 11,
                          color: "rgba(255,255,255,0.45)",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          marginTop: 2,
                        }}
                      >
                        {lab}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={150}>
            <p
              style={{
                fontFamily: "'DM Sans',sans-serif",
                fontSize: 12,
                fontWeight: 600,
                color: COLORS.gold,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              About Us
            </p>
            <h2
              style={{
                fontSize: "clamp(1.8rem,4vw,2.6rem)",
                fontWeight: 300,
                color: COLORS.white,
                letterSpacing: "-0.02em",
                marginBottom: 20,
                lineHeight: 1.2,
              }}
            >
              Founded on{" "}
              <em style={{ fontStyle: "italic", color: COLORS.gold }}>
                Academic Integrity
              </em>
            </h2>
            <p
              style={{
                fontFamily: "'DM Sans',sans-serif",
                fontSize: 15,
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.8,
                marginBottom: 20,
              }}
            >
              Founded by <strong>UN team</strong>, an undergraduate student
              <strong>MidnightScholar</strong> was born from a simple
              observation: students deserve support that is as disciplined and
              dedicated as they are.
            </p>
            <p
              style={{
                fontFamily: "'DM Sans',sans-serif",
                fontSize: 15,
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.8,
                marginBottom: 28,
              }}
            >
              Our team consists of experienced academic writers and subject
              matter experts who understand the rigors of modern education. We
              don't just provide content; we provide a roadmap to success,
              ensuring every assignment is well-researched, properly structured,
              and delivered with the precision you'd expect from a KDU-led
              initiative.
            </p>
            <p
              style={{
                fontFamily: "'DM Sans',sans-serif",
                fontSize: 15,
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.8,
                marginBottom: 28,
              }}
            >
              Our mission is to provide thoughtful, well-researched academic
              writing support that helps you understand concepts better while
              meeting your deadlines with confidence.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                "Subject-specific expert writers",
                "100% original, plagiarism-free work",
                "Strict confidentiality guaranteed",
                "Timely delivery, every time",
              ].map((item) => (
                <div
                  key={item}
                  style={{ display: "flex", alignItems: "center", gap: 12 }}
                >
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      background: "rgba(201,146,42,0.2)",
                      border: "1px solid rgba(201,146,42,0.4)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <i
                      className="fas fa-check"
                      style={{ fontSize: 10, color: COLORS.gold }}
                    />
                  </div>
                  <span
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: 14,
                      color: "rgba(255,255,255,0.7)",
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* REVIEWS */}
      <section
        id="reviews"
        style={{ padding: "90px 24px", background: COLORS.cream }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  color: COLORS.gold,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 12,
                }}
              >
                Student Reviews
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.8rem,4vw,2.8rem)",
                  fontWeight: 300,
                  color: COLORS.navy,
                  letterSpacing: "-0.02em",
                }}
              >
                What students say
              </h2>
            </div>
          </AnimatedSection>
          <AnimatedSection>
            <div style={{ display: "flex", gap: 20, overflow: "hidden" }}>
              {REVIEWS.slice(reviewIndex, reviewIndex + 3).map((r) => (
                <div
                  key={r.id}
                  className="review-card"
                  style={{ flex: "0 0 calc(33.33% - 14px)", minWidth: "260px" }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: 12,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: "'DM Sans',sans-serif",
                          fontWeight: 600,
                          fontSize: 15,
                          color: COLORS.navy,
                          marginBottom: 2,
                        }}
                      >
                        {r.name}
                      </div>
                      <div
                        style={{
                          fontFamily: "'DM Sans',sans-serif",
                          fontSize: 12,
                          color: COLORS.gold,
                          fontWeight: 500,
                        }}
                      >
                        {r.subject}
                      </div>
                    </div>
                    <Stars n={r.stars} />
                  </div>
                  <p
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: 14,
                      color: COLORS.textMuted,
                      lineHeight: 1.7,
                      marginBottom: 16,
                    }}
                  >
                    "{r.text}"
                  </p>
                  <div
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: 11,
                      color: "#aaa",
                    }}
                  >
                    {r.id}
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 12,
                marginTop: 28,
              }}
            >
              <button
                onClick={() => setReviewIndex(Math.max(0, reviewIndex - 1))}
                disabled={reviewIndex === 0}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  border: `1.5px solid ${reviewIndex === 0 ? "#ddd" : COLORS.navy}`,
                  background: "none",
                  cursor: reviewIndex === 0 ? "default" : "pointer",
                  color: reviewIndex === 0 ? "#ddd" : COLORS.navy,
                  fontSize: 14,
                }}
              >
                <i className="fas fa-chevron-left" />
              </button>
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setReviewIndex(i)}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    border: "none",
                    background: i === reviewIndex ? COLORS.gold : "#D0CCC4",
                    cursor: "pointer",
                    padding: 0,
                  }}
                />
              ))}
              <button
                onClick={() =>
                  setReviewIndex(Math.min(maxIndex, reviewIndex + 1))
                }
                disabled={reviewIndex >= maxIndex}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  border: `1.5px solid ${reviewIndex >= maxIndex ? "#ddd" : COLORS.navy}`,
                  background: "none",
                  cursor: reviewIndex >= maxIndex ? "default" : "pointer",
                  color: reviewIndex >= maxIndex ? "#ddd" : COLORS.navy,
                  fontSize: 14,
                }}
              >
                <i className="fas fa-chevron-right" />
              </button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* PRICING */}
      <section
        id="pricing"
        style={{ padding: "90px 24px", background: COLORS.white }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  color: COLORS.gold,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 12,
                }}
              >
                Transparent Pricing
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.8rem,4vw,2.8rem)",
                  fontWeight: 300,
                  color: COLORS.navy,
                  letterSpacing: "-0.02em",
                  marginBottom: 12,
                }}
              >
                Simple, affordable plans
              </h2>
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: 15,
                  color: COLORS.textMuted,
                }}
              >
                No hidden charges. Choose what fits your needs.
              </p>
            </div>
          </AnimatedSection>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
            className="plans-grid"
          >
            {PLANS.map((p, i) => (
              <AnimatedSection key={p.name} delay={i * 100}>
                <div
                  className={`plan-card ${i === 1 ? "plan-featured" : ""}`}
                  style={{ position: "relative" }}
                >
                  {p.tag && (
                    <div
                      style={{
                        position: "absolute",
                        top: -14,
                        left: "50%",
                        transform: "translateX(-50%)",
                        background: COLORS.gold,
                        color: COLORS.white,
                        fontFamily: "'DM Sans',sans-serif",
                        fontWeight: 700,
                        fontSize: 11,
                        padding: "4px 16px",
                        borderRadius: 40,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        whiteSpace: "nowrap",
                      }}
                    >
                      ★ {p.tag}
                    </div>
                  )}
                  <div style={{ marginBottom: 8 }}>
                    <h3
                      style={{
                        fontFamily: "'DM Sans',sans-serif",
                        fontWeight: 700,
                        fontSize: 20,
                        color: i === 1 ? COLORS.white : COLORS.navy,
                        marginBottom: 4,
                      }}
                    >
                      {p.name}
                    </h3>
                    <p
                      style={{
                        fontFamily: "'DM Sans',sans-serif",
                        fontSize: 13,
                        color:
                          i === 1 ? "rgba(255,255,255,0.55)" : COLORS.textMuted,
                      }}
                    >
                      {p.desc}
                    </p>
                  </div>
                  <div
                    style={{
                      margin: "24px 0",
                      borderBottom: `1px solid ${i === 1 ? "rgba(255,255,255,0.1)" : "#EEE"}`,
                      paddingBottom: 24,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'DM Sans',sans-serif",
                        fontSize: "clamp(1.4rem,3vw,1.8rem)",
                        fontWeight: 700,
                        color: i === 1 ? COLORS.gold : COLORS.navy,
                      }}
                    >
                      {p.price}
                    </span>
                    <span
                      style={{
                        fontFamily: "'DM Sans',sans-serif",
                        fontSize: 13,
                        color:
                          i === 1 ? "rgba(255,255,255,0.4)" : COLORS.textMuted,
                      }}
                    >
                      {" "}
                      onwards
                    </span>
                  </div>
                  <ul
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                      marginBottom: 28,
                    }}
                  >
                    {p.features.map((f) => (
                      <li
                        key={f}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          fontFamily: "'DM Sans',sans-serif",
                          fontSize: 14,
                          color:
                            i === 1 ? "rgba(255,255,255,0.75)" : COLORS.text,
                        }}
                      >
                        <i
                          className="fas fa-check-circle"
                          style={{
                            color: COLORS.gold,
                            fontSize: 13,
                            flexShrink: 0,
                          }}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  {/* ── Get Started now opens the modal ── */}
                  <button
                    className="btn-primary"
                    style={{
                      width: "100%",
                      padding: "13px 0",
                      background: i === 1 ? COLORS.gold : COLORS.navy,
                    }}
                    onClick={() => openModal(p.name)}
                  >
                    Get Started
                  </button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT US */}
      <section
        id="contact-us"
        style={{ padding: "90px 24px", background: COLORS.cream }}
      >
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  color: COLORS.gold,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 12,
                }}
              >
                Get in Touch
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.8rem,4vw,2.8rem)",
                  fontWeight: 300,
                  color: COLORS.navy,
                  letterSpacing: "-0.02em",
                  marginBottom: 12,
                }}
              >
                Let's discuss your needs
              </h2>
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: 15,
                  color: COLORS.textMuted,
                }}
              >
                Fill in the form below and we'll get back to you within 24
                hours.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1.4fr",
                gap: 48,
                alignItems: "start",
              }}
              className="contact-grid"
            >
              <div>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 24 }}
                >
                  {[
                    {
                      icon: "fa-envelope",
                      label: "Email Us",
                      val: "midnightscholarlk@gmail.com",
                      link: "mailto:midnightscholarlk@gmail.com",
                    },
                    {
                      icon: "fa-phone-alt",
                      label: "Call / WhatsApp",
                      val: "+94 70 523 0772",
                      link: "https://wa.me/94705230772",
                    },
                    {
                      icon: "fa-clock",
                      label: "Available Hours",
                      val: "Mon - Sat, 7 AM - 9 PM",
                      link: null,
                    },
                  ].map((item) => {
                    const Container = item.link ? "a" : "div";
                    return (
                      <Container
                        key={item.label}
                        href={item.link}
                        target={
                          item.link?.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          item.link?.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        style={{
                          display: "flex",
                          gap: 16,
                          alignItems: "flex-start",
                          textDecoration: "none",
                          cursor: item.link ? "pointer" : "default",
                        }}
                      >
                        <div
                          style={{
                            width: 44,
                            height: 44,
                            background: COLORS.navy,
                            borderRadius: 10,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            transition: "transform 0.2s",
                          }}
                          onMouseEnter={(e) =>
                            item.link &&
                            (e.currentTarget.style.transform = "scale(1.05)")
                          }
                          onMouseLeave={(e) =>
                            item.link &&
                            (e.currentTarget.style.transform = "scale(1)")
                          }
                        >
                          <i
                            className={`fas ${item.icon}`}
                            style={{ color: COLORS.gold, fontSize: 16 }}
                          />
                        </div>
                        <div>
                          <div
                            style={{
                              fontFamily: "'DM Sans',sans-serif",
                              fontWeight: 600,
                              fontSize: 14,
                              color: COLORS.navy,
                              marginBottom: 2,
                            }}
                          >
                            {item.label}
                          </div>
                          <div
                            style={{
                              fontFamily: "'DM Sans',sans-serif",
                              fontSize: 14,
                              color: COLORS.textMuted,
                            }}
                          >
                            {item.val}
                          </div>
                        </div>
                      </Container>
                    );
                  })}
                </div>
              </div>
              <ContactForm />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* PRIVACY POLICY */}
      <section
        id="privacy-policy"
        style={{ padding: "90px 24px", background: COLORS.white }}
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <AnimatedSection>
            <h2
              style={{
                fontSize: "2.2rem",
                color: COLORS.navy,
                marginBottom: 30,
                textAlign: "center",
              }}
            >
              Privacy <span style={{ color: COLORS.gold }}>Policy</span>
            </h2>
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: COLORS.textMuted,
                lineHeight: 1.8,
              }}
            >
              <p style={{ marginBottom: 20 }}>
                At <strong>MidnightScholar</strong>, led by UN team, we
                prioritize the privacy and academic integrity of our clients.
                This policy outlines how we handle your information.
              </p>
              <h3
                style={{ color: COLORS.navy, marginTop: 24, marginBottom: 12 }}
              >
                1. Information Collection
              </h3>
              <p>
                We collect only the necessary details to fulfill your requests,
                including your name, email address, subject details, word
                counts, and specific assignment requirements.
              </p>
              <h3
                style={{ color: COLORS.navy, marginTop: 24, marginBottom: 12 }}
              >
                2. Confidentiality Guarantee
              </h3>
              <p>
                We guarantee <strong>100% confidentiality</strong>. Your
                personal details and the fact that you used our services will
                never be shared with third parties, universities, or other
                students.
              </p>
              <h3
                style={{ color: COLORS.navy, marginTop: 24, marginBottom: 12 }}
              >
                3. Use of Data
              </h3>
              <p>
                The data provided is used strictly for:
                <ul style={{ paddingLeft: 20, marginTop: 10 }}>
                  <li>Generating accurate project quotes.</li>
                  <li>Delivering completed assignments on time.</li>
                  <li>Communicating regarding revisions and feedback.</li>
                </ul>
              </p>
              <h3
                style={{ color: COLORS.navy, marginTop: 24, marginBottom: 12 }}
              >
                4. Data Security
              </h3>
              <p>
                All project files and communication logs are stored securely.
                Once a project is completed and the revision period has passed,
                sensitive project data is archived or deleted to ensure your
                ongoing privacy.
              </p>
              <div
                style={{
                  marginTop: 40,
                  padding: 20,
                  background: COLORS.cream,
                  borderRadius: 8,
                  borderLeft: `4px solid ${COLORS.gold}`,
                }}
              >
                <p style={{ fontSize: 14, fontStyle: "italic" }}>
                  If you have questions regarding your data, please contact us
                  at{" "}
                  <a href="mailto:midnightscholarlk@gmail.com">
                    <b>midnightscholarlk@gmail.com</b>
                  </a>{" "}
                  or via WhatsApp.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* TERMS & CONDITIONS */}
      <section
        id="terms-&-conditions"
        style={{ padding: "90px 24px", background: COLORS.cream }}
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <AnimatedSection>
            <h2
              style={{
                fontSize: "2.2rem",
                color: COLORS.navy,
                marginBottom: 30,
                textAlign: "center",
              }}
            >
              Terms & <span style={{ color: COLORS.gold }}>Conditions</span>
            </h2>
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: COLORS.textMuted,
                lineHeight: 1.8,
                fontSize: 15,
              }}
            >
              <p style={{ marginBottom: 20 }}>
                Welcome to <strong>Midnight Scholar</strong>. By using our
                website and services, you agree to comply with and be bound by
                the following terms.
              </p>
              <h3
                style={{
                  color: COLORS.navy,
                  marginTop: 24,
                  marginBottom: 12,
                  fontSize: 18,
                }}
              >
                1. Academic Integrity Disclaimer
              </h3>
              <p>
                All products and services provided by{" "}
                <strong>Midnight Scholar</strong> are intended for{" "}
                <strong>
                  research, reference, or private study purposes only
                </strong>
                . We do not encourage or knowingly participate in academic
                fraud. It is the responsibility of the student to use the
                provided materials ethically and according to their
                institution's guidelines.
              </p>
              <h3
                style={{
                  color: COLORS.navy,
                  marginTop: 24,
                  marginBottom: 12,
                  fontSize: 18,
                }}
              >
                2. Service Delivery
              </h3>
              <p>
                We aim for 98% on-time delivery. However, delivery times depend
                on the complexity of the project and the clarity of the
                instructions provided by the client. Deadlines begin only after
                the initial payment or deposit is confirmed.
              </p>
              <h3
                style={{
                  color: COLORS.navy,
                  marginTop: 24,
                  marginBottom: 12,
                  fontSize: 18,
                }}
              >
                3. Revisions & Feedback
              </h3>
              <p>
                Free revisions are provided based on your chosen plan (Basic: 1,
                Standard: 3, Premium: Unlimited). Revisions must be requested
                within <strong>7 days</strong> of delivery and must align with
                the original project instructions. New instructions provided
                after delivery may incur additional costs.
              </p>
              <h3
                style={{
                  color: COLORS.navy,
                  marginTop: 24,
                  marginBottom: 12,
                  fontSize: 18,
                }}
              >
                4. Payment & Ownership
              </h3>
              <p>
                Full ownership of the custom-written material is transferred to
                the client only upon <strong>final payment</strong>. We reserve
                the right to withhold files until the agreed balance is cleared.{" "}
                <b>
                  You can contact us via{" "}
                  <a
                    href="https://wa.me/94705230772"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>{" "}
                  and make the payment through that.
                </b>
              </p>
              <h3
                style={{
                  color: COLORS.navy,
                  marginTop: 24,
                  marginBottom: 12,
                  fontSize: 18,
                }}
              >
                5. Limitation of Liability
              </h3>
              <p>
                <strong>Midnight Scholar</strong> and its founder, UN team
                , shall not be held liable for any academic outcomes,
                grades, or disciplinary actions taken by educational
                institutions. We provide high-quality support, but final
                academic results remain the responsibility of the student.
              </p>
              <div
                style={{
                  marginTop: 40,
                  textAlign: "center",
                  borderTop: `1px solid #D0CCC4`,
                  paddingTop: 20,
                }}
              ></div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <ChatBot />

      {/* FOOTER */}
      <footer
        style={{
          background: COLORS.navy,
          padding: "56px 24px 28px",
          color: "rgba(255,255,255,0.7)",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr 1fr",
              gap: 40,
              marginBottom: 48,
            }}
            className="footer-grid"
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    background: COLORS.gold,
                    borderRadius: 50,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={LogoImg}
                    alt="Logo"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: 18,
                    color: COLORS.white,
                    letterSpacing: "-0.01em",
                  }}
                >
                  Midnight<span style={{ color: COLORS.gold }}>Scholar</span>
                </span>
              </div>
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: 13,
                  lineHeight: 1.8,
                  maxWidth: 280,
                }}
              >
                Professional academic writing support for students across Sri
                Lanka. Quality, confidentiality, and timely delivery — always.
              </p>
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontWeight: 600,
                  fontSize: 13,
                  color: COLORS.white,
                  textTransform: "uppercase",
                  letterSpacing: "0.07em",
                  marginBottom: 16,
                }}
              >
                Quick Links
              </div>
              {NAV_LINKS.map((l) => (
                <div
                  key={l}
                  style={{
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: 13,
                    marginBottom: 10,
                    cursor: "pointer",
                    transition: "color 0.2s",
                  }}
                  onClick={() => scrollTo(l.toLowerCase().replace(/\s+/g, "-"))}
                  onMouseEnter={(e) => (e.target.style.color = COLORS.gold)}
                  onMouseLeave={(e) =>
                    (e.target.style.color = "rgba(255,255,255,0.7)")
                  }
                >
                  {l}
                </div>
              ))}
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontWeight: 600,
                  fontSize: 13,
                  color: COLORS.white,
                  textTransform: "uppercase",
                  letterSpacing: "0.07em",
                  marginBottom: 16,
                }}
              >
                Policies
              </div>
              {["Privacy Policy", "Terms & Conditions"].map((p) => (
                <div
                  key={p}
                  style={{
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: 13,
                    marginBottom: 10,
                    cursor: "pointer",
                    transition: "color 0.2s",
                  }}
                  onClick={() => scrollTo(p.toLowerCase().replace(/\s+/g, "-"))}
                  onMouseEnter={(e) => (e.target.style.color = COLORS.gold)}
                  onMouseLeave={(e) =>
                    (e.target.style.color = "rgba(255,255,255,0.7)")
                  }
                >
                  {p}
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.1)",
              paddingTop: 24,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12 }}>
              © 2026 MidnightScholar. All rights reserved.
            </span>
            <div style={{ display: "flex", gap: 16 }}>
              {[
                ["fa-facebook-f", "https://www.facebook.com/share/16bptvUNUt/"],
                ["fa-whatsapp", "https://wa.me/94705230772"],
              ].map(([icon, href]) => (
                <a
                  key={icon}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: 34,
                    height: 34,
                    background: "rgba(255,255,255,0.08)",
                    borderRadius: 6,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255,255,255,0.6)",
                    fontSize: 14,
                    textDecoration: "none",
                    transition: "background 0.2s, color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = COLORS.gold;
                    e.currentTarget.style.color = COLORS.white;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.color = "rgba(255,255,255,0.6)";
                  }}
                >
                  <i className={`fab ${icon}`} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
