import React from "react";

const Container = ({ children }) => (
  <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>{children}</div>
);

const Badge = ({ children }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "6px 10px",
      borderRadius: 999,
      background: "rgba(59,130,246,0.10)",
      border: "1px solid rgba(59,130,246,0.25)",
      color: "#1d4ed8",
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: 0.2,
    }}
  >
    {children}
  </span>
);

const Pill = ({ children }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      padding: "8px 12px",
      borderRadius: 999,
      border: "1px solid rgba(148,163,184,0.35)",
      background: "rgba(255,255,255,0.65)",
      color: "#0f172a",
      fontSize: 13,
      fontWeight: 600,
    }}
  >
    {children}
  </span>
);

const Button = ({ children, href, variant = "primary" }) => {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: "12px 16px",
    borderRadius: 12,
    fontWeight: 700,
    textDecoration: "none",
    transition: "transform 120ms ease, box-shadow 120ms ease, background 120ms ease",
    userSelect: "none",
    cursor: "pointer",
    border: "1px solid transparent",
    lineHeight: 1,
  };

  const styles =
    variant === "primary"
      ? {
          ...base,
          background: "linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)",
          color: "white",
          boxShadow: "0 10px 25px rgba(37, 99, 235, 0.25)",
        }
      : {
          ...base,
          background: "rgba(255,255,255,0.8)",
          color: "#0f172a",
          border: "1px solid rgba(148,163,184,0.35)",
          boxShadow: "0 10px 25px rgba(15, 23, 42, 0.06)",
        };

  return (
    <a
      href={href}
      style={styles}
      onMouseDown={(e) => e.currentTarget.style.transform = "translateY(1px)"}
      onMouseUp={(e) => e.currentTarget.style.transform = "translateY(0)"}
      onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
    >
      {children}
      <span aria-hidden style={{ opacity: 0.9 }}>→</span>
    </a>
  );
};

const Card = ({ title, icon, children }) => (
  <div
    style={{
      background: "rgba(255,255,255,0.75)",
      border: "1px solid rgba(148,163,184,0.25)",
      borderRadius: 18,
      padding: 18,
      boxShadow: "0 18px 45px rgba(15, 23, 42, 0.06)",
      backdropFilter: "blur(8px)",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 12,
          display: "grid",
          placeItems: "center",
          background: "linear-gradient(135deg, rgba(37,99,235,0.18), rgba(6,182,212,0.18))",
          border: "1px solid rgba(37,99,235,0.25)",
        }}
        aria-hidden
      >
        <span style={{ fontSize: 18 }}>{icon}</span>
      </div>
      <div style={{ fontWeight: 800, color: "#0f172a" }}>{title}</div>
    </div>
    <div style={{ color: "#334155", lineHeight: 1.55, fontSize: 14 }}>{children}</div>
  </div>
);

const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <div style={{ marginBottom: 18 }}>
    {eyebrow && (
      <div style={{ marginBottom: 10 }}>
        <Badge>{eyebrow}</Badge>
      </div>
    )}
    <h2 style={{ margin: 0, color: "#0f172a", fontSize: 30, letterSpacing: -0.4 }}>
      {title}
    </h2>
    {subtitle && (
      <p style={{ margin: "10px 0 0", color: "#475569", lineHeight: 1.6, maxWidth: 820 }}>
        {subtitle}
      </p>
    )}
  </div>
);

const LogoMark = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: 14,
        background: "linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)",
        boxShadow: "0 10px 22px rgba(37, 99, 235, 0.25)",
        display: "grid",
        placeItems: "center",
        color: "white",
        fontWeight: 900,
        letterSpacing: -0.6,
      }}
      aria-hidden
    >
      D
    </div>
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
      <span style={{ fontWeight: 900, color: "#0f172a" }}>DrishtiAI</span>
      <span style={{ fontWeight: 700, color: "#334155", fontSize: 12 }}>CareGrid™</span>
    </div>
  </div>
);

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(1200px 800px at 10% 10%, rgba(37,99,235,0.14), transparent 55%), radial-gradient(1000px 700px at 90% 20%, rgba(6,182,212,0.14), transparent 60%), linear-gradient(180deg, #f8fafc 0%, #ffffff 55%, #f8fafc 100%)",
        color: "#0f172a",
      }}
    >
      {/* Top Nav */}
      <header style={{ position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(10px)" }}>
        <div
          style={{
            background: "rgba(248,250,252,0.72)",
            borderBottom: "1px solid rgba(148,163,184,0.20)",
          }}
        >
          <Container>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 0",
                gap: 16,
              }}
            >
              <LogoMark />
              <nav
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  flexWrap: "wrap",
                  fontWeight: 700,
                  color: "#334155",
                  fontSize: 14,
                }}
              >
                <a href="#product" style={{ color: "inherit", textDecoration: "none" }}>Product</a>
                <a href="#how" style={{ color: "inherit", textDecoration: "none" }}>How it works</a>
                <a href="#partners" style={{ color: "inherit", textDecoration: "none" }}>Partners</a>
                <a href="#contact" style={{ color: "inherit", textDecoration: "none" }}>Contact</a>
                <a
                  href="#contact"
                  style={{
                    marginLeft: 6,
                    padding: "10px 12px",
                    borderRadius: 12,
                    background: "rgba(255,255,255,0.8)",
                    border: "1px solid rgba(148,163,184,0.35)",
                    textDecoration: "none",
                    color: "#0f172a",
                  }}
                >
                  Request a pilot
                </a>
              </nav>
            </div>
          </Container>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section style={{ padding: "56px 0 30px" }}>
          <Container>
            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 28 }}>
              <div>
                <Badge>Population Health Intelligence • Vision-first • India-ready</Badge>
                <h1
                  style={{
                    margin: "14px 0 10px",
                    fontSize: 44,
                    letterSpacing: -1.0,
                    lineHeight: 1.05,
                  }}
                >
                  Turn frontline care into <span style={{ color: "#2563eb" }}>early action</span> —
                  not late reaction.
                </h1>
                <p style={{ margin: 0, color: "#475569", lineHeight: 1.7, maxWidth: 680 }}>
                  DrishtiAI CareGrid™ helps frontline workers capture the right symptoms, identifies high-risk patients
                  early (starting with vision & retina), routes them to the right facility, and gives governments
                  real-time program visibility through outcome dashboards.
                </p>

                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
                  <Button href="#contact" variant="primary">Request a Pilot</Button>
                  <Button href="#product" variant="secondary">Explore the Product</Button>
                </div>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
                  <Pill>ABDM-ready</Pill>
                  <Pill>Offline-first</Pill>
                  <Pill>Referral tracking</Pill>
                  <Pill>RWE analytics</Pill>
                </div>

                <div style={{ marginTop: 22, color: "#64748b", fontSize: 13 }}>
                  Built for HWCs • District hospitals • Tertiary centers • Public health programs
                </div>
              </div>

              {/* Hero side card */}
              <div
                style={{
                  background: "rgba(255,255,255,0.75)",
                  border: "1px solid rgba(148,163,184,0.25)",
                  borderRadius: 20,
                  padding: 18,
                  boxShadow: "0 18px 45px rgba(15, 23, 42, 0.06)",
                  backdropFilter: "blur(8px)",
                  alignSelf: "start",
                }}
              >
                <div style={{ fontWeight: 900, marginBottom: 8 }}>What we improve</div>
                <ul style={{ margin: 0, paddingLeft: 18, color: "#334155", lineHeight: 1.7, fontSize: 14 }}>
                  <li>Early detection for preventable disability</li>
                  <li>Smart triage (low/medium/high risk)</li>
                  <li>Right referral to right facility</li>
                  <li>Follow-up reminders & drop-off alerts</li>
                  <li>District/state dashboards & outcomes</li>
                </ul>
                <div
                  style={{
                    marginTop: 14,
                    padding: 12,
                    borderRadius: 16,
                    background: "linear-gradient(135deg, rgba(37,99,235,0.10), rgba(6,182,212,0.10))",
                    border: "1px solid rgba(37,99,235,0.18)",
                  }}
                >
                  <div style={{ fontWeight: 900, marginBottom: 6 }}>Ideal for</div>
                  <div style={{ color: "#334155", fontSize: 14, lineHeight: 1.55 }}>
                    Public health departments, program implementers, hospital networks, insurers, CSR programs, and
                    pharma RWE initiatives.
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Product */}
        <section id="product" style={{ padding: "46px 0" }}>
          <Container>
            <SectionTitle
              eyebrow="Product"
              title="One system for detection, referral, follow-up, and outcomes"
              subtitle="CareGrid connects frontline workers, facilities, and decision-makers so the system doesn’t lose patients in between."
            />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              <Card title="Frontline App" icon="📱">
                Guided symptom capture with simple taps, optional imaging, offline-first workflows, and instant risk
                categorization.
              </Card>
              <Card title="Referral Orchestrator" icon="🧭">
                Auto-referrals to the right facility, appointment guidance, and tracking of patient movement across
                levels of care.
              </Card>
              <Card title="Outcomes Dashboard" icon="📊">
                District/state visibility on screening volume, referral success, treatment initiation, drop-offs, and
                outcome trends.
              </Card>
            </div>
          </Container>
        </section>

        {/* How it works */}
        <section id="how" style={{ padding: "46px 0" }}>
          <Container>
            <SectionTitle
              eyebrow="How it works"
              title="A simple flow that solves a human decision problem"
              subtitle="We reduce mental load for frontline workers and make referrals reliable — then convert the data into actionable program intelligence."
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Card title="Step 1–2: Capture & Guide" icon="🟢">
                Patient arrives → the worker opens CareGrid → the app asks simple questions (no long forms, no jargon)
                and captures key signals.
              </Card>
              <Card title="Step 3: Risk Assessment" icon="🧠">
                AI categorizes the patient as low/medium/high risk so serious cases are not missed and minor cases are
                handled locally.
              </Card>
              <Card title="Step 4: Smart Referral" icon="🏥">
                The system selects the right facility and generates a digital referral (SMS/slip). Right patient →
                right hospital → right time.
              </Card>
              <Card title="Step 5–6: Follow-up & Governance" icon="🛰️">
                Reminders and drop-off alerts ensure care happens. Program dashboards show real-time performance and
                outcomes for better allocation and accountability.
              </Card>
            </div>
          </Container>
        </section>

        {/* Partners */}
        <section id="partners" style={{ padding: "46px 0" }}>
          <Container>
            <SectionTitle
              eyebrow="Who we work with"
              title="Built for programs, not just pilots"
              subtitle="We support implementation partners across public health, hospitals, insurers, CSR, and pharma evidence programs."
            />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
              {[
                { t: "Government", d: "District/state programs, ABDM-aligned deployments" },
                { t: "Hospitals", d: "Referral pipelines, follow-up tracking, outcomes views" },
                { t: "Insurers", d: "Verified care journeys, risk insights, cost control" },
                { t: "Pharma / RWE", d: "Real-world evidence capture & analytics modules" },
              ].map((x) => (
                <div
                  key={x.t}
                  style={{
                    borderRadius: 18,
                    padding: 16,
                    background: "rgba(255,255,255,0.75)",
                    border: "1px solid rgba(148,163,184,0.25)",
                    boxShadow: "0 18px 45px rgba(15, 23, 42, 0.06)",
                  }}
                >
                  <div style={{ fontWeight: 900, marginBottom: 6 }}>{x.t}</div>
                  <div style={{ color: "#475569", fontSize: 14, lineHeight: 1.55 }}>{x.d}</div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Contact */}
        <section id="contact" style={{ padding: "46px 0 70px" }}>
          <Container>
            <SectionTitle
              eyebrow="Contact"
              title="Request a pilot or partnership"
              subtitle="Share your program goals and geography. We’ll respond with a pilot plan and deployment checklist."
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                alignItems: "stretch",
              }}
            >
              <div
                style={{
                  borderRadius: 20,
                  padding: 18,
                  background: "rgba(255,255,255,0.75)",
                  border: "1px solid rgba(148,163,184,0.25)",
                  boxShadow: "0 18px 45px rgba(15, 23, 42, 0.06)",
                }}
              >
                <div style={{ fontWeight: 900, marginBottom: 8 }}>Email</div>
                <div style={{ color: "#334155", lineHeight: 1.6 }}>
                  Replace this with your official inbox:
                  <div style={{ marginTop: 8, fontWeight: 800 }}>contact@drishtiai-caregrid.com</div>
                </div>
                <div style={{ marginTop: 14, color: "#64748b", fontSize: 13 }}>
                  Tip: use a real email + domain later. For now, you can put your Gmail/college mail.
                </div>
              </div>

              <div
                style={{
                  borderRadius: 20,
                  padding: 18,
                  background: "linear-gradient(135deg, rgba(37,99,235,0.10), rgba(6,182,212,0.10))",
                  border: "1px solid rgba(37,99,235,0.18)",
                  boxShadow: "0 18px 45px rgba(15, 23, 42, 0.06)",
                }}
              >
                <div style={{ fontWeight: 900, marginBottom: 8 }}>Pilot package includes</div>
                <ul style={{ margin: 0, paddingLeft: 18, color: "#334155", lineHeight: 1.7, fontSize: 14 }}>
                  <li>Frontline app workflows + training</li>
                  <li>Referral routing + facility onboarding</li>
                  <li>Drop-off tracking + reminders</li>
                  <li>District dashboard + monthly reports</li>
                  <li>Outcomes + scale-readiness plan</li>
                </ul>
                <div style={{ marginTop: 14 }}>
                  <Button href="mailto:contact@drishtiai-caregrid.com" variant="primary">
                    Email us
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid rgba(148,163,184,0.20)", padding: "18px 0", color: "#64748b" }}>
        <Container>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div style={{ fontSize: 13 }}>
              © {new Date().getFullYear()} DrishtiAI CareGrid™ • All rights reserved
            </div>
            <div style={{ fontSize: 13, display: "flex", gap: 12 }}>
              <a href="#product" style={{ color: "inherit", textDecoration: "none" }}>Product</a>
              <a href="#how" style={{ color: "inherit", textDecoration: "none" }}>How it works</a>
              <a href="#contact" style={{ color: "inherit", textDecoration: "none" }}>Contact</a>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
