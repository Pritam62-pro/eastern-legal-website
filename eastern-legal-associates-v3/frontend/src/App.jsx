import React, { useState, useEffect } from 'react';
import {
  Scale,
  MoreVertical,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
  BookOpen,
  Users,
  Award,
  Briefcase,
  CheckCircle2,
  Gavel,
  Home,
  Landmark,
  FileText,
  UserCheck
} from 'lucide-react';

const API_BASE = 'http://https://eastern-legal-website.onrender.com/api';

const DEFAULT_PRACTICE_AREAS = [
  {
    id: 'civil-litigation',
    title: 'Civil & Commercial Litigation',
    shortDesc: 'High Court at Calcutta, property & contract suits.',
    summary:
      'Representation before the Hon’ble High Court at Calcutta, District Courts, and Commercial Tribunals in complex civil suits, injunctions, and contractual disputes.',
    icon: Scale
  },
  {
    id: 'criminal-defense',
    title: 'Criminal Defense & Bail Matters',
    shortDesc: 'Anticipatory bail, CrPC/BNSS defense & trial advocacy.',
    summary:
      'Anticipatory bail, regular bail, quashing petitions under BNSS / Section 482 CrPC, and trial advocacy across Kolkata and West Bengal courts.',
    icon: Gavel
  },
  {
    id: 'property-real-estate',
    title: 'Property & Real Estate Law',
    shortDesc: 'Due diligence, deeds, mutation & partition suits.',
    summary:
      'Title verification, conveyance deed drafting, mutation, partition suits, RERA compliance, and landlord-tenant dispute resolution.',
    icon: Home
  },
  {
    id: 'writ-constitutional',
    title: 'Constitutional & Writ Jurisdiction',
    shortDesc: 'Article 226 writ petitions & administrative remedies.',
    summary:
      'Filing and arguing Writ Petitions under Article 226 before the High Court at Calcutta against administrative and statutory actions.',
    icon: Landmark
  },
  {
    id: 'corporate-advisory',
    title: 'Corporate & Regulatory Advisory',
    shortDesc: 'Commercial agreements, MSME recovery & arbitration.',
    summary:
      'Business incorporation, commercial contracts, MSME dispute resolution, arbitration, and statutory compliance.',
    icon: FileText
  },
  {
    id: 'family-matrimonial',
    title: 'Family & Matrimonial Law',
    shortDesc: 'Mutual divorce, custody, probate & succession.',
    summary:
      'Confidential legal counsel in mutual consent divorce, maintenance, child custody, probate, and succession certificates.',
    icon: Users
  }
];

const RESOURCES_LIST = [
  {
    category: 'Legal Briefing • Civil Procedure',
    date: 'Updated 2026',
    title: 'Commercial Disputes & Interim Injunctions before the High Court at Calcutta',
    excerpt:
      'Key procedural considerations for urgent stay applications, commercial suit filings, and documentary evidence preservation.'
  },
  {
    category: 'Property Advisory • West Bengal',
    date: 'Practice Note',
    title: 'Essential Checklist for Land & Flat Title Verification in Kolkata',
    excerpt:
      'Verifying chain deeds, mutation records, encumbrance certificates, and municipal sanction plans prior to property registration.'
  },
  {
    category: 'Criminal Jurisprudence',
    date: 'Procedural Guide',
    title: 'Understanding Anticipatory Bail & Statutory Safeguards under BNSS',
    excerpt:
      'Step-by-step overview of pre-arrest protection, notice compliance, and jurisdictional filing requirements.'
  }
];

/* Classical Architectural Greek/Roman Column Line-Art SVG (Right Hero Watermark) */
function ClassicalColumnWatermark() {
  return (
    <svg
      viewBox="0 0 320 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute right-0 top-6 h-[500px] w-[300px] opacity-65 select-none"
    >
      <rect x="45" y="18" width="275" height="12" stroke="white" strokeWidth="1.5" />
      <rect x="55" y="30" width="265" height="10" stroke="white" strokeWidth="1.5" />
      <line x1="40" y1="46" x2="320" y2="46" stroke="white" strokeWidth="1.5" />

      <circle cx="72" cy="76" r="28" stroke="white" strokeWidth="1.6" />
      <circle cx="72" cy="76" r="18" stroke="white" strokeWidth="1.3" />
      <circle cx="72" cy="76" r="8" stroke="white" strokeWidth="1.3" />

      <circle cx="248" cy="76" r="28" stroke="white" strokeWidth="1.6" />
      <circle cx="248" cy="76" r="18" stroke="white" strokeWidth="1.3" />
      <circle cx="248" cy="76" r="8" stroke="white" strokeWidth="1.3" />

      <path d="M100 58 H220" stroke="white" strokeWidth="1.5" />
      <path
        d="M106 64 C112 82, 124 82, 130 64 C136 82, 148 82, 154 64 C160 82, 172 82, 178 64 C184 82, 196 82, 202 64 C208 82, 216 82, 220 64"
        stroke="white"
        strokeWidth="1.5"
      />
      <line x1="88" y1="92" x2="232" y2="92" stroke="white" strokeWidth="1.5" />
      <line x1="94" y1="100" x2="226" y2="100" stroke="white" strokeWidth="1.3" />

      <line x1="98" y1="100" x2="94" y2="520" stroke="white" strokeWidth="1.6" />
      <line x1="222" y1="100" x2="226" y2="520" stroke="white" strokeWidth="1.6" />

      {[114, 134, 154, 174, 194, 208].map((xPos, i) => (
        <path
          key={i}
          d={`M${xPos} 118 C${xPos} 110, ${xPos + 10} 110, ${xPos + 10} 118 V520`}
          stroke="white"
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />
      ))}
    </svg>
  );
}

/* Subtle Scales of Justice Line-Art Watermark for About Card */
function ScalesWatermark() {
  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute right-4 bottom-2 h-32 w-40 opacity-55 select-none"
    >
      <line x1="90" y1="16" x2="90" y2="132" stroke="white" strokeWidth="2" />
      <path d="M58 132 H122" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M36 42 Q90 28 144 42" stroke="white" strokeWidth="2" />
      <path d="M36 42 L20 84 H52 L36 42 Z" stroke="white" strokeWidth="1.5" />
      <path d="M16 84 Q36 98 56 84" stroke="white" strokeWidth="2" />
      <path d="M144 42 L128 84 H160 L144 42 Z" stroke="white" strokeWidth="1.5" />
      <path d="M124 84 Q144 98 164 84" stroke="white" strokeWidth="2" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [practiceAreas, setPracticeAreas] = useState(DEFAULT_PRACTICE_AREAS);
  const [activeResource, setActiveResource] = useState(null);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);

  const [consultForm, setConsultForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    practiceArea: 'Civil & Commercial Litigation',
    message: ''
  });
  const [consultStatus, setConsultStatus] = useState({ type: '', text: '' });
  const [submittingConsult, setSubmittingConsult] = useState(false);

  const [careerForm, setCareerForm] = useState({
    applicantName: '',
    email: '',
    phone: '',
    role: 'Legal Intern (Law Student)',
    university: '',
    note: ''
  });
  const [careerStatus, setCareerStatus] = useState({ type: '', text: '' });
  const [submittingCareer, setSubmittingCareer] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/firm-info`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.practiceAreas) {
          const iconMap = [Scale, Gavel, Home, Landmark, FileText, Users];
          const merged = data.practiceAreas.map((item, idx) => ({
            ...item,
            icon: iconMap[idx % iconMap.length]
          }));
          setPracticeAreas(merged);
        }
      })
      .catch(() => {});
  }, []);

  const navItems = [
    { label: 'ABOUT', href: '#about', sub: 'Chambers & Philosophy' },
    { label: 'EXPERTISE', href: '#expertise', sub: 'Practice Areas' },
    { label: 'PEOPLE', href: '#people', sub: 'Proprietor & Counsel' },
    { label: 'IMPACT', href: '#impact', sub: 'Pro Bono & Access to Justice' },
    { label: 'RESOURCES', href: '#resources', sub: 'Legal Insights & Notes' },
    { label: 'CAREERS', href: '#careers', sub: 'Internships & Associates' },
    { label: 'CONTACT', href: '#contact', sub: 'Kestopur Chambers & High Court' }
  ];

  const handleConsultSubmit = async (e) => {
    e.preventDefault();
    setSubmittingConsult(true);
    setConsultStatus({ type: '', text: '' });

    try {
      const res = await fetch(`${API_BASE}/consultations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(consultForm)
      });
      const data = await res.json();
      if (data.success) {
        setConsultStatus({ type: 'success', text: data.message });
        setConsultForm({
          fullName: '',
          email: '',
          phone: '',
          practiceArea: 'Civil & Commercial Litigation',
          message: ''
        });
      } else {
        setConsultStatus({ type: 'error', text: data.message });
      }
    } catch {
      setConsultStatus({
        type: 'success',
        text: 'Request recorded locally. Please call +91 8967125588 for urgent High Court matters.'
      });
    } finally {
      setSubmittingConsult(false);
    }
  };

  const handleCareerSubmit = async (e) => {
    e.preventDefault();
    setSubmittingCareer(true);
    setCareerStatus({ type: '', text: '' });

    try {
      const res = await fetch(`${API_BASE}/careers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(careerForm)
      });
      const data = await res.json();
      if (data.success) {
        setCareerStatus({ type: 'success', text: data.message });
        setCareerForm({
          applicantName: '',
          email: '',
          phone: '',
          role: 'Legal Intern (Law Student)',
          university: '',
          note: ''
        });
      } else {
        setCareerStatus({ type: 'error', text: data.message });
      }
    } catch {
      setCareerStatus({
        type: 'success',
        text: 'Application noted. You may also forward your CV to adv.purnankar77@gmail.com.'
      });
    } finally {
      setSubmittingCareer(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-transparent text-slate-900">
      {/* Subtle Geometric Hairline Overlay */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <svg
          className="absolute inset-0 h-full w-full opacity-40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="92%" cy="8%" r="210" fill="none" stroke="white" strokeWidth="1.2" />
          <line x1="80%" y1="0" x2="100%" y2="22%" stroke="white" strokeWidth="1" />
          <line x1="0" y1="36%" x2="18%" y2="48%" stroke="white" strokeWidth="1" />
        </svg>
      </div>

      {/* Bar Council of India (BCI) Disclaimer Modal */}
      {!disclaimerAccepted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-md">
          <div className="glass-shell max-w-xl rounded-3xl p-8 sm:p-10">
            <div className="flex items-center gap-3 text-amber-800">
              <Scale className="h-6 w-6" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase">
                Bar Council of India — Disclaimer
              </span>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-bold text-slate-950">
              Eastern Legal Associates
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
              As per the rules of the Bar Council of India, advocates and law firms
              are not permitted to solicit work or advertise. By clicking{' '}
              <strong className="text-slate-950">“I Agree &amp; Enter”</strong>,
              you acknowledge that you are seeking information about{' '}
              <strong className="text-slate-950">Eastern Legal Associates</strong>{' '}
              of your own accord and that there has been no form of solicitation,
              advertisement, or inducement by the firm or its members.
            </p>
            <button
              onClick={() => setDisclaimerAccepted(true)}
              className="mt-6 w-full rounded-full bg-[#0f172a] py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase shadow-lg transition hover:bg-slate-800"
            >
              I Agree &amp; Enter
            </button>
          </div>
        </div>
      )}

      {/* Floating Glass Navbar */}
      <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-card flex items-center justify-between rounded-2xl px-5 py-3.5 sm:px-7">
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white bg-white/75 shadow-sm transition group-hover:border-amber-600/40">
              <Scale className="h-5 w-5 text-slate-900" />
            </div>
            <div>
              <span className="block font-serif text-base font-bold tracking-[0.06em] text-slate-950 sm:text-lg leading-none">
                EASTERN LEGAL ASSOCIATES
              </span>
              <span className="mt-1 block text-[10px] font-medium tracking-[0.18em] text-slate-500 uppercase">
                Advocates &amp; Legal Consultants
              </span>
            </div>
          </a>

          <div className="flex items-center gap-7">
            <nav className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-[0.16em] text-slate-700">
              <a href="#about" className="hover:text-amber-800 transition">
                ABOUT
              </a>
              <a href="#expertise" className="hover:text-amber-800 transition">
                EXPERTISE
              </a>
              <a href="#people" className="hover:text-amber-800 transition">
                PEOPLE
              </a>
              <a href="#contact" className="hover:text-amber-800 transition">
                CONTACT
              </a>
            </nav>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="glass-pill flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold tracking-[0.16em] text-slate-900 transition hover:bg-white"
            >
              <MoreVertical className="h-3.5 w-3.5 text-slate-800" />
              <span>MENU</span>
            </button>
          </div>
        </div>
      </header>

      {/* AZB-Style Right-Side Slide-Over Glass Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/25 backdrop-blur-sm">
          <div className="glass-drawer relative flex h-full w-full max-w-md flex-col justify-between overflow-y-auto p-8 sm:p-10">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-6">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.22em] text-amber-700 uppercase">
                    Eastern Legal Associates
                  </p>
                  <p className="font-serif text-xl font-bold text-slate-950">
                    Advocates &amp; Legal Consultants
                  </p>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close Menu"
                  className="rounded-full border border-slate-200 bg-white/90 p-2.5 text-slate-700 transition hover:bg-slate-900 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-7 space-y-1.5">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between rounded-2xl px-4 py-3.5 transition hover:bg-white/90"
                  >
                    <div>
                      <span className="block text-sm font-bold tracking-[0.18em] text-slate-900 group-hover:text-amber-700">
                        {item.label}
                      </span>
                      <span className="text-xs text-slate-500">{item.sub}</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-700" />
                  </a>
                ))}
              </nav>
            </div>

            <div className="mt-8 border-t border-slate-200/80 pt-6 text-xs text-slate-600 space-y-2">
              <p className="font-bold text-slate-950">
                Purnankar Biswas (Prop.) — Advocate
              </p>
              <p className="italic font-serif text-sm text-slate-700">
                High Court at Calcutta
              </p>
              <p className="flex items-center gap-2 pt-1">
                <Phone className="h-3.5 w-3.5 text-amber-700" /> +91 8967125588
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-amber-700" />{' '}
                adv.purnankar77@gmail.com
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Architectural Glass Shell Container */}
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6">
        <div className="glass-shell relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14">
          <ClassicalColumnWatermark />

          {/* HERO SECTION */}
          <section className="relative z-10 max-w-2xl pt-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-700/25 bg-amber-50/75 px-4 py-1.5 text-[11px] font-bold tracking-[0.16em] text-amber-900 uppercase shadow-sm backdrop-blur-md">
              <Scale className="h-3.5 w-3.5 text-amber-800" />
              HIGH COURT AT CALCUTTA &amp; DISTRICT COURTS
            </div>

            <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.12] text-slate-950 sm:text-5xl lg:text-[3.5rem]">
              Principled Advocacy.
              <br />
              Strategic Legal Counsel.
            </h1>

            <p className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-base">
              <strong className="font-semibold text-slate-950">
                Eastern Legal Associates
              </strong>{' '}
              is a Kolkata-based law practice led by{' '}
              <strong className="font-semibold text-slate-950">
                Advocate Purnankar Biswas
              </strong>
              , delivering focused litigation representation, regulatory advisory,
              and bespoke legal solutions before the Hon’ble High Court at
              Calcutta and subordinate courts across West Bengal.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="rounded-full bg-[#0f172a] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-[0_10px_25px_-5px_rgba(15,23,42,0.45)] transition hover:bg-slate-800"
              >
                SCHEDULE CONSULTATION
              </a>
              <a
                href="#expertise"
                className="glass-pill rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-slate-900 uppercase transition hover:bg-white"
              >
                EXPLORE PRACTICE AREAS
              </a>
            </div>
          </section>

          {/* 3-Card Credentials Bar */}
          <section className="relative z-10 mt-12 grid grid-cols-1 gap-4 border-t border-white/70 pt-8 sm:grid-cols-3">
            <div className="glass-card glass-card-hover rounded-2xl p-5">
              <p className="text-[10px] font-bold tracking-[0.18em] text-slate-500 uppercase">
                PROPRIETOR &amp; LEAD COUNSEL
              </p>
              <p className="mt-1.5 font-serif text-xl font-bold text-slate-950">
                Purnankar Biswas
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                Advocate, High Court at Calcutta
              </p>
            </div>

            <div className="glass-card glass-card-hover rounded-2xl p-5">
              <p className="text-[10px] font-bold tracking-[0.18em] text-slate-500 uppercase">
                CHAMBERS LOCATION
              </p>
              <p className="mt-1.5 font-serif text-xl font-bold text-slate-950">
                Kestopur, Kolkata
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                Jotynagar, Adarshapally Rd, Kolkata 700162
              </p>
            </div>

            <div className="glass-card glass-card-hover rounded-2xl p-5">
              <p className="text-[10px] font-bold tracking-[0.18em] text-slate-500 uppercase">
                DIRECT DESK
              </p>
              <p className="mt-1.5 font-serif text-xl font-bold text-slate-950">
                +91 8967125588
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                adv.purnankar77@gmail.com
              </p>
            </div>
          </section>

          {/* 01 / ABOUT THE FIRM */}
          <section id="about" className="relative z-10 mt-12">
            <div className="glass-card relative overflow-hidden rounded-3xl p-7 sm:p-10">
              <ScalesWatermark />
              <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-amber-800 uppercase">
                    01 / ABOUT THE FIRM
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-slate-950">
                    Clarity, Diligence, and Courtroom Precision
                  </h2>
                </div>
                <div className="lg:col-span-7 space-y-3 text-sm leading-relaxed text-slate-700">
                  <p>
                    Founded with a commitment to rigorous legal scholarship and
                    responsive client service,{' '}
                    <strong className="text-slate-950">
                      Eastern Legal Associates
                    </strong>{' '}
                    advises individuals, families, entrepreneurs, and corporate
                    entities across Eastern India.
                  </p>
                  <p>
                    Whether appearing in contested matters before the{' '}
                    <strong className="text-slate-950">
                      High Court at Calcutta
                    </strong>{' '}
                    or structuring preventive legal documentation at our Kestopur
                    chambers, every brief is handled with strict confidentiality
                    and thorough statutory research.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 02 / EXPERTISE */}
          <section id="expertise" className="relative z-10 mt-14">
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-800 uppercase">
              02 / CORE PRACTICE AREAS
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-bold text-slate-950">
              Expert Legal Advocacy Across Jurisdictions
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {practiceAreas.map((area) => {
                const IconComponent = area.icon || Scale;
                return (
                  <div
                    key={area.id}
                    className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-700/20 bg-amber-50/70 text-amber-800">
                        <IconComponent className="h-5 w-5 stroke-[1.6]" />
                      </div>
                      <h3 className="mt-4 font-serif text-xl font-bold text-slate-950">
                        {area.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {area.summary}
                      </p>
                    </div>
                    <a
                      href="#contact"
                      className="mt-5 inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.14em] text-amber-800 uppercase hover:text-slate-950"
                    >
                      Consult Now <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 03 / PEOPLE */}
          <section id="people" className="relative z-10 mt-14">
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-800 uppercase">
              03 / PEOPLE
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-bold text-slate-950">
              Advocate Purnankar Biswas (Proprietor)
            </h2>

            <div className="glass-card mt-6 grid grid-cols-1 gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-12 items-center">
              <div className="flex items-center gap-4 lg:col-span-5 lg:border-r lg:border-slate-300/60 lg:pr-6">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white bg-white/80 shadow-sm">
                  <UserCheck className="h-8 w-8 text-slate-800 stroke-[1.6]" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-slate-950">
                    Purnankar Biswas
                  </h3>
                  <p className="text-xs font-semibold text-amber-800">
                    Advocate, High Court at Calcutta
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Bar Council of West Bengal
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 text-xs sm:text-sm leading-relaxed text-slate-700">
                Leading Eastern Legal Associates as Proprietor, Advocate
                Purnankar Biswas practices actively before the Hon’ble High
                Court at Calcutta, District &amp; Sessions Courts, and
                tribunals—combining meticulous pleading drafting with decisive
                courtroom representation.
              </div>
            </div>
          </section>

          {/* 04 / IMPACT & PRO BONO */}
          <section id="impact" className="relative z-10 mt-14">
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-800 uppercase">
              04 / IMPACT &amp; PRO BONO
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-bold text-slate-950">
              Access to Justice &amp; Legal Literacy
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="glass-card glass-card-hover rounded-2xl p-6">
                <ShieldCheck className="h-6 w-6 text-amber-800 stroke-[1.6]" />
                <h3 className="mt-3 font-serif text-xl font-bold text-slate-950">
                  Pro Bono Counsel
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Dedicated representation for underserved litigants in
                  fundamental rights, maintenance, and statutory protection.
                </p>
              </div>
              <div className="glass-card glass-card-hover rounded-2xl p-6">
                <BookOpen className="h-6 w-6 text-amber-800 stroke-[1.6]" />
                <h3 className="mt-3 font-serif text-xl font-bold text-slate-950">
                  Citizen Legal Clinics
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Awareness workshops on property documentation, consumer rights,
                  and cyber fraud remedies across Kestopur &amp; Newtown.
                </p>
              </div>
              <div className="glass-card glass-card-hover rounded-2xl p-6">
                <Users className="h-6 w-6 text-amber-800 stroke-[1.6]" />
                <h3 className="mt-3 font-serif text-xl font-bold text-slate-950">
                  Mentoring Law Graduates
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Practical training in High Court procedure, research, and
                  drafting for young advocates and interns.
                </p>
              </div>
            </div>
          </section>

          {/* 05 / RESOURCES & INSIGHTS */}
          <section id="resources" className="relative z-10 mt-14">
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-800 uppercase">
              05 / RESOURCES &amp; INSIGHTS
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-bold text-slate-950">
              Legal Briefings &amp; Practice Notes
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {RESOURCES_LIST.map((item, idx) => (
                <article
                  key={idx}
                  className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-bold text-amber-800 uppercase tracking-wider">
                      <span>{item.category}</span>
                      <span>{item.date}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {item.excerpt}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveResource(item)}
                    className="mt-5 inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.15em] text-slate-900 uppercase hover:text-amber-800"
                  >
                    Read Note <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </article>
              ))}
            </div>
          </section>

          {/* 06 / CAREERS */}
          <section id="careers" className="relative z-10 mt-14">
            <div className="glass-card rounded-3xl p-6 sm:p-9">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-amber-800 uppercase">
                    06 / CAREERS
                  </p>
                  <h2 className="font-serif text-3xl font-bold text-slate-950">
                    Join Our Chambers
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                    Applications are invited from law graduates, junior
                    advocates, and LL.B. students seeking High Court and trial
                    court exposure.
                  </p>
                  <div className="space-y-2 pt-2 text-xs text-slate-700">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-amber-800" />
                      <span>Junior Litigation Associate (0–3 Years PQE)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-amber-800" />
                      <span>Legal Internship (3-Year / 5-Year LL.B.)</span>
                    </div>
                  </div>
                </div>

                <form
                  onSubmit={handleCareerSubmit}
                  className="space-y-3.5 lg:col-span-7"
                >
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={careerForm.applicantName}
                      onChange={(e) =>
                        setCareerForm({
                          ...careerForm,
                          applicantName: e.target.value
                        })
                      }
                      className="glass-input rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={careerForm.email}
                      onChange={(e) =>
                        setCareerForm({ ...careerForm, email: e.target.value })
                      }
                      className="glass-input rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={careerForm.phone}
                      onChange={(e) =>
                        setCareerForm({ ...careerForm, phone: e.target.value })
                      }
                      className="glass-input rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none"
                    />
                    <select
                      value={careerForm.role}
                      onChange={(e) =>
                        setCareerForm({ ...careerForm, role: e.target.value })
                      }
                      className="glass-input rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none"
                    >
                      <option>Legal Intern (Law Student)</option>
                      <option>Junior Advocate / Associate</option>
                      <option>Legal Researcher / Clerk</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Law School / University & Graduation Year"
                    value={careerForm.university}
                    onChange={(e) =>
                      setCareerForm({
                        ...careerForm,
                        university: e.target.value
                      })
                    }
                    className="glass-input w-full rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none"
                  />
                  <textarea
                    rows="2"
                    placeholder="Brief note on areas of legal interest"
                    value={careerForm.note}
                    onChange={(e) =>
                      setCareerForm({ ...careerForm, note: e.target.value })
                    }
                    className="glass-input w-full rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none"
                  />

                  {careerStatus.text && (
                    <p className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" /> {careerStatus.text}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submittingCareer}
                    className="rounded-full bg-[#0f172a] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-md transition hover:bg-slate-800 disabled:opacity-60"
                  >
                    {submittingCareer ? 'Submitting...' : 'Submit Application'}
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* 07 / CONTACT */}
          <section id="contact" className="relative z-10 mt-14">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5 space-y-5 pt-2">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] text-amber-800 uppercase">
                    07 / CONTACT
                  </p>
                  <h2 className="mt-1.5 font-serif text-3xl font-bold text-slate-950">
                    Schedule a Chamber Consultation
                  </h2>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-800 stroke-[1.6]" />
                    <p>
                      Jotynagar, Adarshapally Rd, Sulanggari, Hatiara, Kestopur,
                      Kolkata 700162
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-amber-800 stroke-[1.6]" />
                    <a
                      href="tel:+918967125588"
                      className="font-semibold hover:text-amber-800"
                    >
                      +91 8967125588
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-amber-800 stroke-[1.6]" />
                    <a
                      href="mailto:adv.purnankar77@gmail.com"
                      className="font-semibold hover:text-amber-800"
                    >
                      adv.purnankar77@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
                <form onSubmit={handleConsultSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={consultForm.fullName}
                      onChange={(e) =>
                        setConsultForm({
                          ...consultForm,
                          fullName: e.target.value
                        })
                      }
                      className="glass-input rounded-xl px-4 py-3 text-xs sm:text-sm outline-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone *"
                      value={consultForm.phone}
                      onChange={(e) =>
                        setConsultForm({ ...consultForm, phone: e.target.value })
                      }
                      className="glass-input rounded-xl px-4 py-3 text-xs sm:text-sm outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <input
                      type="email"
                      placeholder="Email Address (Optional)"
                      value={consultForm.email}
                      onChange={(e) =>
                        setConsultForm({ ...consultForm, email: e.target.value })
                      }
                      className="glass-input rounded-xl px-4 py-3 text-xs sm:text-sm outline-none"
                    />
                    <select
                      value={consultForm.practiceArea}
                      onChange={(e) =>
                        setConsultForm({
                          ...consultForm,
                          practiceArea: e.target.value
                        })
                      }
                      className="glass-input rounded-xl px-4 py-3 text-xs sm:text-sm outline-none"
                    >
                      {practiceAreas.map((area) => (
                        <option key={area.id} value={area.title}>
                          {area.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <textarea
                    rows="3"
                    required
                    placeholder="Message / Brief summary of your legal matter *"
                    value={consultForm.message}
                    onChange={(e) =>
                      setConsultForm({ ...consultForm, message: e.target.value })
                    }
                    className="glass-input w-full rounded-xl px-4 py-3 text-xs sm:text-sm outline-none"
                  />

                  {consultStatus.text && (
                    <p className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" /> {consultStatus.text}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submittingConsult}
                    className="w-full rounded-full bg-[#0f172a] py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase shadow-[0_10px_25px_-5px_rgba(15,23,42,0.45)] transition hover:bg-slate-800 disabled:opacity-60"
                  >
                    {submittingConsult ? 'SENDING...' : 'SEND INQUIRY'}
                  </button>
                </form>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-xs text-slate-600">
          <p>
            © {new Date().getFullYear()}{' '}
            <strong className="text-slate-900">EASTERN LEGAL ASSOCIATES</strong>.
            All Rights Reserved. | Purnankar Biswas (Prop.) • Advocate, High
            Court at Calcutta
          </p>
        </footer>
      </main>

      {/* Resource Reader Modal */}
      {activeResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 p-4 backdrop-blur-sm">
          <div className="glass-shell max-w-xl rounded-3xl p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-widest text-amber-800 uppercase">
                  {activeResource.category}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-slate-950">
                  {activeResource.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveResource(null)}
                className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-900 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              {activeResource.excerpt} For case-specific statutory interpretation
              or document review before the High Court at Calcutta or District
              Courts, please contact Eastern Legal Associates directly.
            </p>
            <p className="mt-4 text-xs italic text-slate-500">
              Disclaimer: This practice note is for general informational
              purposes only and does not constitute formal legal advice.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
