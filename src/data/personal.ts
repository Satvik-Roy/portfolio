export interface SocialLink {
  readonly id: "github" | "linkedin" | "x";
  readonly label: string;
  readonly shortLabel: string;
  readonly handle: string;
  readonly url: string;
}

export interface EducationRecord {
  readonly institution: string;
  readonly shortInstitution: string;
  readonly campus: string;
  readonly degree: string;
  readonly period: string;
  /** Fill in verified 3-semester average CGPA once official transcript average is confirmed. */
  readonly cgpa: number | null;
  readonly cgpaNote: string;
}

export interface HonorRecord {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly category: string;
  readonly detail: string;
}

export interface PersonalProfile {
  readonly name: string;
  readonly displayName: string;
  readonly title: string;
  readonly location: string;
  readonly activeTag: string;
  readonly status: string;
  readonly email: string;
  readonly heroHeadline: string;
  readonly heroBio: string;
  readonly dossierBio: string;
  readonly specializationStrip: string;
  readonly links: readonly SocialLink[];
  readonly education: EducationRecord;
  readonly honors: readonly HonorRecord[];
}

export const personal: PersonalProfile = {
  name: "Satvik Roy",
  displayName: "SATVIK ROY",
  title: "Distributed Systems & AI Infrastructure",
  location: "CHENNAI [13.0827° N]",
  activeTag: "ACTIVE // BASE: CHENNAI [13.0827° N]",
  status: "ACTIVE // OPEN TO 2027-28 INFRA & BACKEND ROLES",
  email: "roysatvik2507@gmail.com",
  heroHeadline: "ARCHITECTING DISTRIBUTED SYSTEMS FROM SPEC TO BENCHMARK.",
  heroBio:
    "Engineering deterministic execution engines, PostgreSQL MVCC task schedulers, and low-latency C++17 / Go infrastructure verified under chaos testing. B.Tech CSE (AI & ML) candidate at SRMIST Chennai building fault-tolerant backend systems from specification to measured telemetry.",
  dossierBio:
    "Focused on systems engineering at the boundary of concurrency, storage durability, and AI execution orchestration. Every flagship system is instrumented with repeatable throughput, tail-latency, memory footprint, and fault-recovery verification rather than synthetic claims.",
  specializationStrip: "C++17 · GO · POSTGRES MVCC · DOCKER",
  links: [
    {
      id: "github",
      label: "GitHub",
      shortLabel: "GH",
      handle: "@Satvik-Roy",
      url: "https://github.com/Satvik-Roy",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      shortLabel: "IN",
      handle: "/in/satvik-roy",
      url: "https://www.linkedin.com/in/satvik-roy/",
    },
    {
      id: "x",
      label: "X",
      shortLabel: "X",
      handle: "@satvik_roy",
      url: "https://x.com/satvik_roy",
    },
  ],
  education: {
    institution: "SRM Institute of Science & Technology (KTR)",
    shortInstitution: "SRMIST (KTR)",
    campus: "Chennai, Tamil Nadu",
    degree: "B.Tech CSE (AI & ML)",
    period: "2024–2028",
    // Fill in verified 3-semester average CGPA here once confirmed.
    cgpa: null,
    cgpaNote: "PENDING 3-SEMESTER OFFICIAL AVERAGE",
  },
  honors: [
    {
      id: "lens-lumina-ai",
      title: "1st Prize — Lens Lumina AI",
      issuer: "SRMIST",
      category: "TECHNICAL COMPETITION",
      detail:
        "Awarded 1st Prize at Lens Lumina AI hosted at SRM Institute of Science & Technology.",
    },
  ],
};
