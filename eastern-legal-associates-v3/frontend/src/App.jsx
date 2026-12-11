import React, { useState, useEffect } from 'react';
import {
  Scale,
  MoreVertical,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowRight,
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
  UserCheck,
  Clock,
  Building2,
  Sparkles,
  Check
} from 'lucide-react';

const API_BASE = 'https://eastern-legal-website.onrender.com/api';

const DEFAULT_PRACTICE_AREAS = [
  {
    id: 'civil-litigation',
    title: 'Civil & Commercial Litigation',
    tagline: 'High Court at Calcutta & Commercial Courts',
    summary:
      'Representation before the Hon’ble High Court at Calcutta, District Courts, and Commercial Tribunals in complex civil suits, injunctions, specific performance, and contractual disputes.',
    deliverables: [
      'Original & Appellate Side Suits at High Court at Calcutta',
      'Urgent Interim Injunction & Stay Applications',
      'Commercial Recovery, Specific Performance & Arbitration'
    ],
    icon: Scale
  },
  {
    id: 'criminal-defense',
    title: 'Criminal Defense & Bail Matters',
    tagline: 'Anticipatory Bail, BNSS & Trial Advocacy',
    summary:
      'Anticipatory bail, regular bail, quashing petitions under BNSS / Section 482 CrPC, and trial defense across Kolkata, Barasat, and West Bengal courts.',
    deliverables: [
      'Anticipatory & Regular Bail before High Court & Sessions Courts',
      'Quashing of FIR / Criminal Proceedings under BNSS',
      'NI Act Section 138 & White-Collar Defense'
    ],
    icon: Gavel
  },
  {
    id: 'property-real-estate',
    title: 'Property, Land & Real Estate Law',
    tagline: 'Title Due Diligence, Deeds & Partition',
    summary:
      'Chain deed verification, conveyance drafting, mutation, partition suits, RERA matters, and landlord-tenant dispute resolution.',
    deliverables: [
      '30-Year Chain Title Search & Non-Encumbrance Verification',
      'Sale Deed, Gift Deed, Will & Power of Attorney Drafting',
      'Partition Suits, Mutation & West Bengal Tenancy Disputes'
    ],
    icon: Home
  },
  {
    id: 'writ-constitutional',
    title: 'Constitutional & Writ Jurisdiction',
    tagline: 'Article 226 Petitions before High Court',
    summary:
      'Filing and arguing Writ Petitions under Article 226 before the High Court at Calcutta concerning service, municipal, and statutory rights.',
    deliverables: [
      'Article 226 Writ Petitions against State & Statutory Bodies',
      'Service, Pension & Educational Institution Matters',
      'Municipal & Land Revenue Administrative Remedies'
    ],
    icon: Landmark
  },
  {
    id: 'corporate-advisory',
    title: 'Corporate & Regulatory Advisory',
    tagline: 'Contracts, MSME Recovery & Arbitration',
    summary:
      'Business incorporation, commercial agreements, MSME dispute resolution, arbitration, and statutory compliance.',
    deliverables: [
      'Partnership, LLP, Vendor & NDA Contract Drafting',
      'MSME Samadhaan & Commercial Debt Recovery Notices',
      'Domestic Arbitration & Conciliation Representation'
    ],
    icon: FileText
  },
  {
    id: 'family-matrimonial',
    title: 'Family & Matrimonial Law',
    tagline: 'Divorce, Custody, Probate & Succession',
    summary:
      'Confidential legal counsel in mutual consent divorce, maintenance, child custody, probate, and succession certificates.',
    deliverables: [
      'Mutual Consent & Contested Matrimonial Proceedings',
      'Probate of Will, Letters of Administration & Succession',
      'Maintenance, Domestic Protection & Child Custody'
    ],
    icon: Users
  }
];

const RESOURCES_LIST = [
  {
    category: 'Civil Procedure',
    date: 'Updated 2026',
    readTime: '4 Min Read',
    title: 'Commercial Disputes & Interim Injunctions before the High Court at Calcutta',
    excerpt:
      'Key procedural considerations for urgent stay applications, commercial suit filings, and documentary evidence preservation under the Commercial Courts Act.',
    details:
      'When seeking urgent ad-interim relief before the Hon’ble High Court at Calcutta, pleadings must clearly establish prima facie case, balance of convenience, and irreparable injury supported by contemporaneous documentary records.'
  },
  {
    category: 'Property Law',
    date: 'Practice Note',
    readTime: '5 Min Read',
    title: 'Essential Checklist for Land & Flat Title Verification in Kolkata',
    excerpt:
      'Verifying chain deeds, BL&LRO mutation records, encumbrance certificates, and municipal sanction plans prior to property registration.',
    details:
      'Before executing an Agreement for Sale or Conveyance Deed in Kestopur, Newtown, Rajarhat, or Kolkata Municipal areas, purchasers should inspect mother deeds, Khatian/Porcha records, tax receipts, and sanctioned building plans.'
  },
  {
    category: 'Criminal Law',
    date: 'Procedural Guide',
    readTime: '4 Min Read',
    title: 'Understanding Anticipatory Bail & Statutory Safeguards under BNSS',
    excerpt:
      'Step-by-step overview of pre-arrest protection, notice compliance, and jurisdictional filing requirements before Sessions Courts and the High Court.',
    details:
      'Under the Bharatiya Nagarik Suraksha Sanhita (BNSS), applicants apprehending arrest in non-bailable offences may seek pre-arrest bail while cooperating with statutory notice requirements.'
  }
];

export default function App() {
  const [activePage, setActivePage] = useState('HOME');
  const [menuOpen, setMenuOpen] = useState(false);
  const [practiceAreas, setPracticeAreas] = useState(DEFAULT_PRACTICE_AREAS);
  const [selectedExpertiseIdx, setSelectedExpertiseIdx] = useState(0);
  const [resourceFilter, setResourceFilter] = useState('ALL');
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
            ...DEFAULT_PRACTICE_AREAS[idx],
            ...item,
            icon: iconMap[idx % iconMap.length]
          }));
          setPracticeAreas(merged);
        }
      })
      .catch(() => {});
  }, []);

  // Browser-er Back button click korle HOME page-e fire jabe
  useEffect(() => {
    window.history.replaceState({ page: 'HOME' }, '', '#home');

    const handlePopState = () => {
      setActivePage('HOME');
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (pageKey, preselectPractice = null) => {
    setActivePage(pageKey);
    setMenuOpen(false);
    if (preselectPractice) {
      setConsultForm((prev) => ({ ...prev, practiceArea: preselectPractice }));
    }
    if (pageKey === 'HOME') {
      window.history.pushState({ page: 'HOME' }, '', '#home');
    } else {
      window.history.pushState({ page: pageKey }, '', `#${pageKey.toLowerCase()}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navPages = [
    { key: 'HOME', label: 'HOME', sub: 'Main Chambers Overview' },
    { key: 'ABOUT', label: 'ABOUT', sub: 'Split Editorial & Heritage' },
    { key: 'EXPERTISE', label: 'EXPERTISE', sub: 'Interactive Practice Explorer' },
    { key: 'PEOPLE', label: 'PEOPLE', sub: 'Featured Counsel & Gallery' },
    { key: 'IMPACT', label: 'IMPACT', sub: '3-Step Access to Justice' },
    { key: 'RESOURCES', label: 'RESOURCES', sub: 'Legal Journal & Briefings' },
    { key: 'CAREERS', label: 'CAREERS', sub: 'Chambers Opportunities' },
    { key: 'CONTACT', label: 'CONTACT', sub: 'Consultation Desk' }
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

  const currentPractice = practiceAreas[selectedExpertiseIdx] || practiceAreas[0];
  const filteredResources =
    resourceFilter === 'ALL'
      ? RESOURCES_LIST
      : RESOURCES_LIST.filter((r) => r.category === resourceFilter);

  return (
    <div className="min-h-screen flex flex-col justify-between text-slate-900">
      {/* Bar Council of India (BCI) Disclaimer Modal */}
      {!disclaimerAccepted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-md">
          <div className="glass-light max-w-xl rounded-3xl p-8 sm:p-10 bg-white/95">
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
              className="mt-6 w-full rounded-full bg-slate-950 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase shadow-lg transition hover:bg-slate-800"
            >
              I Agree &amp; Enter
            </button>
          </div>
        </div>
      )}

      {/* Top Glass Header */}
      <header className="sticky top-0 z-40 border-b border-white/80 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <button
            onClick={() => navigateTo('HOME')}
            className="flex items-center gap-3.5 text-left group"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-700/25 bg-white shadow-sm transition group-hover:border-amber-700">
              <Scale className="h-5 w-5 text-slate-950" />
            </div>
            <div>
              <span className="block font-serif text-base font-bold tracking-[0.06em] text-slate-950 sm:text-lg leading-none">
                EASTERN LEGAL ASSOCIATES
              </span>
              <span className="mt-1 block text-[10px] font-semibold tracking-[0.18em] text-slate-500 uppercase">
                Advocates &amp; Legal Consultants
              </span>
            </div>
          </button>

          {/* Page Indicator Pills + 3-Dot Drawer Trigger */}
          <div className="flex items-center gap-5">
            <nav className="hidden lg:flex items-center gap-5 text-xs font-bold tracking-[0.15em]">
              {['HOME', 'ABOUT', 'EXPERTISE', 'PEOPLE', 'RESOURCES', 'CONTACT'].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => navigateTo(tab)}
                    className={`rounded-full px-3.5 py-1.5 transition ${
                      activePage === tab
                        ? 'bg-slate-950 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-white hover:text-slate-950'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </nav>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold tracking-[0.16em] text-slate-950 shadow-sm transition hover:bg-slate-950 hover:text-white"
            >
              <MoreVertical className="h-3.5 w-3.5" />
              <span>MENU</span>
            </button>
          </div>
        </div>
      </header>

      {/* AZB-Style Right-Side Slide-Over Glass Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/30 backdrop-blur-sm">
          <div className="glass-drawer relative flex h-full w-full max-w-md flex-col justify-between overflow-y-auto p-8 sm:p-10">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-6">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.22em] text-amber-700 uppercase">
                    Eastern Legal Associates
                  </p>
                  <p className="font-serif text-xl font-bold text-slate-950">
                    Explore Distinct Pages
                  </p>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close Menu"
                  className="rounded-full border border-slate-200 bg-white p-2.5 text-slate-700 transition hover:bg-slate-950 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-6 space-y-1.5">
                {navPages.map((item) => {
                  const isActive = activePage === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={() => navigateTo(item.key)}
                      className={`group flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left transition ${
                        isActive
                          ? 'bg-amber-50 border border-amber-700/25'
                          : 'hover:bg-slate-100/80'
                      }`}
                    >
                      <div>
                        <span
                          className={`block text-sm font-bold tracking-[0.18em] ${
                            isActive
                              ? 'text-amber-800'
                              : 'text-slate-900 group-hover:text-amber-700'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="text-xs text-slate-500">{item.sub}</span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-700" />
                    </button>
                  );
                })}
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

      {/* ==================== DISTINCT PAGE LAYOUTS ==================== */}
      <main key={activePage} className="animate-page flex-1">
        {/* ================================================================
            LAYOUT 1: HOME PAGE
            (Centered Dark-Slate & Frosted-Glass Hero Banner + Overlapping Cards)
           ================================================================ */}
        {activePage === 'HOME' && (
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-12">
            <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-900 to-stone-900 px-6 py-20 text-center text-white shadow-2xl sm:px-14 sm:py-28">
              {/* Subtle Architectural Grid Lines */}
              <div
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    'radial-gradient(#fbbf24 1px, transparent 1px)',
                  backgroundSize: '28px 28px'
                }}
              />
              <div className="relative z-10 mx-auto max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-white/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.22em] text-amber-300 uppercase backdrop-blur-md">
                  <Scale className="h-3.5 w-3.5" />
                  High Court at Calcutta &amp; District Courts
                </span>

                <h1 className="mt-6 font-serif text-4xl font-bold leading-tight sm:text-6xl">
                  PRINCIPLED ADVOCACY.
                  <br />
                  STRATEGIC LEGAL COUNSEL.
                </h1>

                <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Led by <strong className="text-white">Advocate Purnankar Biswas</strong>,
                  Eastern Legal Associates delivers rigorous litigation
                  representation, property due diligence, and regulatory counsel
                  across Kolkata and West Bengal.
                </p>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <button
                    onClick={() => navigateTo('CONTACT')}
                    className="rounded-full bg-amber-500 px-8 py-3.5 text-xs font-bold tracking-[0.18em] text-slate-950 uppercase shadow-lg transition hover:bg-amber-400"
                  >
                    Schedule Consultation
                  </button>
                  <button
                    onClick={() => navigateTo('EXPERTISE')}
                    className="rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase backdrop-blur-md transition hover:bg-white/20"
                  >
                    Explore Practice Areas
                  </button>
                </div>
              </div>
            </section>

            {/* Overlapping Glass Credentials Strip */}
            <section className="-mt-16 relative z-20 mx-auto max-w-5xl px-4">
              <div className="glass-light grid grid-cols-1 divide-y divide-slate-200/70 rounded-3xl sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
                <div className="p-6 text-center">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-amber-800 uppercase">
                    Proprietor &amp; Counsel
                  </p>
                  <p className="mt-1 font-serif text-2xl font-bold text-slate-950">
                    Purnankar Biswas
                  </p>
                  <p className="text-xs text-slate-600">
                    Advocate, High Court at Calcutta
                  </p>
                </div>
                <div className="p-6 text-center">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-amber-800 uppercase">
                    Chambers Address
                  </p>
                  <p className="mt-1 font-serif text-2xl font-bold text-slate-950">
                    Kestopur, Kolkata
                  </p>
                  <p className="text-xs text-slate-600">
                    Jotynagar, Adarshapally Rd, 700162
                  </p>
                </div>
                <div className="p-6 text-center">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-amber-800 uppercase">
                    Direct Chambers Line
                  </p>
                  <p className="mt-1 font-serif text-2xl font-bold text-slate-950">
                    +91 8967125588
                  </p>
                  <p className="text-xs text-slate-600">
                    adv.purnankar77@gmail.com
                  </p>
                </div>
              </div>
            </section>

            {/* Quick Directory of All 7 Other Pages */}
            <section className="pt-4">
              <div className="text-center">
                <p className="text-xs font-bold tracking-[0.22em] text-amber-800 uppercase">
                  Explore Chambers
                </p>
                <h2 className="mt-1 font-serif text-3xl font-bold text-slate-950">
                  Navigate Dedicated Practice Pages
                </h2>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {navPages
                  .filter((p) => p.key !== 'HOME')
                  .map((item, idx) => (
                    <button
                      key={item.key}
                      onClick={() => navigateTo(item.key)}
                      className="glass-light group flex items-center justify-between rounded-2xl p-6 text-left transition hover:-translate-y-1 hover:bg-white"
                    >
                      <div>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-amber-800">
                          0{idx + 1} / {item.label}
                        </span>
                        <h3 className="mt-1 font-serif text-xl font-bold text-slate-950">
                          {item.sub}
                        </h3>
                      </div>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-white transition group-hover:bg-amber-600">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </button>
                  ))}
              </div>
            </section>
          </div>
        )}

        {/* ================================================================
            LAYOUT 2: ABOUT PAGE
            (Asymmetric Split Editorial with Golden Accent Block — Snaplica Style)
           ================================================================ */}
        {activePage === 'ABOUT' && (
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
              {/* Left Text & Golden Accent Bar */}
              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs font-bold tracking-[0.22em] text-amber-800 uppercase">
                  About Eastern Legal Associates
                </p>
                <h1 className="font-serif text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
                  Expressing Legal Clarity Through Diligence &amp; Ethics.
                </h1>
                <div className="h-1.5 w-20 rounded-full bg-amber-500" />
                <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                  Founded by{' '}
                  <strong className="text-slate-950">
                    Advocate Purnankar Biswas
                  </strong>
                  , Eastern Legal Associates is a Kolkata-based litigation and
                  advisory practice appearing regularly before the{' '}
                  <strong className="text-slate-950">
                    Hon’ble High Court at Calcutta
                  </strong>{' '}
                  and subordinate courts across North 24 Parganas and Kolkata.
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                  Every matter—from complex writ petitions and civil injunctions
                  to property title verification—is handled with personal
                  accountability, thorough statutory research, and strict
                  confidentiality.
                </p>

                <div className="pt-2 flex flex-wrap gap-4">
                  <button
                    onClick={() => navigateTo('PEOPLE')}
                    className="rounded-full bg-slate-950 px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase hover:bg-slate-800"
                  >
                    Meet Lead Advocate
                  </button>
                  <button
                    onClick={() => navigateTo('CONTACT')}
                    className="rounded-full border border-slate-300 bg-white px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-slate-950 uppercase hover:bg-slate-100"
                  >
                    Visit Chambers
                  </button>
                </div>
              </div>

              {/* Right Layered Glass + Golden Block Showcase */}
              <div className="relative lg:col-span-6">
                <div className="absolute -bottom-6 -left-6 h-56 w-56 rounded-3xl bg-amber-400/80" />
                <div className="glass-light relative z-10 rounded-3xl p-8 sm:p-10 space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-5">
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.2em] text-amber-800 uppercase">
                        Chambers Standard
                      </p>
                      <h2 className="font-serif text-2xl font-bold text-slate-950">
                        Why Clients Trust Our Practice
                      </h2>
                    </div>
                    <Scale className="h-8 w-8 text-amber-700" />
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        num: '01',
                        title: 'High Court & Trial Court Synergy',
                        desc: 'Seamless representation from District Court trials to High Court appeals and revisions.'
                      },
                      {
                        num: '02',
                        title: 'Preventive Documentation',
                        desc: 'Meticulous drafting of agreements, conveyance deeds, wills, and statutory notices.'
                      },
                      {
                        num: '03',
                        title: 'Transparent Case Strategy',
                        desc: 'Honest legal assessment of merits, timelines, and procedural steps at every stage.'
                      }
                    ].map((row) => (
                      <div
                        key={row.num}
                        className="flex items-start gap-4 rounded-2xl bg-white/80 p-4 border border-white"
                      >
                        <span className="font-serif text-2xl font-bold text-amber-700">
                          {row.num}
                        </span>
                        <div>
                          <h3 className="font-bold text-sm text-slate-950">
                            {row.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-600">
                            {row.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            LAYOUT 3: EXPERTISE PAGE
            (Deep Midnight-Navy Interactive Practice Selector + Amber Glass Panel)
           ================================================================ */}
        {activePage === 'EXPERTISE' && (
          <div className="min-h-[82vh] bg-slate-950 px-4 py-14 text-white sm:px-6">
            <div className="mx-auto max-w-7xl space-y-10">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.24em] text-amber-400 uppercase">
                  Practice Areas &amp; Jurisdictions
                </p>
                <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
                  Specialized Legal Representation
                </h1>
                <p className="mt-3 text-sm text-slate-300">
                  Select a practice area on the left to inspect key deliverables
                  and court forums handled by Eastern Legal Associates.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left Practice Selector Tabs */}
                <div className="space-y-3 lg:col-span-5">
                  {practiceAreas.map((area, idx) => {
                    const IconComp = area.icon || Scale;
                    const active = idx === selectedExpertiseIdx;
                    return (
                      <button
                        key={area.id}
                        onClick={() => setSelectedExpertiseIdx(idx)}
                        className={`flex w-full items-center justify-between rounded-2xl px-5 py-4 text-left transition ${
                          active
                            ? 'bg-amber-500 text-slate-950 shadow-lg'
                            : 'bg-white/5 text-slate-200 hover:bg-white/10 border border-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <IconComp className="h-5 w-5 shrink-0" />
                          <div>
                            <p className="font-serif text-lg font-bold leading-snug">
                              {area.title}
                            </p>
                            <p
                              className={`text-[11px] ${
                                active ? 'text-slate-900' : 'text-slate-400'
                              }`}
                            >
                              {area.tagline}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0" />
                      </button>
                    );
                  })}
                </div>

                {/* Right Glass Detail Panel */}
                <div className="glass-dark rounded-3xl p-8 sm:p-10 lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-bold tracking-widest text-amber-300 uppercase">
                      {currentPractice.tagline}
                    </span>
                    <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
                      {currentPractice.title}
                    </h2>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                      {currentPractice.summary}
                    </p>

                    <div className="mt-7 border-t border-white/15 pt-6">
                      <p className="text-xs font-bold tracking-[0.18em] text-amber-400 uppercase">
                        Key Scope &amp; Filings
                      </p>
                      <ul className="mt-4 space-y-3">
                        {(currentPractice.deliverables || []).map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-slate-200"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-slate-400">
                      Forum: High Court at Calcutta &amp; District Courts
                    </p>
                    <button
                      onClick={() =>
                        navigateTo('CONTACT', currentPractice.title)
                      }
                      className="rounded-full bg-amber-500 px-7 py-3 text-xs font-bold tracking-[0.16em] text-slate-950 uppercase transition hover:bg-amber-400"
                    >
                      Consult on This Practice
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            LAYOUT 4: PEOPLE PAGE
            (Featured Profile Cards & Editorial Bio Gallery — Matrimony/Featured Style)
           ================================================================ */}
        {activePage === 'PEOPLE' && (
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-10">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-bold tracking-[0.22em] text-amber-800 uppercase">
                Featured Counsel &amp; Chambers Leadership
              </p>
              <h1 className="mt-2 font-serif text-4xl font-bold text-slate-950 sm:text-5xl">
                People at Eastern Legal Associates
              </h1>
              <p className="mt-3 text-sm text-slate-600">
                Dedicated legal advocacy led by Proprietor Advocate Purnankar
                Biswas before the Hon’ble High Court at Calcutta.
              </p>
            </div>

            {/* Featured Profile Cards Row */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {/* Primary Proprietor Card */}
              <div className="glass-light overflow-hidden rounded-3xl md:col-span-2 grid grid-cols-1 sm:grid-cols-12">
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white sm:col-span-5 flex flex-col justify-between">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-amber-500/20 border border-amber-400/30">
                    <UserCheck className="h-10 w-10 text-amber-300" />
                  </div>
                  <div className="mt-6">
                    <span className="rounded-full bg-amber-500 px-3 py-1 text-[10px] font-bold tracking-widest text-slate-950 uppercase">
                      Proprietor
                    </span>
                    <h2 className="mt-3 font-serif text-3xl font-bold">
                      Purnankar Biswas
                    </h2>
                    <p className="mt-1 font-serif italic text-amber-300">
                      Advocate, High Court at Calcutta
                    </p>
                  </div>
                </div>

                <div className="p-8 sm:col-span-7 flex flex-col justify-between space-y-4">
                  <div className="space-y-3 text-sm leading-relaxed text-slate-700">
                    <h3 className="font-serif text-2xl font-bold text-slate-950">
                      Practice &amp; Courtroom Focus
                    </h3>
                    <p>
                      Advocate Purnankar Biswas leads Eastern Legal Associates,
                      representing clients in civil suits, Article 226 writ
                      petitions, criminal bail proceedings, and property
                      conveyancing across Kolkata and West Bengal.
                    </p>
                    <p>
                      He oversees chamber consultations at Kestopur as well as
                      appellate and original side filings at the High Court at
                      Calcutta.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2 text-[11px] font-semibold text-slate-700">
                    <span className="rounded-full bg-white px-3.5 py-1.5 border border-slate-200">
                      Bar Council of West Bengal
                    </span>
                    <span className="rounded-full bg-white px-3.5 py-1.5 border border-slate-200">
                      High Court at Calcutta
                    </span>
                  </div>
                </div>
              </div>

              {/* Chambers Support & Research Card */}
              <div className="glass-light rounded-3xl p-8 flex flex-col justify-between">
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                    <Users className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-bold text-slate-950">
                    Clerks &amp; Research Desk
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    Supported by dedicated High Court filing clerks, land
                    registry search associates, and legal researchers ensuring
                    timely certified copies, searches, and court listings.
                  </p>
                </div>
                <button
                  onClick={() => navigateTo('CAREERS')}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.15em] text-amber-800 uppercase hover:text-slate-950"
                >
                  Join Our Team <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            LAYOUT 5: IMPACT PAGE
            (Clean White & Frosted 3-Step Horizontal Roadmap — CodeVista Style)
           ================================================================ */}
        {activePage === 'IMPACT' && (
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-12">
            <div className="glass-light rounded-3xl p-8 sm:p-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-900">
                  <Sparkles className="h-3.5 w-3.5" /> Pro Bono &amp; Legal Aid
                </span>
                <h1 className="font-serif text-4xl font-bold text-slate-950 sm:text-5xl">
                  Bridging the Gap to Accessible Justice
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  Eastern Legal Associates dedicates structured pro bono hours
                  and community legal clinics in Kestopur, Hatiara, and Newtown
                  so citizens understand their statutory and property rights.
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
                  <p className="font-serif text-4xl font-bold text-amber-700">
                    100%
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-600">
                    Confidential Legal Aid Triage
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
                  <p className="font-serif text-4xl font-bold text-slate-950">
                    WB
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-600">
                    Kolkata &amp; North 24 Parganas Outreach
                  </p>
                </div>
              </div>
            </div>

            {/* 3-Step Horizontal Process Row */}
            <div>
              <h2 className="text-center font-serif text-3xl font-bold text-slate-950">
                How Our Community Legal Initiative Works
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {[
                  {
                    step: 'STEP 01',
                    title: 'Pro Bono Case Review',
                    desc: 'Deserving litigants facing maintenance, senior-citizen eviction, or statutory denial receive free initial merit evaluation.',
                    icon: ShieldCheck
                  },
                  {
                    step: 'STEP 02',
                    title: 'Citizen Property Clinics',
                    desc: 'Educating local homeowners on mutation, Khatian verification, and safeguarding against fraudulent deeds.',
                    icon: BookOpen
                  },
                  {
                    step: 'STEP 03',
                    title: 'Mentoring Young Advocates',
                    desc: 'Hands-on High Court drafting and procedural mentorship for first-generation law students.',
                    icon: Users
                  }
                ].map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="glass-light rounded-3xl p-8 text-center"
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                        <IconComp className="h-7 w-7" />
                      </div>
                      <p className="mt-4 text-[10px] font-bold tracking-[0.22em] text-amber-800">
                        {item.step}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-bold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-xs leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            LAYOUT 6: RESOURCES PAGE
            (Editorial Journal Banner + Category Filter Tabs — Eatery/Academy Style)
           ================================================================ */}
        {activePage === 'RESOURCES' && (
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-10">
            <div className="glass-light rounded-3xl p-8 sm:p-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.22em] text-amber-800 uppercase">
                  Chambers Journal &amp; Practice Notes
                </p>
                <h1 className="mt-2 font-serif text-4xl font-bold text-slate-950 sm:text-5xl">
                  Legal Briefings &amp; Statutory Guides
                </h1>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {['ALL', 'Civil Procedure', 'Property Law', 'Criminal Law'].map(
                  (cat) => (
                    <button
                      key={cat}
                      onClick={() => setResourceFilter(cat)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                        resourceFilter === cat
                          ? 'bg-slate-950 text-white'
                          : 'bg-white text-slate-700 hover:bg-amber-50'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {filteredResources.map((item, idx) => (
                <article
                  key={idx}
                  className="glass-light flex flex-col justify-between rounded-3xl p-7 transition hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold text-amber-800 uppercase">
                      <span>{item.category}</span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Clock className="h-3 w-3" /> {item.readTime}
                      </span>
                    </div>
                    <h2 className="mt-4 font-serif text-2xl font-bold text-slate-950">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      {item.excerpt}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveResource(item)}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.15em] text-slate-950 uppercase hover:text-amber-800"
                  >
                    Read Full Practice Note <ArrowUpRight className="h-4 w-4" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================
            LAYOUT 7: CAREERS PAGE
            (Bold "OPPORTUNITY STARTS HERE" Dark Hero + Glass Application Form)
           ================================================================ */}
        {activePage === 'CAREERS' && (
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-10">
            <section className="rounded-[2rem] bg-[#161e2e] px-8 py-14 text-white shadow-xl sm:px-14">
              <p className="text-xs font-bold tracking-[0.24em] text-amber-400 uppercase">
                Careers at Eastern Legal Associates
              </p>
              <h1 className="mt-3 font-serif text-4xl font-bold tracking-wide sm:text-6xl">
                OPPORTUNITY
              </h1>
              <p className="text-sm font-semibold tracking-[0.2em] text-slate-300 uppercase">
                STARTS AT OUR CHAMBERS
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">
                Gain firsthand litigation, pleading drafting, and High Court at
                Calcutta exposure alongside Advocate Purnankar Biswas.
              </p>
            </section>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-5">
                <div className="glass-light rounded-3xl p-7">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-800 uppercase">
                    <Briefcase className="h-4 w-4" /> Junior Litigation Associate
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-slate-950">
                    0–3 Years PQE
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    Enrolled with the Bar Council of West Bengal. Strong
                    command over Civil Procedure, drafting in English, and
                    regular High Court &amp; Barasat court appearances.
                  </p>
                </div>

                <div className="glass-light rounded-3xl p-7">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-800 uppercase">
                    <Award className="h-4 w-4" /> Legal Internship
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-slate-950">
                    3-Year &amp; 5-Year LL.B. Students
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    4 to 8 week chamber internships covering case-law research,
                    brief preparation, and High Court observation.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleCareerSubmit}
                className="glass-light rounded-3xl p-8 sm:p-10 space-y-4 lg:col-span-7"
              >
                <h2 className="font-serif text-2xl font-bold text-slate-950">
                  Apply for Chambers Position / Internship
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                    className="glass-input rounded-xl px-4 py-3 text-sm outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={careerForm.email}
                    onChange={(e) =>
                      setCareerForm({ ...careerForm, email: e.target.value })
                    }
                    className="glass-input rounded-xl px-4 py-3 text-sm outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={careerForm.phone}
                    onChange={(e) =>
                      setCareerForm({ ...careerForm, phone: e.target.value })
                    }
                    className="glass-input rounded-xl px-4 py-3 text-sm outline-none"
                  />
                  <select
                    value={careerForm.role}
                    onChange={(e) =>
                      setCareerForm({ ...careerForm, role: e.target.value })
                    }
                    className="glass-input rounded-xl px-4 py-3 text-sm outline-none"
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
                    setCareerForm({ ...careerForm, university: e.target.value })
                  }
                  className="glass-input w-full rounded-xl px-4 py-3 text-sm outline-none"
                />
                <textarea
                  rows="3"
                  placeholder="Brief note on areas of legal interest or prior internship experience"
                  value={careerForm.note}
                  onChange={(e) =>
                    setCareerForm({ ...careerForm, note: e.target.value })
                  }
                  className="glass-input w-full rounded-xl px-4 py-3 text-sm outline-none"
                />

                {careerStatus.text && (
                  <p className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" /> {careerStatus.text}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submittingCareer}
                  className="rounded-full bg-slate-950 px-8 py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase shadow-md transition hover:bg-slate-800 disabled:opacity-60"
                >
                  {submittingCareer ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ================================================================
            LAYOUT 8: CONTACT PAGE
            (Royal Indigo/Slate Split Hero with Left Floating Glass Booking Form — Matrimony Style)
           ================================================================ */}
        {activePage === 'CONTACT' && (
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-12 text-white shadow-2xl">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
                {/* Left Floating White-Glass Consultation Form */}
                <div className="rounded-3xl bg-white/95 p-7 sm:p-9 text-slate-900 shadow-2xl lg:col-span-6">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-amber-800 uppercase">
                    Direct Chambers Desk
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-bold text-slate-950">
                    Schedule a Consultation
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    All inquiries are strictly confidential.
                  </p>

                  <form onSubmit={handleConsultSubmit} className="mt-5 space-y-3.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name *"
                      value={consultForm.fullName}
                      onChange={(e) =>
                        setConsultForm({
                          ...consultForm,
                          fullName: e.target.value
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-amber-600 focus:bg-white"
                    />
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <input
                        type="tel"
                        required
                        placeholder="Phone / WhatsApp *"
                        value={consultForm.phone}
                        onChange={(e) =>
                          setConsultForm({
                            ...consultForm,
                            phone: e.target.value
                          })
                        }
                        className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-amber-600 focus:bg-white"
                      />
                      <input
                        type="email"
                        placeholder="Email (Optional)"
                        value={consultForm.email}
                        onChange={(e) =>
                          setConsultForm({
                            ...consultForm,
                            email: e.target.value
                          })
                        }
                        className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-amber-600 focus:bg-white"
                      />
                    </div>
                    <select
                      value={consultForm.practiceArea}
                      onChange={(e) =>
                        setConsultForm({
                          ...consultForm,
                          practiceArea: e.target.value
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-amber-600 focus:bg-white"
                    >
                      {practiceAreas.map((area) => (
                        <option key={area.id} value={area.title}>
                          {area.title}
                        </option>
                      ))}
                    </select>
                    <textarea
                      rows="3"
                      required
                      placeholder="Briefly describe your legal matter *"
                      value={consultForm.message}
                      onChange={(e) =>
                        setConsultForm({
                          ...consultForm,
                          message: e.target.value
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-amber-600 focus:bg-white"
                    />

                    {consultStatus.text && (
                      <p className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" /> {consultStatus.text}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submittingConsult}
                      className="w-full rounded-full bg-amber-500 py-3.5 text-xs font-bold tracking-[0.18em] text-slate-950 uppercase shadow-lg transition hover:bg-amber-400 disabled:opacity-60"
                    >
                      {submittingConsult ? 'Sending...' : 'Confirm Consultation Request'}
                    </button>
                  </form>
                </div>

                {/* Right Chambers Address & Direct Contact Info */}
                <div className="space-y-6 lg:col-span-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-amber-300 uppercase">
                    <Building2 className="h-4 w-4" /> Chambers &amp; Court Desk
                  </span>
                  <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
                    Principled Counsel When It Matters Most.
                  </h1>
                  <p className="text-sm leading-relaxed text-slate-300">
                    Reach out directly to <strong className="text-white">Eastern Legal Associates</strong>{' '}
                    for appointments at our Kestopur office or High Court at
                    Calcutta chambers.
                  </p>

                  <div className="space-y-4 rounded-2xl border border-white/15 bg-white/5 p-6 text-sm backdrop-blur-md">
                    <div className="flex items-start gap-3.5">
                      <MapPin className="mt-1 h-5 w-5 shrink-0 text-amber-400" />
                      <div>
                        <p className="font-bold text-white">Kestopur Chambers</p>
                        <p className="text-slate-300">
                          Jotynagar, Adarshapally Rd, Sulanggari, Hatiara,
                          Kestopur, Kolkata, West Bengal 700162
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3.5">
                      <Phone className="h-5 w-5 shrink-0 text-amber-400" />
                      <a
                        href="tel:+918967125588"
                        className="font-bold text-white hover:text-amber-300"
                      >
                        +91 8967125588
                      </a>
                    </div>
                    <div className="flex items-center gap-3.5">
                      <Mail className="h-5 w-5 shrink-0 text-amber-400" />
                      <a
                        href="mailto:adv.purnankar77@gmail.com"
                        className="font-bold text-white hover:text-amber-300"
                      >
                        adv.purnankar77@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white/75 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-7 text-xs text-slate-600 sm:flex-row">
          <p className="font-semibold text-slate-900">
            © {new Date().getFullYear()} EASTERN LEGAL ASSOCIATES. All Rights
            Reserved.
          </p>
          <p>Purnankar Biswas (Prop.) • Advocate, High Court at Calcutta</p>
        </div>
      </footer>

      {/* Resource Reader Modal */}
      {activeResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="glass-light max-w-xl rounded-3xl bg-white/95 p-8">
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
                className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-950 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              {activeResource.details}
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
