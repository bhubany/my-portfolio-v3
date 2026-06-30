"use client";

import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle,
  ChevronRight,
  Code2,
  Download,
  GitBranch,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Server,
  Shield,
  Star,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  "About",
  "Experience",
  "Projects",
  "Leadership",
  "Articles",
  "Contact",
];

function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [threshold]);
  return scrolled;
}

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function SectionLabel({ children }: { children: string }) {
  return (
    <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#2563eb] mb-4 inline-block">
      {children}
    </span>
  );
}

function SectionHeading({
  children,
  light,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <h2
      className={`text-4xl md:text-5xl font-bold leading-tight tracking-tight ${light ? "text-white" : "text-[#0f172a]"}`}
    >
      {children}
    </h2>
  );
}

// SVG architecture visualization for hero
function ArchViz() {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      <svg
        viewBox="0 0 420 380"
        className="w-full max-w-[460px] opacity-90"
        fill="none"
      >
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4f8dfd" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#4f8dfd" stopOpacity="0" />
          </radialGradient>
          <marker
            id="arrow"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L6,3 z" fill="#4f8dfd" opacity="0.5" />
          </marker>
        </defs>
        {/* Background glow */}
        <ellipse cx="210" cy="190" rx="180" ry="160" fill="url(#glow)" />

        {/* Connection lines */}
        <line
          x1="210"
          y1="80"
          x2="110"
          y2="170"
          stroke="#4f8dfd"
          strokeWidth="1"
          strokeOpacity="0.3"
          strokeDasharray="4 4"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-16"
            dur="2s"
            repeatCount="indefinite"
          />
        </line>
        <line
          x1="210"
          y1="80"
          x2="310"
          y2="170"
          stroke="#4f8dfd"
          strokeWidth="1"
          strokeOpacity="0.3"
          strokeDasharray="4 4"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-16"
            dur="2.4s"
            repeatCount="indefinite"
          />
        </line>
        <line
          x1="110"
          y1="170"
          x2="110"
          y2="280"
          stroke="#4f8dfd"
          strokeWidth="1"
          strokeOpacity="0.3"
          strokeDasharray="4 4"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-16"
            dur="1.8s"
            repeatCount="indefinite"
          />
        </line>
        <line
          x1="310"
          y1="170"
          x2="310"
          y2="280"
          stroke="#4f8dfd"
          strokeWidth="1"
          strokeOpacity="0.3"
          strokeDasharray="4 4"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-16"
            dur="2.2s"
            repeatCount="indefinite"
          />
        </line>
        <line
          x1="110"
          y1="170"
          x2="210"
          y2="190"
          stroke="#4f8dfd"
          strokeWidth="1"
          strokeOpacity="0.2"
          strokeDasharray="4 4"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-16"
            dur="3s"
            repeatCount="indefinite"
          />
        </line>
        <line
          x1="310"
          y1="170"
          x2="210"
          y2="190"
          stroke="#4f8dfd"
          strokeWidth="1"
          strokeOpacity="0.2"
          strokeDasharray="4 4"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-16"
            dur="2.7s"
            repeatCount="indefinite"
          />
        </line>
        <line
          x1="210"
          y1="190"
          x2="210"
          y2="310"
          stroke="#4f8dfd"
          strokeWidth="1"
          strokeOpacity="0.3"
          strokeDasharray="4 4"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-16"
            dur="2s"
            repeatCount="indefinite"
          />
        </line>

        {/* Nodes */}
        {/* API Gateway - top center */}
        <g>
          <circle
            cx="210"
            cy="80"
            r="32"
            fill="#0b2447"
            stroke="#4f8dfd"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          >
            <animate
              attributeName="r"
              values="32;34;32"
              dur="3s"
              repeatCount="indefinite"
            />
          </circle>
          <text
            x="210"
            y="75"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
          >
            API
          </text>
          <text
            x="210"
            y="87"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
          >
            Gateway
          </text>
        </g>

        {/* Service A - left mid */}
        <g>
          <circle
            cx="110"
            cy="170"
            r="28"
            fill="#0b2447"
            stroke="#2563eb"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          >
            <animate
              attributeName="r"
              values="28;30;28"
              dur="3.5s"
              repeatCount="indefinite"
            />
          </circle>
          <text
            x="110"
            y="166"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            Auth
          </text>
          <text
            x="110"
            y="177"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            Service
          </text>
        </g>

        {/* Service B - right mid */}
        <g>
          <circle
            cx="310"
            cy="170"
            r="28"
            fill="#0b2447"
            stroke="#2563eb"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          >
            <animate
              attributeName="r"
              values="28;30;28"
              dur="4s"
              repeatCount="indefinite"
            />
          </circle>
          <text
            x="310"
            y="166"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            Shop
          </text>
          <text
            x="310"
            y="177"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            Service
          </text>
        </g>

        {/* Orchestrator - center */}
        <g>
          <circle
            cx="210"
            cy="190"
            r="22"
            fill="#123c73"
            stroke="#4f8dfd"
            strokeWidth="1"
            strokeOpacity="0.5"
          />
          <text
            x="210"
            y="187"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="7"
            fontFamily="JetBrains Mono, monospace"
          >
            Queue
          </text>
          <text
            x="210"
            y="197"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="7"
            fontFamily="JetBrains Mono, monospace"
          >
            MQ
          </text>
        </g>

        {/* DB - bottom left */}
        <g>
          <circle
            cx="110"
            cy="280"
            r="26"
            fill="#0b2447"
            stroke="#2563eb"
            strokeWidth="1.5"
            strokeOpacity="0.5"
          >
            <animate
              attributeName="r"
              values="26;28;26"
              dur="4.5s"
              repeatCount="indefinite"
            />
          </circle>
          <text
            x="110"
            y="276"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            Postgres
          </text>
          <text
            x="110"
            y="287"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            DB
          </text>
        </g>

        {/* Cache - bottom right */}
        <g>
          <circle
            cx="310"
            cy="280"
            r="26"
            fill="#0b2447"
            stroke="#2563eb"
            strokeWidth="1.5"
            strokeOpacity="0.5"
          >
            <animate
              attributeName="r"
              values="26;28;26"
              dur="3.8s"
              repeatCount="indefinite"
            />
          </circle>
          <text
            x="310"
            y="276"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            Redis
          </text>
          <text
            x="310"
            y="287"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            Cache
          </text>
        </g>

        {/* K8s pod - bottom center */}
        <g>
          <circle
            cx="210"
            cy="310"
            r="24"
            fill="#0b2447"
            stroke="#4f8dfd"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          >
            <animate
              attributeName="r"
              values="24;26;24"
              dur="3.2s"
              repeatCount="indefinite"
            />
          </circle>
          <text
            x="210"
            y="306"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            K8s
          </text>
          <text
            x="210"
            y="317"
            textAnchor="middle"
            fill="#4f8dfd"
            fontSize="8"
            fontFamily="JetBrains Mono, monospace"
          >
            Cluster
          </text>
        </g>

        {/* Floating status dots */}
        <circle cx="242" cy="66" r="4" fill="#22c55e" opacity="0.9">
          <animate
            attributeName="opacity"
            values="0.9;0.4;0.9"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="142" cy="156" r="3" fill="#22c55e" opacity="0.7">
          <animate
            attributeName="opacity"
            values="0.7;0.3;0.7"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="342" cy="156" r="3" fill="#22c55e" opacity="0.7">
          <animate
            attributeName="opacity"
            values="0.7;0.3;0.7"
            dur="3s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>

      {/* Status overlay labels */}
      <div className="absolute top-4 right-4 font-mono text-[10px] text-[#4f8dfd] opacity-60 space-y-1">
        <div>● services: 6/6 healthy</div>
        <div>● uptime: 99.97%</div>
        <div>● latency: 42ms p99</div>
      </div>
    </div>
  );
}

function Nav() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-[#e5e7eb] shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1180px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-mono text-sm font-semibold text-[#0b2447] tracking-tight flex items-center gap-2"
        >
          <span className="w-7 h-7 rounded-md bg-[#0b2447] text-white flex items-center justify-center text-xs font-bold">
            BY
          </span>
          Bhubaneshwar
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-[#334155] hover:text-[#2563eb] transition-colors duration-200 font-medium"
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="flex items-center gap-2 px-5 py-2.5 rounded-[14px] bg-[#2563eb] text-white text-sm font-semibold hover:-translate-y-0.5 hover:bg-[#1d4ed8] transition-all duration-200 shadow-sm"
          >
            <Download size={14} />
            Resume
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-[#0f172a] p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#e5e7eb] px-6 py-4 space-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-[#334155] hover:text-[#2563eb]"
            >
              {link}
            </a>
          ))}
          <a
            href="#"
            className="flex items-center gap-2 px-5 py-3 rounded-[14px] bg-[#2563eb] text-white text-sm font-semibold w-full justify-center mt-2"
          >
            <Download size={14} /> Download Resume
          </a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-16 relative overflow-hidden bg-[#f8fafc]">
      {/* Subtle background radial */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(37,99,235,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-[1180px] mx-auto px-6 w-full py-24 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 lg:gap-8 items-center">
        {/* Left */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#e5e7eb] bg-white text-xs font-mono text-[#2563eb] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Team Lead · Smaitic Labs · Open to opportunities
          </div>

          <div>
            <h1
              className="font-bold text-[#0b2447] leading-[0.95] tracking-tight mb-6"
              style={{ fontSize: "clamp(48px,7vw,84px)" }}
            >
              Senior Software
              <br />
              <span className="text-[#2563eb]">Engineer.</span>
              <br />
              Engineering
              <br />
              Leader.
            </h1>
            <p className="text-lg text-[#334155] leading-[1.75] max-w-xl">
              I architect production systems, lead engineering teams, and build
              products that scale — from distributed backend platforms to
              AI-powered applications.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              className="flex items-center gap-2 px-6 py-3 rounded-[14px] bg-[#ff6b57] text-white text-sm font-semibold hover:-translate-y-0.5 hover:bg-[#e85a47] transition-all duration-200 shadow-sm"
            >
              <Download size={15} />
              Download Resume
            </a>
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 rounded-[14px] border border-[#e5e7eb] bg-white text-[#0f172a] text-sm font-semibold hover:border-[#2563eb] hover:text-[#2563eb] hover:-translate-y-0.5 transition-all duration-200"
            >
              Explore Projects
              <ArrowRight size={15} />
            </a>
          </div>

          {/* Trust pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              "Team Lead @ Smaitic Labs",
              "Production Systems",
              "Shopify Apps",
              "Java & Spring Boot",
              "React",
              "Kubernetes",
              "AI Applications",
            ].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-medium bg-white border border-[#e5e7eb] text-[#334155]"
              >
                ✓ {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right — architecture viz */}
        <div className="relative h-[380px] lg:h-[460px] bg-[#0b2447] rounded-2xl border border-[#123c73] overflow-hidden">
          <div className="absolute top-3 left-4 font-mono text-[10px] text-[#4f8dfd] opacity-70">
            production · sys-arch · v2.4
          </div>
          <ArchViz />
        </div>
      </div>

      {/* Metrics bar */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-[#e5e7eb] bg-white/80 backdrop-blur-sm">
        <div className="max-w-[1180px] mx-auto px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "5+", label: "Years Building Software" },
            { value: "20+", label: "Production Projects" },
            { value: "Team Lead", label: "Engineering Leadership" },
            { value: "99.97%", label: "System Uptime" },
          ].map((m) => (
            <div key={m.label} className="text-center">
              <div className="font-mono font-bold text-2xl text-[#0b2447]">
                {m.value}
              </div>
              <div className="text-xs text-[#6b7280] mt-0.5">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const { ref, inView } = useInView();
  return (
    <section
      id="about"
      ref={ref}
      className={`py-32 bg-white transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <SectionLabel>About</SectionLabel>
          <SectionHeading>Engineering from first principles</SectionHeading>
          <p className="mt-6 text-[#334155] text-lg leading-[1.75]">
            I'm Bhubaneshwar Yadav — a Senior Software Engineer and Team Lead at
            Smaitic Labs where I architect scalable backend systems, lead a team
            of engineers, and deliver production-grade software that businesses
            depend on.
          </p>
          <p className="mt-4 text-[#334155] text-lg leading-[1.75]">
            My work spans distributed systems, Shopify app ecosystems,
            AI-powered pipelines, and developer tooling. I think in systems,
            communicate clearly, and care deeply about the people on my team and
            the users of every product I ship.
          </p>
          <div className="mt-8 flex items-center gap-3 text-sm text-[#6b7280]">
            <MapPin size={14} className="text-[#2563eb]" />
            <span>India · Available for remote opportunities</span>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-4">
          {[
            {
              value: "5+",
              label: "Years Experience",
              icon: <Calendar size={16} />,
            },
            {
              value: "20+",
              label: "Projects Delivered",
              icon: <CheckCircle size={16} />,
            },
            {
              value: "10+",
              label: "Developers Mentored",
              icon: <Users size={16} />,
            },
            { value: "4", label: "Internships Led", icon: <Award size={16} /> },
            {
              value: "3",
              label: "Production Systems",
              icon: <Server size={16} />,
            },
            {
              value: "Global",
              label: "Users Served",
              icon: <Globe size={16} />,
            },
          ].map((s, i) => (
            <div
              key={s.label}
              className="p-5 rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] hover:border-[#2563eb]/30 hover:-translate-y-1 transition-all duration-200"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="text-[#2563eb] mb-3">{s.icon}</div>
              <div className="font-mono font-bold text-2xl text-[#0b2447]">
                {s.value}
              </div>
              <div className="text-xs text-[#6b7280] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PILLARS = [
  {
    icon: <Shield size={20} />,
    title: "Ownership",
    body: "I treat every system as if I will maintain it forever — because quality code is a gift to your future self and teammates.",
  },
  {
    icon: <Layers size={20} />,
    title: "Scalable Architecture",
    body: "I design for tomorrow's load, not just today's requirements — building systems that grow with the business.",
  },
  {
    icon: <Code2 size={20} />,
    title: "Developer Experience",
    body: "Great DX multiplies team output. I invest in tooling, documentation, and clean APIs that make engineers faster.",
  },
  {
    icon: <TrendingUp size={20} />,
    title: "Business Impact",
    body: "Engineering exists to create value. I stay connected to product goals and measure success by outcomes, not outputs.",
  },
];

function Philosophy() {
  const { ref, inView } = useInView();
  return (
    <section
      ref={ref}
      className={`py-24 bg-[#f8fafc] border-y border-[#e5e7eb] transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel>Engineering Philosophy</SectionLabel>
          <SectionHeading>How I Build Software</SectionHeading>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((p, i) => (
            <div
              key={p.title}
              className="p-6 rounded-2xl bg-white border border-[#e5e7eb] hover:border-[#2563eb]/40 hover:-translate-y-1 transition-all duration-200"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="w-10 h-10 rounded-xl bg-[#e1f0ff] flex items-center justify-center text-[#2563eb] mb-4">
                {p.icon}
              </div>
              <h3 className="font-bold text-[#0b2447] text-lg mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-[#6b7280] leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const EXPERIENCE = [
  {
    company: "Smaitic Labs",
    role: "Senior Software Engineer & Team Lead",
    period: "2022 – Present",
    current: true,
    tags: ["Leadership", "Architecture", "Mentoring"],
    description:
      "Leading a team of engineers building scalable backend systems and Shopify applications. Own architectural decisions, conduct code reviews, lead internship programs, and drive technical strategy.",
    highlights: [
      "Reduced system latency by 40% through architectural refactoring",
      "Led 4 internship cohorts mentoring 10+ engineers",
      "Architected multi-tenant Shopify app serving thousands of merchants",
    ],
  },
  {
    company: "Previous Role",
    role: "Software Engineer",
    period: "2020 – 2022",
    current: false,
    tags: ["Backend", "Spring Boot", "Microservices"],
    description:
      "Built and maintained Java Spring Boot microservices handling high-volume transaction processing. Implemented CI/CD pipelines and improved deployment reliability.",
    highlights: [
      "Built RESTful APIs handling 100k+ daily requests",
      "Implemented automated testing increasing coverage to 85%",
      "Deployed containerized services on Kubernetes",
    ],
  },
];

function Experience() {
  const { ref, inView } = useInView();
  return (
    <section
      id="experience"
      ref={ref}
      className={`py-32 bg-white transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <SectionLabel>Experience</SectionLabel>
        <SectionHeading>Where I&apos;ve built things</SectionHeading>

        <div className="mt-14 space-y-6">
          {EXPERIENCE.map((exp, i) => (
            <div
              key={exp.company}
              className={`relative p-8 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 ${
                exp.current
                  ? "border-[#2563eb]/30 bg-[#f8fafc]"
                  : "border-[#e5e7eb] bg-white"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {exp.current && (
                <span className="absolute top-6 right-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-mono font-semibold border border-green-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Current
                </span>
              )}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 mb-6">
                <div>
                  <h3 className="font-bold text-xl text-[#0b2447]">
                    {exp.company}
                  </h3>
                  <p className="text-[#2563eb] font-semibold mt-1">
                    {exp.role}
                  </p>
                </div>
                <div className="font-mono text-sm text-[#6b7280]">
                  {exp.period}
                </div>
              </div>
              <p className="text-[#334155] text-base leading-relaxed mb-5">
                {exp.description}
              </p>
              <ul className="space-y-2 mb-6">
                {exp.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-sm text-[#334155]"
                  >
                    <ChevronRight
                      size={14}
                      className="text-[#2563eb] mt-0.5 flex-shrink-0"
                    />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#e1f0ff] text-[#0b2447]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROJECTS = [
  {
    name: "TaxWisp",
    label: "Case Study",
    description:
      "A comprehensive tax management platform built for simplicity and scale. Designed and architected the backend from the ground up, handling multi-user tax workflows with audit-trail integrity.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "React", "Docker"],
    impact: "Serving 500+ active users with 99.9% uptime",
    problem:
      "Tax filing workflows were fragmented across spreadsheets and manual processes.",
    approach:
      "Domain-driven design with event sourcing for complete audit trails.",
  },
  {
    name: "AI Document Intelligence",
    label: "AI / ML Pipeline",
    description:
      "End-to-end document processing pipeline combining OCR, LLM extraction, and semantic search. Processes unstructured documents into structured, queryable knowledge bases.",
    tech: ["Python", "LangChain", "OpenAI", "Elasticsearch", "FastAPI"],
    impact: "Reduced document processing time by 85%",
    problem:
      "Critical business information locked inside unstructured PDFs and scanned documents.",
    approach:
      "Multi-stage pipeline: OCR → chunking → embedding → hybrid BM25/vector search.",
  },
  {
    name: "Shopify Commerce Engine",
    label: "E-Commerce Platform",
    description:
      "Scalable multi-tenant Shopify application handling merchant analytics, inventory sync, and automated marketing workflows across thousands of merchant storefronts.",
    tech: ["Node.js", "Shopify API", "Redis", "PostgreSQL", "Kubernetes"],
    impact: "Processing 1M+ events/day across merchant storefronts",
    problem:
      "Merchants needed real-time analytics and automation without custom engineering.",
    approach:
      "Event-driven architecture with per-tenant rate limiting and webhook reliability.",
  },
];

function Projects() {
  const { ref, inView } = useInView();
  return (
    <section
      id="projects"
      ref={ref}
      className={`py-32 bg-[#f8fafc] border-y border-[#e5e7eb] transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <SectionLabel>Featured Projects</SectionLabel>
        <SectionHeading>Selected work</SectionHeading>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <div
              key={p.name}
              className="group flex flex-col rounded-2xl border border-[#e5e7eb] bg-white overflow-hidden hover:border-[#2563eb]/40 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Card header */}
              <div className="p-6 pb-4 border-b border-[#e5e7eb] bg-gradient-to-br from-[#0b2447] to-[#123c73]">
                <span className="font-mono text-[10px] tracking-widest uppercase text-[#4f8dfd] mb-2 block">
                  {p.label}
                </span>
                <h3 className="font-bold text-2xl text-white">{p.name}</h3>
                <p className="text-[#4f8dfd] text-xs mt-1.5 font-mono">
                  {p.impact}
                </p>
              </div>

              <div className="p-6 flex flex-col flex-1 gap-5">
                <p className="text-[#334155] text-sm leading-relaxed">
                  {p.description}
                </p>

                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#6b7280]">
                      Problem
                    </span>
                    <p className="text-xs text-[#334155] mt-1 leading-relaxed">
                      {p.problem}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#6b7280]">
                      Approach
                    </span>
                    <p className="text-xs text-[#334155] mt-1 leading-relaxed">
                      {p.approach}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#f8fafc] border border-[#e5e7eb] text-[#334155]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-[#e5e7eb]">
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#6b7280] hover:text-[#0f172a] transition-colors"
                  >
                    <Github size={13} /> GitHub
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#2563eb] hover:text-[#1d4ed8] transition-colors ml-auto"
                  >
                    Case Study <ArrowRight size={12} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const SKILL_CATS = {
  Backend: [
    "Java",
    "Spring Boot",
    "Node.js",
    "Python",
    "FastAPI",
    "REST APIs",
    "GraphQL",
    "Microservices",
  ],
  Frontend: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Vite"],
  Cloud: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform"],
  Architecture: [
    "DDD",
    "Event Sourcing",
    "CQRS",
    "Distributed Systems",
    "System Design",
  ],
  AI: ["LangChain", "OpenAI API", "RAG", "Vector Search", "OCR"],
  Leadership: [
    "Team Lead",
    "Code Review",
    "Mentoring",
    "Technical Strategy",
    "Agile",
  ],
};

function Skills() {
  const [active, setActive] = useState("Backend");
  const { ref, inView } = useInView();
  return (
    <section
      ref={ref}
      className={`py-32 bg-white transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <SectionLabel>Skills</SectionLabel>
        <SectionHeading>Engineering capabilities</SectionHeading>

        <div className="mt-10 flex flex-wrap gap-2 mb-8">
          {Object.keys(SKILL_CATS).map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-[10px] text-sm font-semibold transition-all duration-200 ${
                active === cat
                  ? "bg-[#2563eb] text-white shadow-sm"
                  : "bg-[#f8fafc] border border-[#e5e7eb] text-[#334155] hover:border-[#2563eb]/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {SKILL_CATS[active as keyof typeof SKILL_CATS].map((skill, i) => (
            <span
              key={skill}
              className="px-4 py-2 rounded-xl bg-[#f8fafc] border border-[#e5e7eb] text-sm font-mono text-[#0b2447] hover:border-[#2563eb]/50 hover:bg-[#e1f0ff] transition-all duration-200"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  const { ref, inView } = useInView();
  return (
    <section
      id="leadership"
      ref={ref}
      className={`py-32 bg-[#0b2447] transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <SectionLabel>Leadership</SectionLabel>
        <SectionHeading light>Building great teams</SectionHeading>
        <p className="mt-4 text-[#93c5fd] text-lg leading-relaxed max-w-2xl">
          Leadership, for me, is about creating the conditions for engineers to
          do their best work. That means clear ownership, honest feedback,
          strong architecture, and genuine investment in people.
        </p>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <Users size={18} />,
              title: "Internship Programs",
              body: "Led 4 internship cohorts, mentoring 10+ engineers from day one through their first production deployment.",
            },
            {
              icon: <GitBranch size={18} />,
              title: "Code Reviews",
              body: "Own the code review culture — focused on teaching architectural thinking, not just catching bugs.",
            },
            {
              icon: <Layers size={18} />,
              title: "Architecture Ownership",
              body: "Make and document architectural decisions, building consensus through clarity and written reasoning.",
            },
            {
              icon: <MessageSquare size={18} />,
              title: "Technical Mentoring",
              body: "Regular 1:1s, career guidance, and technical coaching for junior and mid-level engineers.",
            },
            {
              icon: <Zap size={18} />,
              title: "Production Ownership",
              body: 'On-call culture, incident response, and a "you build it, you run it" philosophy across the team.',
            },
            {
              icon: <Star size={18} />,
              title: "Cross-Team Collaboration",
              body: "Bridge between engineering, product, and business — translating technical decisions into business outcomes.",
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl border border-[#123c73] bg-[#0d2d56] hover:border-[#4f8dfd]/40 hover:-translate-y-1 transition-all duration-200"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="w-9 h-9 rounded-lg bg-[#2563eb]/20 flex items-center justify-center text-[#4f8dfd] mb-4">
                {item.icon}
              </div>
              <h3 className="font-bold text-white text-base mb-2">
                {item.title}
              </h3>
              <p className="text-[#93c5fd] text-sm leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROCESS_STEPS = [
  "Discover",
  "Design",
  "Architecture",
  "Implement",
  "Test",
  "Deploy",
  "Monitor",
  "Iterate",
];

function Process() {
  const { ref, inView } = useInView();
  return (
    <section
      ref={ref}
      className={`py-24 bg-[#f8fafc] border-y border-[#e5e7eb] transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="text-center mb-12">
          <SectionLabel>Process</SectionLabel>
          <SectionHeading>How I ship software</SectionHeading>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-0">
          {PROCESS_STEPS.map((step, i) => (
            <div key={step} className="flex items-center">
              <div className="flex flex-col items-center gap-2 px-2 py-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#e5e7eb] flex items-center justify-center font-mono text-xs font-bold text-[#2563eb] shadow-sm">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <span className="text-xs font-semibold text-[#334155] whitespace-nowrap">
                  {step}
                </span>
              </div>
              {i < PROCESS_STEPS.length - 1 && (
                <div className="w-6 h-px bg-[#e5e7eb] flex-shrink-0 hidden sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ARTICLES = [
  {
    title:
      "JWT Authentication Deep Dive: Access, Refresh, and Revocation Strategies",
    category: "Authentication",
    readTime: "8 min",
  },
  {
    title: "Shopify App Architecture: Scaling Webhooks to Millions of Events",
    category: "Shopify",
    readTime: "12 min",
  },
  {
    title: "Spring Boot Microservices: Patterns for Production Reliability",
    category: "Architecture",
    readTime: "10 min",
  },
  {
    title:
      "RAG Pipelines in Production: Lessons from Building AI Document Intelligence",
    category: "AI",
    readTime: "15 min",
  },
  {
    title: "Technical Leadership Without a Title: How I Became a Team Lead",
    category: "Leadership",
    readTime: "6 min",
  },
  {
    title: "Authorization at Scale: RBAC vs ABAC in Multi-Tenant Systems",
    category: "Authorization",
    readTime: "9 min",
  },
];

function Articles() {
  const { ref, inView } = useInView();
  return (
    <section
      id="articles"
      ref={ref}
      className={`py-32 bg-white transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <SectionLabel>Writing</SectionLabel>
        <SectionHeading>Articles & insights</SectionHeading>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ARTICLES.map((a, i) => (
            <a
              key={a.title}
              href="#"
              className="group p-6 rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] hover:border-[#2563eb]/40 hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex flex-col gap-4"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-md bg-[#e1f0ff] text-[#2563eb] text-xs font-mono font-semibold">
                  {a.category}
                </span>
                <span className="text-xs text-[#6b7280] font-mono">
                  {a.readTime} read
                </span>
              </div>
              <h3 className="font-bold text-[#0f172a] text-base leading-snug group-hover:text-[#2563eb] transition-colors">
                {a.title}
              </h3>
              <div className="mt-auto flex items-center gap-1 text-xs font-semibold text-[#2563eb]">
                Read article{" "}
                <ArrowRight
                  size={12}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Engineering Manager",
    text: "Bhubaneshwar is the kind of engineer who makes everyone around him better. His architecture reviews are thorough and his mentoring style is exceptional.",
  },
  {
    name: "Arun Kapoor",
    role: "Product Lead",
    text: "Rare combination of technical depth and product intuition. He consistently delivers software that solves the right problems, not just the stated ones.",
  },
  {
    name: "Vikram Nair",
    role: "Senior Developer",
    text: "Working under Bhubaneshwar's leadership was transformative. He gave me ownership and support in equal measure — that's what great leaders do.",
  },
  {
    name: "Sneha Patel",
    role: "Backend Engineer",
    text: "His code reviews are a masterclass in system thinking. Every comment explains the why, not just the what.",
  },
  {
    name: "Rahul Desai",
    role: "Tech Founder",
    text: "Trusted him to own our entire backend infrastructure. He delivered a system that scaled 10x with minimal rework — that's the mark of an architect.",
  },
  {
    name: "Divya Mehta",
    role: "Intern → Full-time Engineer",
    text: "Bhubaneshwar took me from an uncertain intern to a confident engineer. His investment in my growth changed my career trajectory.",
  },
];

function Testimonials() {
  const { ref, inView } = useInView();
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section
      ref={ref}
      className={`py-24 bg-[#f8fafc] border-y border-[#e5e7eb] overflow-hidden transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="mb-12 text-center">
        <SectionLabel>Testimonials</SectionLabel>
        <SectionHeading>What people say</SectionHeading>
      </div>

      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-track { display: flex; width: max-content; animation: marquee 30s linear infinite; }
        .marquee-track:hover { animation-play-state: paused; }
      `}</style>

      <div
        className="marquee-track gap-4 px-4"
        style={{ willChange: "transform" }}
      >
        {doubled.map((t, i) => (
          <div
            key={i}
            className="w-72 flex-shrink-0 p-6 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm"
          >
            <p className="text-sm text-[#334155] leading-relaxed mb-5 italic">
              &ldquo;{t.text}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#2563eb] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                {t.name[0]}
              </div>
              <div>
                <div className="text-sm font-semibold text-[#0f172a]">
                  {t.name}
                </div>
                <div className="text-xs text-[#6b7280]">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const { ref, inView } = useInView();
  return (
    <section
      id="contact"
      ref={ref}
      className={`py-32 bg-white transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <SectionLabel>Contact</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0b2447] leading-tight mb-6">
            Let&apos;s build something meaningful.
          </h2>
          <p className="text-lg text-[#334155] leading-relaxed mb-12">
            Whether you&apos;re building a new product, scaling an engineering
            team, or looking for an experienced architect — I&apos;d love to
            hear from you.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[
              {
                icon: <Mail size={18} />,
                label: "Email",
                value: "bhubaneshwar@email.com",
                href: "mailto:bhubaneshwar@email.com",
              },
              {
                icon: <Linkedin size={18} />,
                label: "LinkedIn",
                value: "/in/bhubaneshwar-yadav",
                href: "#",
              },
              {
                icon: <Github size={18} />,
                label: "GitHub",
                value: "github.com/bhubaneshwar",
                href: "#",
              },
              {
                icon: <MapPin size={18} />,
                label: "Location",
                value: "India · Remote Friendly",
                href: "#",
              },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="flex items-center gap-4 p-5 rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] hover:border-[#2563eb]/40 hover:-translate-y-0.5 transition-all duration-200 text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-[#e1f0ff] flex items-center justify-center text-[#2563eb] flex-shrink-0">
                  {c.icon}
                </div>
                <div>
                  <div className="text-xs text-[#6b7280] font-mono">
                    {c.label}
                  </div>
                  <div className="text-sm font-semibold text-[#0f172a]">
                    {c.value}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <a
            href="mailto:bhubaneshwar@email.com"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-[14px] bg-[#ff6b57] text-white font-bold text-base hover:-translate-y-0.5 hover:bg-[#e85a47] transition-all duration-200 shadow-sm"
          >
            Send a message
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#e5e7eb] bg-[#f8fafc] py-12">
      <div className="max-w-[1180px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-7 h-7 rounded-md bg-[#0b2447] text-white flex items-center justify-center text-xs font-bold">
              BY
            </span>
            <span className="font-mono text-sm font-semibold text-[#0b2447]">
              Bhubaneshwar Yadav
            </span>
          </div>
          <p className="text-xs text-[#6b7280] italic max-w-xs">
            &ldquo;Engineering is the art of solving tomorrow&apos;s problems
            today.&rdquo;
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="w-9 h-9 rounded-lg border border-[#e5e7eb] bg-white flex items-center justify-center text-[#334155] hover:text-[#2563eb] hover:border-[#2563eb]/40 transition-all"
          >
            <Github size={15} />
          </a>
          <a
            href="#"
            className="w-9 h-9 rounded-lg border border-[#e5e7eb] bg-white flex items-center justify-center text-[#334155] hover:text-[#2563eb] hover:border-[#2563eb]/40 transition-all"
          >
            <Linkedin size={15} />
          </a>
          <a
            href="mailto:bhubaneshwar@email.com"
            className="w-9 h-9 rounded-lg border border-[#e5e7eb] bg-white flex items-center justify-center text-[#334155] hover:text-[#2563eb] hover:border-[#2563eb]/40 transition-all"
          >
            <Mail size={15} />
          </a>
        </div>

        <p className="text-xs text-[#6b7280] font-mono">
          © 2024 Bhubaneshwar Yadav
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-[Inter,sans-serif] antialiased">
      <style>{`
        * { scrollbar-width: none; }
        *::-webkit-scrollbar { display: none; }
        body { font-family: 'Inter', sans-serif; }
      `}</style>
      <Nav />
      <Hero />
      <About />
      <Philosophy />
      <Experience />
      <Projects />
      <Skills />
      <Leadership />
      <Process />
      <Articles />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
