export interface Achievement {
  id: string;
  year: string;
  title: string;
  detail: string;
  link?: string;
}

export interface Conference {
  id: string;
  name: string;
  year: string;
  institution: string;
  location: string;
  dates: string;
  presentations: {
    type: "Oral" | "Poster" | "Attendance";
    title: string;
  }[];
  link?: string;
}

export const achievements: Achievement[] = [
  {
    id: "npa-xii-secretary",
    year: "2026",
    title: "Scientific Secretary · Organizing Committee",
    detail:
      "Nuclear Physics in Astrophysics – XII (NPA-XII) conference in Cluj-Napoca, Romania.",
    link: "https://www.eli-np.ro/events/NPA-XII/index.php",
  },
  {
    id: "amu-oral-prize",
    year: "2022",
    title: "Third Prize · Best Oral Presentation",
    detail:
      "Conference on Low Energy Nuclear Reaction Dynamics, Aligarh Muslim University.",
  },
  {
    id: "dae-poster-prize",
    year: "2021",
    title: "Best Poster Prize (One of Four)",
    detail: "65th DAE Nuclear Physics Symposium, Bhabha Atomic Research Centre, Mumbai.",
  },
  {
    id: "ensar2-funding",
    year: "2018",
    title: "ENSAR2 Research Funding",
    detail:
      "European Nuclear Science and Applications Research 2 (ENSAR2) funding for participation in the ISOLDE experiment IS554 at CERN, Geneva, Switzerland.",
  },
  {
    id: "gate-2017",
    year: "2017",
    title: "GATE 2017 Qualification (AIR 894)",
    detail:
      "Qualified Graduate Aptitude Test in Engineering (GATE) 2017 with GATE Score 443 and All India Rank 894 out of 11,190 candidates (IIT Roorkee / MHRD, Government of India).",
  },
];

export const conferences: Conference[] = [
  {
    id: "npa-xii",
    name: "12th International Conference on Nuclear Physics in Astrophysics (NPA-XII)",
    year: "2026",
    institution: "Babeș-Bolyai University",
    location: "Cluj-Napoca, Romania",
    dates: "September 7 – 11, 2026",
    presentations: [
      { type: "Oral", title: "p+¹¹B fusion measurement with ELISSA" },
    ],
    link: "https://www.eli-np.ro/events/NPA-XII/index.php",
  },
  {
    id: "asfin2-2025",
    name: "AsFiN2 National Meeting 2025",
    year: "2025",
    institution: "Università degli Studi di Napoli Federico II",
    location: "Naples, Italy",
    dates: "December 12, 2025",
    presentations: [
      { type: "Oral", title: "p+¹¹B fusion measurement with ELISSA" },
    ],
  },
  {
    id: "dae-67",
    name: "67th DAE-BRNS Nuclear Physics Symposium (SNP)",
    year: "2023",
    institution: "Indian Institute of Technology, Indore",
    location: "Indore, Madhya Pradesh, India",
    dates: "December 9 – 13, 2023",
    presentations: [
      {
        type: "Poster",
        title: "Study of α-cluster transfer reactions with ⁷Be (PhD Thesis)",
      },
    ],
  },
  {
    id: "dae-66",
    name: "66th DAE Symposium on Nuclear Physics (SNP)",
    year: "2022",
    institution: "Cotton University",
    location: "Guwahati, Assam, India",
    dates: "December 1 – 5, 2022",
    presentations: [
      { type: "Poster", title: "The ⁷Be + ¹²C reaction to study the ¹⁵O nucleus" },
    ],
  },
  {
    id: "flipphysics-2022",
    name: "@FlipPhysics Workshop",
    year: "2022",
    institution: "Instituto de Física Corpuscular (IFIC)",
    location: "Valencia, Spain",
    dates: "March 21 – 25, 2022",
    presentations: [
      {
        type: "Oral",
        title: "Study of α-transfer reactions with ⁷Be in the context of nuclear astrophysics",
      },
    ],
  },
  {
    id: "amu-2022",
    name: "Conference on Low Energy Nuclear Reaction Dynamics",
    year: "2022",
    institution: "Aligarh Muslim University",
    location: "Aligarh, India",
    dates: "March 7 – 9, 2022",
    presentations: [
      {
        type: "Oral",
        title: "Elastic scattering and transfer reaction with ⁷Be on ¹²C",
      },
    ],
  },
  {
    id: "dae-65",
    name: "65th DAE-BRNS Nuclear Physics Symposium",
    year: "2021",
    institution: "Bhabha Atomic Research Centre (BARC)",
    location: "Mumbai, India",
    dates: "December 1 – 5, 2021",
    presentations: [
      {
        type: "Oral",
        title: "Study of α-cluster transfer reactions with ⁷Be in the context of He-burning processes",
      },
      {
        type: "Poster",
        title: "Elastic and inelastic scattering of ⁷Be on ¹²C at 5 MeV/A",
      },
      {
        type: "Poster",
        title: "Comparison of different calibration methods for Si-strip detectors",
      },
    ],
  },
  {
    id: "isolde-2018",
    name: "ISOLDE Workshop and Users' Meeting",
    year: "2018",
    institution: "CERN",
    location: "Geneva, Switzerland",
    dates: "December 5 – 7, 2018",
    presentations: [
      {
        type: "Poster",
        title: "Coulomb dissociation of ¹⁴O in the context of hot CNO cycle",
      },
    ],
  },
  {
    id: "vecc-sinp-2018",
    name: "School cum First Collaboration Meeting on Computational Nuclear Structure and Reactions",
    year: "2018",
    institution: "VECC & Saha Institute of Nuclear Physics (SINP)",
    location: "Kolkata, India",
    dates: "January 2 – 22, 2018",
    presentations: [
      { type: "Attendance", title: "Collaboration School & Workshop Participant" },
    ],
  },
];
