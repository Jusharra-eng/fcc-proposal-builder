import { useState, useEffect, useRef } from "react";

const CLIENT_TYPES = [
  { id: "dental_small", label: "Small Dental Practice", size: "1–3 locations", budget: "$5K–$15K" },
  { id: "dental_dso", label: "Dental Group / DSO", size: "4–20 locations", budget: "$15K–$50K" },
  { id: "health_saas", label: "Healthcare SaaS", size: "Tech company", budget: "$30K–$75K" },
  { id: "enterprise", label: "Health System / IDN", size: "Enterprise", budget: "$75K–$150K+" },
];

const SCRIPTS = {
  dental_small: {
    intro: {
      duration: "45–60 sec",
      hook: "You're using AI tools in your practice right now — and most dental practices have no idea if they're HIPAA-compliant.",
      body: `Hi [Client Name], I'm [Your Name] from First Choice Cyber. I specialize exclusively in AI governance for healthcare — specifically dental practices like yours.

I was reviewing your practice online and noticed you're using [AI tool / voice AI / scheduling software] — which tells me you're ahead of the curve. But here's the problem: most dental practices using AI right now have at least one critical compliance gap they don't know about.

No Business Associate Agreement. PHI flowing through a vendor with no data retention policy. Staff using consumer AI tools with patient data. These aren't theoretical risks — they're active HIPAA violations with real penalties.

That's exactly what I fix. In the next 90 seconds I want to show you specifically what I found and exactly what it would take to solve it.`,
      tips: ["Say their practice name in the first 10 seconds", "Show their website or AI tool in the background", "Energy: direct, not alarmist — you're the calm expert"],
    },
    case_studies: {
      duration: "45–60 sec",
      hook: "Here's what I found at a similar practice — and what we fixed in 30 days.",
      body: `Here's a recent example. A 3-location dental group came to me after their practice management vendor rolled out an AI scheduling assistant. Nobody had reviewed the terms of service. The AI was sending appointment data — including patient names and procedure codes — to a third-party model API with no BAA and a data training clause in the fine print.

We resolved it in four weeks: got a zero-data-retention agreement signed, executed a proper BAA, and put a one-page AI usage policy in place that their front desk staff could actually follow.

The practice owner told me it was the first time they felt like their AI tools were actually under control. That's the outcome I deliver — not a report that sits on a shelf, but a practice that can walk into any OCR audit and defend itself.

For a practice your size, that typically takes 4–6 weeks and an investment of [price range].`,
      tips: ["Keep case study anonymous but specific — numbers and outcomes matter", "Mirror their situation: same size, same tools if possible", "End with the timeline and investment range — anchor the expectation early"],
    },
    live_solution: {
      duration: "60–90 sec",
      hook: "Let me show you exactly what I'd do for your practice — specifically.",
      body: `Here's what the work actually looks like for [Practice Name].

First, I'd conduct a 60-minute AI Discovery session with you or your practice manager — we map every AI tool you're using, including the ones embedded in your EHR and PMS that most people don't even think of as AI.

From that, I build your AI System Inventory Register — a complete documented picture of every AI system, who owns it, what patient data it touches, and whether you have a current BAA for it.

Then I run a formal HIPAA AI Risk Assessment on your highest-risk system. In most dental practices, that's the voice AI or the scheduling tool. I assess it against six AI-specific threat scenarios — prompt injection, cross-patient data leakage, vendor breach — and give you a written risk score.

You walk out of Phase 1 knowing exactly where your exposure is, exactly which vendors are creating liability, and exactly what it would take to fix it.

Phase 1 is [price]. Most clients roll directly into Phase 2 because the findings make the case obvious. But there's no obligation — you get the full deliverable either way.`,
      tips: ["Share screen and show the actual Artifact #1 or #2 briefly", "Be specific about THEIR tools if you know them", "The live demo of the artifact is what closes this section"],
    },
    cta: {
      duration: "20–30 sec",
      hook: "Here's the simplest next step.",
      body: `[Client Name], the next step is a 30-minute discovery call where I review your current AI setup and tell you upfront whether there's a problem worth solving.

No pitch. No pressure. If your AI governance is already solid, I'll tell you that and you'll walk away knowing you're covered. If there are gaps — and in my experience there almost always are for practices using AI tools — I'll show you exactly what they are and what it costs to fix them.

You can book directly at [booking link], or just reply to this video and we'll find a time.

Looking forward to talking with you.`,
      tips: ["Keep it short — you've done the work, just give them the step", "One CTA only: the discovery call", "Show your face, be warm — this is the trust close"],
    },
  },
  dental_dso: {
    intro: {
      duration: "60–75 sec",
      hook: "At your scale, one ungoverned AI vendor isn't a compliance gap — it's a systemic liability across every location.",
      body: `Hi [Client Name], I'm [Your Name] from First Choice Cyber. I work exclusively with multi-location dental groups and DSOs on AI governance — specifically building the compliance infrastructure that your current IT and legal teams weren't designed to handle.

Here's what I see at organizations your size: you've got AI tools deployed at 5, 10, 15 locations. Some were centrally procured. Others were adopted location-by-location with no oversight. Almost none of them have been formally risk-assessed. And your payers and partners are starting to ask questions that your current documentation can't answer.

I've reviewed [what you know about their organization] and I want to show you in the next two minutes what a structured AI governance program looks like for a group at your scale — and what it actually costs to build it right.`,
      tips: ["Reference their scale — number of locations if known", "Frame the risk as systemic, not just one-off", "Peer pressure works: mention payers and partners asking questions"],
    },
    case_studies: {
      duration: "60 sec",
      hook: "Here's what a 12-location DSO looked like before and after.",
      body: `A 12-location dental group came to me after their revenue cycle AI vendor was acquired and changed their data handling terms. Nobody caught it until a location manager read a renewal notice. By that point, patient data from all 12 locations had been processed under the new terms for 90 days.

We ran an emergency vendor assessment, negotiated a revised BAA with explicit zero-training provisions, and built a governance policy that now governs every AI procurement across all locations.

More importantly: the next time a vendor changes their terms, there's a process that catches it before it becomes a problem.

That's the difference between ad-hoc AI use and a governed AI program. For a group your size, the Phase 1–3 Foundation Package runs [price range] and takes 8–10 weeks.`,
      tips: ["Acquisition / terms change scenario resonates with multi-location operators", "Emphasize the ongoing protection, not just the one-time fix", "Be confident with the price — anchor it high for DSO scale"],
    },
    live_solution: {
      duration: "75–90 sec",
      hook: "Let me show you the actual deliverables you'd get.",
      body: `For a group your size, here's how the engagement works.

Phase 1 is the AI Governance Diagnostic. I interview your key stakeholders — your IT lead, practice ops, and legal if you have them — and we build a complete AI System Inventory Register covering every AI tool across all locations. This includes the tools embedded in your EHR, your billing systems, and any location-specific tools that corporate doesn't know about.

From that I run formal AI Risk Assessments on your three highest-risk systems. You get written risk scores, control gap registers, and a prioritized action list.

Phase 2 closes the vendor gaps — BAAs, subprocessor audits, and written vendor due diligence assessments for every PHI-touching AI vendor.

Phase 3 is the policy layer — an AI Usage Policy that your leadership signs, your staff acknowledges, and that maps directly to ISO 42001 so when your insurance carrier or enterprise partner asks to see your AI governance documentation, you have something that holds up.

The full Phase 1–3 package is [price]. I can show you the actual documents right now if you want to see what you'd receive.`,
      tips: ["Show Artifact 1 and 4 briefly on screen", "The ISO 42001 mention signals enterprise-grade to DSO leaders", "Offer to show the documents — it accelerates trust massively"],
    },
    cta: {
      duration: "25–30 sec",
      hook: "One conversation is all it takes to know if this is the right fit.",
      body: `[Client Name], I work with a small number of dental groups at any given time — I'm not a high-volume shop, I'm a dedicated advisor.

The next step is a 45-minute discovery call where I review your current AI landscape, tell you where your biggest exposures are, and give you an honest scope of what it would take to govern it properly.

Book at [link] or just reply to this message. I look forward to talking with you.`,
      tips: ["Scarcity is real for boutique advisory — lean into it", "45 min vs 30 min signals more serious engagement for DSO prospects", "Reply-to-video is frictionless — mention it as an option"],
    },
  },
  health_saas: {
    intro: {
      duration: "60–75 sec",
      hook: "Your enterprise sales cycle now has an AI governance checkpoint — and most healthcare SaaS companies aren't ready for it.",
      body: `Hi [Client Name], I'm [Your Name] from First Choice Cyber. I work with healthcare AI and SaaS companies on AI governance — specifically building the ISO 42001-aligned programs that enterprise health system buyers and insurance carriers are starting to require as a condition of procurement.

I've been tracking [Company Name] and I'm impressed by what you're building. But here's the reality of where enterprise healthcare sales is heading: the security questionnaires that used to ask about SOC 2 and HIPAA are now asking about your AI governance program, your model training policies, your bias evaluation, and your AI incident response capabilities.

If you can't answer those questions with documentation — not just policy language, real artifacts — you're creating friction in your biggest deals.

That's exactly what I build. Let me show you what that looks like in two minutes.`,
      tips: ["Lead with the enterprise sales friction angle — it's a revenue conversation, not a compliance conversation", "Reference their product or recent funding/news if you know it", "Frame it as competitive advantage, not just risk mitigation"],
    },
    case_studies: {
      duration: "60 sec",
      hook: "Here's how a healthcare AI startup used governance to close a $2M health system deal.",
      body: `A healthcare AI startup — clinical documentation assistant, about 40 employees — was in late-stage negotiations with a large IDN. The IDN's security team sent a 60-question AI governance questionnaire that their standard SOC 2 documentation couldn't answer.

We built their AI governance program in 8 weeks: ISO 42001-aligned policy, vendor due diligence framework, AI risk assessments for their core product, and a board-level governance disclosure package.

They answered every question on that questionnaire with documentation. Deal closed. The governance program is now a sales differentiator — they lead with it in enterprise pitches.

For a company your stage and size, the Phase 1–5 Compliance Readiness Program runs [price range]. It's the investment that removes governance as a blocker in your enterprise sales cycle.`,
      tips: ["Revenue impact story — they care about pipeline, not compliance", "8 weeks is fast — emphasize speed without sacrificing quality", "Reframe the investment as sales enablement, not cost"],
    },
    live_solution: {
      duration: "75–90 sec",
      hook: "Here's what your AI governance program would look like — and what it produces.",
      body: `For a healthcare SaaS company at your stage, here's what I build.

The Compliance Readiness Program covers five phases. We start with a complete AI System Inventory and Risk Assessment for your product portfolio — not just your internal tools, but the AI components within your product that your customers are buying.

Phase 2 addresses your third-party AI supply chain — OpenAI, Anthropic, AWS Bedrock, whatever's in your stack. We run formal vendor due diligence, confirm zero-training agreements, and build your subprocessor register so you can answer those questions on the questionnaire.

Phase 3 is the policy layer — your AI governance policy, your AI usage policy, and the documentation that maps everything to ISO 42001 clauses.

Phases 4 and 5 are monitoring controls and incident response — so when your enterprise buyer asks 'what's your process when your AI system makes an error affecting a patient', you have a written playbook to show them.

At the end, you have a governance disclosure package that travels with your enterprise proposals. It's the difference between a deal that stalls at security review and one that accelerates through it.`,
      tips: ["Product-level governance is key — they sell AI, not just use it", "Name their known AI infrastructure components (OpenAI API etc.)", "The disclosure package is the tangible sales tool — emphasize it"],
    },
    cta: {
      duration: "25–30 sec",
      hook: "Let's get your governance program enterprise-ready before your next big deal hits security review.",
      body: `[Client Name], the best time to build your AI governance program is before you need it in a deal. The second best time is right now.

I have availability for one new client engagement this quarter. If this resonates, let's do a 45-minute technical discovery call — I'll review your current AI architecture, tell you exactly where your governance gaps are relative to what enterprise buyers are asking, and scope what it would take to close them.

Book at [link] or reply directly. Looking forward to it.`,
      tips: ["One-client-per-quarter scarcity is credible and true for boutique advisory", "Technical discovery signals you understand their stack", "Deal-urgency close — before your next deal hits security review"],
    },
  },
  enterprise: {
    intro: {
      duration: "75–90 sec",
      hook: "Your board is going to ask about AI governance this year. The question is whether you'll have an answer.",
      body: `Hi [Client Name], I'm [Your Name] from First Choice Cyber. I work with health systems and integrated delivery networks on enterprise AI governance — specifically building the ISO 42001-aligned programs that satisfy board oversight requirements, insurance carrier mandates, and the emerging federal AI risk management expectations.

What I'm seeing at organizations your scale is a consistent pattern: significant AI deployment — dozens of systems across clinical, operational, and administrative domains — with governance infrastructure that was built for traditional IT, not for AI. The risk isn't theoretical anymore. OCR is beginning to investigate AI-related PHI disclosures. Your cyber insurance carrier is asking questions your policy documentation can't answer. And your clinical leadership is deploying AI decision-support tools that your governance team doesn't know exist.

I've built AI governance programs for organizations at your scale. I want to spend two minutes showing you what a mature enterprise AI governance program looks like — and what it takes to get there from where you likely are today.`,
      tips: ["Board + insurance + OCR — three pressure points in the first 30 seconds", "Shadow AI in clinical settings is the enterprise-specific nightmare scenario", "'Where you likely are today' signals you've done this before and know the pattern"],
    },
    case_studies: {
      duration: "75 sec",
      hook: "Here's what an enterprise AI governance buildout looks like in practice.",
      body: `A regional health system — 8 hospitals, significant outpatient footprint — came to us after their cyber insurance carrier added an AI governance questionnaire to their renewal. They had 47 AI systems in production. 12 of them were processing PHI. Three had BAA gaps. None had formal risk assessments. Their incident response playbook said nothing about AI.

We built their governance program over six months: complete AI system inventory, risk assessments for all Tier 3 and 4 systems, vendor due diligence framework embedded in procurement, AI governance policy with board sign-off, and a tested AI incident response playbook.

The insurance renewal went through without escalation. More importantly, when their Chief Medical Officer asked the board 'what's our AI risk posture', the Chief Information Security Officer had a 10-page governance program summary to present.

That's what a mature program delivers: not just compliance, but executive confidence.

For a system your size, the full Governance Transformation Program runs [price range] over 6–9 months.`,
      tips: ["Insurance renewal angle is highly resonant at enterprise — it's a real and immediate trigger", "47 systems / 12 PHI / 3 BAA gaps — specificity builds credibility", "CISO presenting to the board — that's the outcome they actually want"],
    },
    live_solution: {
      duration: "90 sec",
      hook: "Let me show you the actual program and deliverables.",
      body: `The AI Governance Transformation Program is a 6-phase engagement that builds your complete AI Management System aligned to ISO 42001.

Phase 1 is the enterprise AI inventory — we interview every department head, map every AI system including EHR-embedded AI, and produce the documented risk register your board needs to see.

Phase 2 stabilizes your vendor risk surface — BAA chain verification for every PHI-processing vendor, subprocessor registers, and formal due diligence assessments for your highest-risk AI partners.

Phase 3 is policy formalization — an AI governance policy with executive and board endorsement that maps to every ISO 42001 clause.

Phase 4 implements technical monitoring controls across your Category III and IV systems. Phase 5 builds and tests your AI incident response playbook with two facilitated tabletop exercises. Phase 6 embeds governance into procurement and product lifecycles.

At the end of the program, your organization is either ISO 42001 certification-ready, or has the enterprise governance disclosure package that satisfies payer audits, cyber insurance renewals, and board reporting requirements.

I can walk you through the actual deliverables — there are six core governance artifacts that come out of this program. Would that be useful for your team to review?`,
      tips: ["Show the roadmap artifact (Artifact 6) on screen", "Board endorsement at Phase 3 is key for enterprise — say it explicitly", "End with a question — it's an invitation, not a close"],
    },
    cta: {
      duration: "30–40 sec",
      hook: "The right next step is a scoping conversation with your CISO or Chief Compliance Officer.",
      body: `[Client Name], I work with a limited number of enterprise clients at any given time — this kind of program requires real advisory bandwidth, not a templated approach.

If this is the right moment for your organization, I'd like to schedule a 60-minute scoping call with you and whichever combination of your CISO, CCO, and legal team is appropriate. I'll prepare a preliminary assessment of your AI governance posture based on publicly available information before we meet — so you get value from the conversation regardless of outcome.

You can reach me directly at [email / phone], or book at [link]. I look forward to the conversation.`,
      tips: ["Name the stakeholders you want in the room — CISO, CCO, Legal", "Pre-meeting assessment offer is differentiated and signals serious preparation", "Direct contact info at enterprise level — not just a booking link"],
    },
  },
};

const SECTION_META = [
  { id: "intro", label: "Introduction", icon: "01", color: "#7C3AED", desc: "Hook the viewer, establish credibility, frame the problem" },
  { id: "case_studies", label: "Case Studies", icon: "02", color: "#0EA5E9", desc: "Prove it with a relevant story — brief, specific, confident" },
  { id: "live_solution", label: "Live Solution", icon: "03", color: "#10B981", desc: "Show the actual work — screen share, demo, walk the deliverables" },
  { id: "cta", label: "Call to Action", icon: "04", color: "#F59E0B", desc: "One clear next step — the discovery call" },
];

export default function VideoProposalBuilder() {
  const [clientType, setClientType] = useState("dental_small");
  const [activeSection, setActiveSection] = useState("intro");
  const [teleprompter, setTeleprompter] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(2);
  const [isScrolling, setIsScrolling] = useState(false);
  const [timer, setTimer] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const scrollRef = useRef(null);
  const scrollInterval = useRef(null);
  const timerInterval = useRef(null);

  const client = CLIENT_TYPES.find(c => c.id === clientType);
  const script = SCRIPTS[clientType][activeSection];

  useEffect(() => {
    if (timerRunning) {
      timerInterval.current = setInterval(() => setTimer(t => t + 1), 1000);
    } else {
      clearInterval(timerInterval.current);
    }
    return () => clearInterval(timerInterval.current);
  }, [timerRunning]);

  useEffect(() => {
    if (isScrolling && scrollRef.current) {
      scrollInterval.current = setInterval(() => {
        scrollRef.current.scrollTop += scrollSpeed;
      }, 50);
    } else {
      clearInterval(scrollInterval.current);
    }
    return () => clearInterval(scrollInterval.current);
  }, [isScrolling, scrollSpeed]);

  const formatTime = (s) => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
  const resetTimer = () => { setTimer(0); setTimerRunning(false); };

  return (
    <div style={{
      background: "#080C14",
      minHeight: "100vh",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#E2E8F0",
    }}>
      {/* Header */}
      <div style={{
        borderBottom: "1px solid #1E293B",
        padding: "20px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "linear-gradient(180deg, #0D1117 0%, #080C14 100%)",
      }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{
              width:8, height:8, borderRadius:"50%",
              background:"linear-gradient(135deg, #0D7377, #7C3AED)"
            }}/>
            <span style={{ fontSize:11, letterSpacing:"0.2em", color:"#64748B", textTransform:"uppercase", fontFamily:"'Courier New', monospace" }}>
              FIRST CHOICE CYBER
            </span>
          </div>
          <h1 style={{ margin:"4px 0 0", fontSize:20, fontWeight:"normal", color:"#F1F5F9", letterSpacing:"-0.01em" }}>
            Video Proposal Builder
          </h1>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{
            background: timerRunning ? "#1B2A1A" : "#0F172A",
            border: `1px solid ${timerRunning ? "#22C55E" : "#1E293B"}`,
            borderRadius: 8,
            padding: "8px 16px",
            display:"flex", alignItems:"center", gap:10,
            fontFamily:"'Courier New', monospace",
          }}>
            <span style={{ color: timerRunning ? "#22C55E" : "#475569", fontSize:18, fontWeight:"bold" }}>
              {formatTime(timer)}
            </span>
            <div style={{ display:"flex", gap:6 }}>
              <button onClick={() => setTimerRunning(r => !r)} style={{
                background: timerRunning ? "#DC2626" : "#22C55E",
                border:"none", borderRadius:4, padding:"3px 10px",
                color:"#fff", fontSize:11, cursor:"pointer", fontFamily:"inherit",
                letterSpacing:"0.05em",
              }}>{timerRunning ? "STOP" : "REC"}</button>
              <button onClick={resetTimer} style={{
                background:"transparent", border:"1px solid #334155",
                borderRadius:4, padding:"3px 8px",
                color:"#64748B", fontSize:11, cursor:"pointer",
              }}>↺</button>
            </div>
          </div>
          <button
            onClick={() => setTeleprompter(t => !t)}
            style={{
              background: teleprompter ? "linear-gradient(135deg, #7C3AED, #0EA5E9)" : "transparent",
              border: `1px solid ${teleprompter ? "transparent" : "#334155"}`,
              borderRadius:8, padding:"8px 18px",
              color: teleprompter ? "#fff" : "#64748B",
              fontSize:12, cursor:"pointer", letterSpacing:"0.05em",
              fontFamily:"'Courier New', monospace",
              transition:"all 0.2s",
            }}>
            {teleprompter ? "✦ TELEPROMPTER ON" : "TELEPROMPTER"}
          </button>
        </div>
      </div>

      <div style={{ display:"flex", height:"calc(100vh - 73px)" }}>
        {/* Left sidebar */}
        <div style={{
          width:280, borderRight:"1px solid #1E293B",
          background:"#0A0F1A",
          display:"flex", flexDirection:"column",
          flexShrink:0,
        }}>
          {/* Client selector */}
          <div style={{ padding:"20px 20px 16px", borderBottom:"1px solid #1E293B" }}>
            <div style={{ fontSize:10, letterSpacing:"0.15em", color:"#475569", marginBottom:10, fontFamily:"'Courier New', monospace" }}>
              CLIENT PROFILE
            </div>
            {CLIENT_TYPES.map(ct => (
              <button key={ct.id} onClick={() => setClientType(ct.id)} style={{
                display:"block", width:"100%", textAlign:"left",
                padding:"10px 12px", marginBottom:4, borderRadius:6,
                background: clientType === ct.id ? "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(14,165,233,0.1))" : "transparent",
                border: `1px solid ${clientType === ct.id ? "rgba(124,58,237,0.5)" : "transparent"}`,
                cursor:"pointer", transition:"all 0.15s",
              }}>
                <div style={{ color: clientType === ct.id ? "#C4B5FD" : "#94A3B8", fontSize:13, marginBottom:2 }}>
                  {ct.label}
                </div>
                <div style={{ color:"#475569", fontSize:11, fontFamily:"'Courier New', monospace" }}>
                  {ct.size} · {ct.budget}
                </div>
              </button>
            ))}
          </div>

          {/* Section nav */}
          <div style={{ padding:"16px 20px", flex:1 }}>
            <div style={{ fontSize:10, letterSpacing:"0.15em", color:"#475569", marginBottom:12, fontFamily:"'Courier New', monospace" }}>
              VIDEO SECTIONS
            </div>
            {SECTION_META.map((s, i) => (
              <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
                display:"flex", alignItems:"flex-start", gap:12,
                width:"100%", textAlign:"left", padding:"12px",
                marginBottom:6, borderRadius:8,
                background: activeSection === s.id ? `linear-gradient(135deg, ${s.color}18, ${s.color}08)` : "transparent",
                border: `1px solid ${activeSection === s.id ? s.color + "50" : "transparent"}`,
                cursor:"pointer", transition:"all 0.15s",
              }}>
                <div style={{
                  width:28, height:28, borderRadius:6, flexShrink:0,
                  background: activeSection === s.id ? s.color : "#1E293B",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:10, fontWeight:"bold", color:"#fff",
                  fontFamily:"'Courier New', monospace",
                  transition:"all 0.15s",
                }}>
                  {s.icon}
                </div>
                <div>
                  <div style={{ color: activeSection === s.id ? "#F1F5F9" : "#94A3B8", fontSize:13, marginBottom:2 }}>
                    {s.label}
                  </div>
                  <div style={{ color:"#475569", fontSize:11, lineHeight:1.4 }}>{s.desc}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Teleprompter controls */}
          {teleprompter && (
            <div style={{ padding:"16px 20px", borderTop:"1px solid #1E293B" }}>
              <div style={{ fontSize:10, letterSpacing:"0.15em", color:"#475569", marginBottom:10, fontFamily:"'Courier New', monospace" }}>
                SCROLL SPEED
              </div>
              <input type="range" min={0.5} max={5} step={0.5} value={scrollSpeed}
                onChange={e => setScrollSpeed(Number(e.target.value))}
                style={{ width:"100%", accentColor:"#7C3AED", marginBottom:10 }}
              />
              <button onClick={() => setIsScrolling(s => !s)} style={{
                width:"100%", padding:"8px",
                background: isScrolling ? "rgba(220,38,38,0.2)" : "rgba(124,58,237,0.2)",
                border: `1px solid ${isScrolling ? "#DC2626" : "#7C3AED"}`,
                borderRadius:6, color: isScrolling ? "#F87171" : "#C4B5FD",
                fontSize:12, cursor:"pointer", letterSpacing:"0.08em",
                fontFamily:"'Courier New', monospace",
              }}>
                {isScrolling ? "■ STOP SCROLL" : "▶ START SCROLL"}
              </button>
            </div>
          )}
        </div>

        {/* Main content */}
        <div style={{ flex:1, overflow:"hidden", display:"flex", flexDirection:"column" }}>
          {/* Section header */}
          <div style={{
            padding:"20px 32px",
            borderBottom:"1px solid #1E293B",
            background:"#0A0F1A",
            display:"flex", alignItems:"center", justifyContent:"space-between",
          }}>
            <div style={{ display:"flex", alignItems:"center", gap:16 }}>
              {(() => {
                const s = SECTION_META.find(s => s.id === activeSection);
                return (
                  <>
                    <div style={{
                      width:40, height:40, borderRadius:8,
                      background:`linear-gradient(135deg, ${s.color}, ${s.color}88)`,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      fontSize:12, fontWeight:"bold", color:"#fff",
                      fontFamily:"'Courier New', monospace",
                      boxShadow:`0 0 20px ${s.color}40`,
                    }}>{s.icon}</div>
                    <div>
                      <h2 style={{ margin:0, fontSize:20, fontWeight:"normal", color:"#F1F5F9" }}>{s.label}</h2>
                      <div style={{ color:"#64748B", fontSize:12 }}>{s.desc}</div>
                    </div>
                  </>
                );
              })()}
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ color:"#64748B", fontSize:11, fontFamily:"'Courier New', monospace", letterSpacing:"0.1em" }}>
                TARGET DURATION
              </div>
              <div style={{
                color:"#F59E0B", fontSize:18,
                fontFamily:"'Courier New', monospace",
              }}>
                {script.duration}
              </div>
            </div>
          </div>

          {/* Script content */}
          <div
            ref={scrollRef}
            style={{
              flex:1,
              overflow:"auto",
              padding: teleprompter ? "40px 80px" : "28px 32px",
              scrollBehavior:"smooth",
            }}>
            {teleprompter ? (
              /* Teleprompter mode */
              <div style={{
                maxWidth:760, margin:"0 auto",
              }}>
                <div style={{
                  background:"rgba(124,58,237,0.08)",
                  border:"1px solid rgba(124,58,237,0.2)",
                  borderRadius:8, padding:"14px 20px", marginBottom:32,
                  textAlign:"center",
                }}>
                  <span style={{ color:"#C4B5FD", fontSize:13, fontFamily:"'Courier New', monospace", letterSpacing:"0.1em" }}>
                    ✦ HOOK: {script.hook}
                  </span>
                </div>
                <div style={{
                  fontSize:24, lineHeight:1.9,
                  color:"#F1F5F9",
                  letterSpacing:"0.01em",
                  fontWeight:"normal",
                }}>
                  {script.body.split('\n\n').map((para, i) => (
                    <p key={i} style={{ marginBottom:"1.5em" }}>{para}</p>
                  ))}
                </div>
                <div style={{ height:200 }}/>
              </div>
            ) : (
              /* Normal mode */
              <div style={{ maxWidth:840 }}>
                {/* Hook */}
                <div style={{
                  background:"linear-gradient(135deg, rgba(124,58,237,0.1) 0%, rgba(14,165,233,0.05) 100%)",
                  border:"1px solid rgba(124,58,237,0.3)",
                  borderRadius:10, padding:"20px 24px", marginBottom:24,
                  position:"relative", overflow:"hidden",
                }}>
                  <div style={{
                    position:"absolute", top:0, left:0, width:3, height:"100%",
                    background:"linear-gradient(180deg, #7C3AED, #0EA5E9)",
                  }}/>
                  <div style={{ fontSize:10, letterSpacing:"0.2em", color:"#7C3AED", marginBottom:8, fontFamily:"'Courier New', monospace", paddingLeft:12 }}>
                    OPENING HOOK
                  </div>
                  <div style={{ fontSize:16, color:"#E2E8F0", fontStyle:"italic", lineHeight:1.6, paddingLeft:12 }}>
                    "{script.hook}"
                  </div>
                </div>

                {/* Script body */}
                <div style={{
                  background:"#0D1117",
                  border:"1px solid #1E293B",
                  borderRadius:10, padding:"24px 28px", marginBottom:24,
                }}>
                  <div style={{ fontSize:10, letterSpacing:"0.2em", color:"#475569", marginBottom:16, fontFamily:"'Courier New', monospace" }}>
                    FULL SCRIPT
                  </div>
                  {script.body.split('\n\n').map((para, i) => (
                    <p key={i} style={{
                      fontSize:15, lineHeight:1.8,
                      color: i === 0 ? "#CBD5E1" : "#94A3B8",
                      marginBottom:16, marginTop:0,
                    }}>{para}</p>
                  ))}
                </div>

                {/* Delivery tips */}
                <div style={{
                  background:"rgba(16,185,129,0.06)",
                  border:"1px solid rgba(16,185,129,0.2)",
                  borderRadius:10, padding:"20px 24px",
                }}>
                  <div style={{ fontSize:10, letterSpacing:"0.2em", color:"#10B981", marginBottom:14, fontFamily:"'Courier New', monospace" }}>
                    ✦ DELIVERY NOTES
                  </div>
                  {script.tips.map((tip, i) => (
                    <div key={i} style={{
                      display:"flex", gap:12, marginBottom:10, alignItems:"flex-start",
                    }}>
                      <div style={{
                        width:20, height:20, borderRadius:4, flexShrink:0,
                        background:"rgba(16,185,129,0.15)",
                        border:"1px solid rgba(16,185,129,0.3)",
                        display:"flex", alignItems:"center", justifyContent:"center",
                        fontSize:10, color:"#10B981", fontFamily:"'Courier New', monospace",
                      }}>{i+1}</div>
                      <div style={{ fontSize:13, color:"#6EE7B7", lineHeight:1.6 }}>{tip}</div>
                    </div>
                  ))}
                </div>

                {/* Video checklist */}
                <div style={{
                  marginTop:24,
                  background:"#0D1117",
                  border:"1px solid #1E293B",
                  borderRadius:10, padding:"20px 24px",
                }}>
                  <div style={{ fontSize:10, letterSpacing:"0.2em", color:"#475569", marginBottom:14, fontFamily:"'Courier New', monospace" }}>
                    PRE-RECORDING CHECKLIST
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                    {[
                      "Camera at eye level, clean background",
                      "First Choice Cyber artifact visible if showing live solution",
                      "Client name & company personalized in script",
                      "Loom / Vidyard recording started before opening",
                      "Good lighting — no backlit windows",
                      "Recording time: under 4 minutes total",
                      "Subject line ready: 'Custom AI governance review for [Practice Name]'",
                      "Booking link in video description",
                    ].map((item, i) => (
                      <div key={i} style={{ display:"flex", gap:8, alignItems:"flex-start" }}>
                        <span style={{ color:"#334155", fontSize:14, marginTop:1 }}>□</span>
                        <span style={{ fontSize:12, color:"#64748B", lineHeight:1.5 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right panel — section flow + metadata */}
        <div style={{
          width:220, borderLeft:"1px solid #1E293B",
          background:"#0A0F1A",
          display:"flex", flexDirection:"column",
          flexShrink:0, padding:"20px",
        }}>
          <div style={{ fontSize:10, letterSpacing:"0.15em", color:"#475569", marginBottom:14, fontFamily:"'Courier New', monospace" }}>
            PROPOSAL FLOW
          </div>

          {/* Timeline */}
          <div style={{ position:"relative" }}>
            {SECTION_META.map((s, i) => (
              <div key={s.id} style={{ position:"relative", paddingLeft:28, paddingBottom:i < 3 ? 24 : 0 }}>
                {/* Connector line */}
                {i < 3 && (
                  <div style={{
                    position:"absolute", left:9, top:20, width:2, height:"calc(100% - 4px)",
                    background: activeSection === s.id ? s.color + "60" : "#1E293B",
                  }}/>
                )}
                {/* Dot */}
                <div style={{
                  position:"absolute", left:0, top:4,
                  width:20, height:20, borderRadius:"50%",
                  background: activeSection === s.id ? s.color : "#1E293B",
                  border:`2px solid ${activeSection === s.id ? s.color : "#334155"}`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  cursor:"pointer",
                  boxShadow: activeSection === s.id ? `0 0 12px ${s.color}60` : "none",
                  transition:"all 0.2s",
                }} onClick={() => setActiveSection(s.id)}>
                  <div style={{
                    width:6, height:6, borderRadius:"50%",
                    background: activeSection === s.id ? "#fff" : "#475569",
                  }}/>
                </div>
                <button onClick={() => setActiveSection(s.id)} style={{
                  background:"none", border:"none", cursor:"pointer",
                  textAlign:"left", padding:0,
                }}>
                  <div style={{ color: activeSection === s.id ? "#F1F5F9" : "#64748B", fontSize:13, marginBottom:2 }}>
                    {s.label}
                  </div>
                  <div style={{ color:"#334155", fontSize:11, fontFamily:"'Courier New', monospace" }}>
                    {SCRIPTS[clientType][s.id].duration}
                  </div>
                </button>
              </div>
            ))}
          </div>

          <div style={{ flex:1 }}/>

          {/* Total duration */}
          <div style={{
            background:"#0D1117",
            border:"1px solid #1E293B",
            borderRadius:8, padding:"12px",
            marginBottom:12,
          }}>
            <div style={{ fontSize:10, color:"#475569", letterSpacing:"0.1em", fontFamily:"'Courier New', monospace", marginBottom:4 }}>
              TOTAL TARGET
            </div>
            <div style={{ fontSize:20, color:"#F59E0B", fontFamily:"'Courier New', monospace" }}>
              3–4 min
            </div>
            <div style={{ fontSize:11, color:"#475569", marginTop:2 }}>
              Optimal for async video
            </div>
          </div>

          {/* Platform tips */}
          <div style={{
            background:"#0D1117",
            border:"1px solid #1E293B",
            borderRadius:8, padding:"12px",
          }}>
            <div style={{ fontSize:10, color:"#475569", letterSpacing:"0.1em", fontFamily:"'Courier New', monospace", marginBottom:10 }}>
              BEST PLATFORMS
            </div>
            {[
              { name:"Loom", use:"Quick send, auto-transcribed" },
              { name:"Vidyard", use:"Enterprise, analytics" },
              { name:"BombBomb", use:"Email integration" },
            ].map(p => (
              <div key={p.name} style={{ marginBottom:8 }}>
                <div style={{ color:"#94A3B8", fontSize:12, fontWeight:"bold" }}>{p.name}</div>
                <div style={{ color:"#475569", fontSize:11 }}>{p.use}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
