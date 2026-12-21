export interface JourneyMilestone {
  id: string;
  period: string;
  role: string;
  institution: string;
  location: string;
  description: string;
  highlights?: string[];
  link?: { label: string; url: string };
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "eli-np-postdoc",
    period: "July 2025 — Present",
    role: "Postdoctoral Research Assistant",
    institution: "Gamma Driven Experiments Department, ELI-NP / IFIN-HH",
    location: "Magurele, Romania",
    description:
      "Conducting experimental nuclear astrophysics research with charged-particle detectors. Analyzing proton-Boron fusion data with the ELISSA collaboration and optimizing the mini Time Projection Chamber (mini-TPC) with the ELI-TPC group for future photodissociation experiments.",
    highlights: [
      "Proton-Boron fusion cross-section analysis (ELISSA)",
      "mini-TPC detector optimization with GEM charge-collection stages",
      "Scientific Secretary, Organizing Committee of NPA-XII (2026)",
    ],
    link: { label: "ELI-NP", url: "https://www.eli-np.ro/" },
  },
  {
    id: "bose-institute-phd",
    period: "2018 — 2024",
    role: "PhD in Experimental Nuclear Astrophysics",
    institution: "Bose Institute (Affiliated with University of Calcutta)",
    location: "Kolkata, India",
    description:
      "Doctoral research focused on indirect Asymptotic Normalization Constant (ANC) measurements of stellar alpha-capture reactions and elastic/inelastic scattering using radioactive ion beams at HIE-ISOLDE, CERN.",
    highlights: [
      "First-time measurement of 12C 4.44 MeV inelastic scattering and 16O ground-state ANC via 7Be + 12C at 35 MeV",
      "DWBA & CDCC reaction modeling using FRESCO",
      "Published first-author articles in Physics Letters B (2022, 2025)",
    ],
    link: { label: "Bose Institute", url: "https://jcbose.ac.in/home" },
  },
  {
    id: "cern-isolde",
    period: "November — December 2018",
    role: "Visiting Researcher · ISOLDE Experiment IS554",
    institution: "HIE-ISOLDE, CERN",
    location: "Geneva, Switzerland",
    description:
      "Awarded European Nuclear Science and Applications Research 2 (ENSAR2) funding to participate in the IS554 radioactive ion beam experiment at CERN, investigating 7Be-induced reactions relevant to stellar helium burning and the cosmological lithium problem.",
    highlights: [
      "ENSAR2 international research grant recipient",
      "Presented poster at ISOLDE Workshop & Users' Meeting (Dec 2018)",
    ],
  },
  {
    id: "vecc-sinp-2018",
    period: "January 2018",
    role: "Computational Nuclear Structure & Reactions School",
    institution: "Variable Energy Cyclotron Centre (VECC) & SINP",
    location: "Kolkata, India",
    description:
      "Completed the School cum First Collaboration Meeting on Computational Nuclear Structure and Reactions, building foundational expertise in reaction theory and nuclear instrumentation.",
  },
  {
    id: "gate-2017",
    period: "2017",
    role: "GATE Qualification (Physics)",
    institution: "Indian Institute of Technology Roorkee / MHRD",
    location: "India",
    description:
      "Qualified the Graduate Aptitude Test in Engineering (GATE 2017) with a score of 443, securing All India Rank 894 out of 11,190 candidates.",
  },
];
