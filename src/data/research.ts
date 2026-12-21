export interface ResearchTopic {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  reference?: {
    label: string;
    url: string;
  };
}

export const phdThesis = {
  title: "PhD Thesis",
  subtitle: "Study of α-cluster transfer reactions with ⁷Be at HIE-ISOLDE, CERN",
  abstract:
    "One of the most important segments of study in nuclear astrophysics is the precise measurement of nuclear reaction cross sections. This enables us to determine reaction rates, which influence the evolution of complex systems in astrophysical scenarios. The radiative capture reaction cross sections are typically very small at the desired energy region of the Gamow window. One such reaction is the α-capture reaction by ¹²C, the \"holy grail of nuclear astrophysics\". The ¹²C(α, γ)¹⁶O reaction, together with the triple-α process, is critical for the determination of the abundance ratio of carbon to oxygen after the helium-burning cycle—a key input for predicting subsequent stellar evolution and the basis for organic chemistry in our Universe. However, the extremely low cross section (~10⁻¹⁷ barn) renders it impossible to measure directly at astrophysical energies using present techniques. Using the indirect Asymptotic Normalization Constant (ANC) method, this work studies elastic, inelastic, and transfer reactions of ⁷Be + ¹²C at 35 MeV carried out at HIE-ISOLDE, CERN with a radioactive ⁷Be ion beam on a CD₂ target. The inelastic scattering to the 4.44 MeV excited state of ¹²C and the ground-state ANC of ¹⁶O were measured for the first time, alongside finite-range DWBA analysis using FRESCO.",
  downloadUrl:
    "https://drive.google.com/file/d/1s0e-8QmdC4pe3s9rd3RYvUOxosLyBlAn/view?usp=sharing",
};

export const researchTopics: ResearchTopic[] = [
  {
    id: "mini-tpc",
    title: "Nuclear Astrophysics with mini-TPC at ELI",
    subtitle: "ELI-TPC Collaboration · ELI-NP, Romania",
    summary:
      "In my postdoctoral work, I have been involved in test operations with the mini Time Projection Chamber (mini-TPC) using an α-source to optimize operating parameters. The setup includes a 10 × 10 × 20 cm³ gas volume and a set of three GEM detectors to collect electric charges with high position resolution, reconstructing three-dimensional particle tracks. Working with the team to tune acquisition parameters, we aim to optimize alpha-track detection for future studies of the ¹²C(α, γ)¹⁶O reaction via its time-reverse photodissociation of ¹⁶O with a γ-beam.",
  },
  {
    id: "proton-boron",
    title: "Proton–Boron Fusion",
    subtitle: "ELISSA Collaboration · ELI-NP, Romania",
    summary:
      "The ¹¹B(p, α)αα reaction is the primary mechanism for ¹¹B depletion in stellar environments and is also of significant interest for clean nuclear fusion reactor concepts. Using the Extreme Light Infrastructure Silicon Strip Array (ELISSA) at proton energies ranging from 300 keV to 2600 keV on a Boron target, this work investigates the α₀ and α₁ channels from the sequential decay of ¹²C, laying the groundwork for precise total cross-section measurements.",
  },
  {
    id: "anc-12c-ag",
    title: "ANC Method for ¹²C(α, γ)¹⁶O",
    subtitle: "HIE-ISOLDE, CERN · Published in Physics Letters B",
    summary:
      "The α-capture reaction by ¹²C in massive stars governs nucleosynthesis beyond carbon and the ultimate fate of the star. Because its cross section at the Gamow window is extraordinarily small, α-transfer reactions populating ¹⁶O states provide a vital indirect probe. From experiments carried out at HIE-ISOLDE, CERN, transfer cross sections were measured to extract the Asymptotic Normalization Constants (ANCs) of subthreshold states of ¹⁶O.",
    reference: {
      label: "Physics Letters B 869, 139836 (2025)",
      url: "https://doi.org/10.1016/j.physletb.2025.139836",
    },
  },
  {
    id: "cosmological-lithium",
    title: "Cosmological Lithium Problem",
    subtitle: "HIE-ISOLDE, CERN · Published in Physical Review Letters",
    summary:
      "The long-standing discrepancy between observed ⁷Li abundances in metal-poor halo stars and primordial ⁷Li predicted by Big Bang Nucleosynthesis (BBN) is known as the cosmological lithium problem. Using a 5 MeV/u ⁷Be beam on a CD₂ target in inverse kinematics at HIE-ISOLDE, CERN, our group measured the ⁷Be(d, p)⁸Be and ⁷Be(d, ³He)⁶Li decay channels to evaluate their contribution to ⁷Li destruction.",
    reference: {
      label: "Physical Review Letters 128, 252701 (2022)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.128.252701",
    },
  },
];
