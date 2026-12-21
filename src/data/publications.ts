export type PublicationCategory =
  | "journal-first"
  | "journal-coauthor"
  | "conference"
  | "report";

export interface Publication {
  id: string;
  category: PublicationCategory;
  year: number;
  authors: string;
  title: string;
  venue: string;
  url?: string;
}

export const publications: Publication[] = [
  // Journal Articles — First Author
  {
    id: "plb-2025",
    category: "journal-first",
    year: 2025,
    authors: "K. Kundalia, et al.",
    title: "The ANC of ¹⁶O states from ⁷Be + ¹²C α-transfer reaction to study ¹²C(α, γ)¹⁶O",
    venue: "Physics Letters B 869, 139836 (2025)",
    url: "https://doi.org/10.1016/j.physletb.2025.139836",
  },
  {
    id: "plb-2022",
    category: "journal-first",
    year: 2022,
    authors: "K. Kundalia, et al.",
    title: "Study of elastic and inelastic scattering of ⁷Be + ¹²C at 35 MeV",
    venue: "Physics Letters B 833, 137294 (2022)",
    url: "https://doi.org/10.1016/j.physletb.2022.137294",
  },

  // Journal Articles — Co-author
  {
    id: "epjp-2026",
    category: "journal-coauthor",
    year: 2026,
    authors: "Daniel Fernández Ruiz, et al.",
    title: "Sec: the Scattering Experiment Chamber at HIE-ISOLDE",
    venue: "European Physical Journal Plus 141, 1026 (2026)",
    url: "https://doi.org/10.1140/epjp/s13360-026-08260-w",
  },
  {
    id: "npa-2025",
    category: "journal-coauthor",
    year: 2025,
    authors: "S. Samanta, et al.",
    title: "The ⁷Be(d, α)⁵Li(pα) and ⁷Be(d, p)⁸Be*(p⁷Li) reactions at 5 MeV/u",
    venue: "Nuclear Physics A 1065, 123249 (2025)",
    url: "https://doi.org/10.1016/j.nuclphysa.2025.123249",
  },
  {
    id: "prc-2025",
    category: "journal-coauthor",
    year: 2025,
    authors: "Chandra Kumar, et al.",
    title: "Probing the influence of weak channels on fusion dynamics in ²⁸Si + ¹⁴⁰,¹⁴²Ce",
    venue: "Physical Review C 111, 034621 (2025)",
    url: "https://doi.org/10.1103/PhysRevC.111.034621",
  },
  {
    id: "plb-2024",
    category: "journal-coauthor",
    year: 2024,
    authors: "Sk M. Ali, et al.",
    title: "Study of ⁷Be(d, ³He)⁶Li* reaction at 5 MeV/u",
    venue: "Physics Letters B 853, 138673 (2024)",
    url: "https://doi.org/10.1016/j.physletb.2024.138673",
  },
  {
    id: "prl-2022",
    category: "journal-coauthor",
    year: 2022,
    authors: "Sk M. Ali, et al.",
    title: "Resonance Excitations in ⁷Be(d, p)⁸Be* to Address the Cosmological Lithium Problem",
    venue: "Physical Review Letters 128, 252701 (2022)",
    url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.128.252701",
  },

  // Conference Proceedings (2024)
  {
    id: "dae-68-813",
    category: "conference",
    year: 2024,
    authors:
      "S. Samanta, D. Gupta, Sk M. Ali, R. Mitra, K. Kundalia, S. Maity, N. Ghosh, S. K. Saha, O. Tengblad, A. Perea, I. Martel, J. Cederkall",
    title: "Study of ⁷Be(d, α)⁵Li(pα) and ⁷Be(d, p)⁸Be*(p⁷Li) reactions at 5 MeV/u",
    venue: "Proceedings of the DAE Symposium on Nuclear Physics 68, 813 (2024)",
    url: "https://sympnp.org/proceedings/68/C42.pdf",
  },
  {
    id: "dae-68-397",
    category: "conference",
    year: 2024,
    authors:
      "Chandra Kumar, Gonika, J. Gehlot, Phurba Sherpa, A. Parihari, K. Kundalia, Ashna B., Amar Das, Rajesh K. Sahoo, Rayees Ahmad Yatoo, Md. Moin Shaikh, Sunil Kalkal, N. Madhavan, S. Nath",
    title: "Role of transfer channels in near-barrier fusion dynamics of ²⁸Si + ¹⁴⁰,¹⁴²Ce",
    venue: "Proceedings of the DAE Symposium on Nuclear Physics 68, 397 (2024)",
    url: "https://sympnp.org/proceedings/68/B29.pdf",
  },
  {
    id: "dae-68-383",
    category: "conference",
    year: 2024,
    authors:
      "N. Ghosh, D. Gupta, S. Samanta, R. Mitra, K. Kundalia, Sk M. Ali, S. Maity, Swapan K. Saha, O. Tengblad, A. Perea, I. Martel, J. Cederkall",
    title: "Neutron and α-transfer reaction ¹²C(⁷Be, ⁸Be)¹¹C* at 5 MeV/u",
    venue: "Proceedings of the DAE Symposium on Nuclear Physics 68, 383 (2024)",
    url: "https://sympnp.org/proceedings/68/B22.pdf",
  },
  {
    id: "dae-68-351",
    category: "conference",
    year: 2024,
    authors:
      "V. Ranga, I. Mazumdar, G. Mukherjee, T. Rana, K. Banerjee, S. Mukhopadhyay, C. Bhattacharya, S. S. Nayak, S. P. Weppner, S. Panwar, M. Dhibar, Priyanka Saha, K. Kundalia, S. M. Patel, P. B. Chavan",
    title: "Measurements of absolute cross sections of ¹²C(α, α'γ)¹²C and ¹⁶O(α, α'γ)¹⁶O reactions",
    venue: "Proceedings of the DAE Symposium on Nuclear Physics 68, 351 (2024)",
    url: "https://sympnp.org/proceedings/68/B6.pdf",
  },
  {
    id: "dae-68-1175",
    category: "conference",
    year: 2024,
    authors:
      "R. Mitra, D. Gupta, N. Ghosh, S. Samanta, K. Kundalia, Sk M. Ali, S. Maity, Swapan K. Saha",
    title: "Pixel Calibration of Double-Sided Silicon Strip Detectors",
    venue: "Proceedings of the DAE Symposium on Nuclear Physics 68, 1175 (2024)",
    url: "https://sympnp.org/proceedings/68/G61.pdf",
  },
  {
    id: "epj-2024",
    category: "conference",
    year: 2024,
    authors:
      "R. Mitra, D. Gupta, S. Maity, S. Samanta, K. Kundalia, Sk M. Ali, Swapan K. Saha, O. Tengblad, A. Perea, I. Martel, J. Cederkall",
    title: "Breakup reactions from ⁷Be + ¹²C at 5 MeV/u",
    venue: "EPJ Web of Conferences 297, 02005 (2024)",
    url: "https://doi.org/10.1051/epjconf/202429702005",
  },

  // Conference Proceedings (2019–2023)
  {
    id: "dae-67-1425",
    category: "conference",
    year: 2023,
    authors: "K. Kundalia",
    title: "Study of α-cluster transfer reactions with ⁷Be",
    venue: "Proceedings of the DAE Symposium on Nuclear Physics 67, 1425 (2023)",
    url: "http://sympnp.org/proceedings/67/T36",
  },
  {
    id: "dae-67-469",
    category: "conference",
    year: 2023,
    authors:
      "S. Maity, D. Gupta, Sk M. Ali, K. Kundalia, R. Mitra, S. Samanta, Swapan K. Saha, O. Tengblad, A. Perea, I. Martel, J. Cederkall, A. M. Moro",
    title: "Breakup of ⁷Be from ⁷Be + d reaction at 5 MeV/u",
    venue: "Proceedings of the DAE Symposium on Nuclear Physics 67, 469 (2023)",
    url: "http://sympnp.org/proceedings/67/B54",
  },
  {
    id: "dae-67-379",
    category: "conference",
    year: 2023,
    authors:
      "R. Mitra, D. Gupta, S. Maity, K. Kundalia, Sk M. Ali, Swapan K. Saha, O. Tengblad, A. Perea, I. Martel, J. Cederkall, A. M. Moro",
    title: "Breakup of ⁷Be on ¹²C at 5 MeV/u",
    venue: "Proceedings of the DAE Symposium on Nuclear Physics 67, 379 (2023)",
    url: "http://sympnp.org/proceedings/67/B9",
  },
  {
    id: "dae-66-703",
    category: "conference",
    year: 2022,
    authors:
      "K. Kundalia, D. Gupta, Sk M. Ali, Swapan K. Saha, O. Tengblad, J. D. Ovejas, A. Perea, I. Martel, J. Cederkall, J. Park",
    title: "The ⁷Be + ¹²C reaction to study the ¹⁵O nucleus",
    venue: "Proceedings of the DAE Symposium on Nuclear Physics 66, 703 (2022)",
    url: "http://www.sympnp.org/proceedings/",
  },
  {
    id: "dae-66-726",
    category: "conference",
    year: 2022,
    authors:
      "Sk M. Ali, D. Gupta, K. Kundalia, Swapan K. Saha, O. Tengblad, J. D. Ovejas, A. Perea, I. Martel, J. Cederkall, J. Park, A. M. Moro",
    title: "Measurement of the ⁷Be(d, ³He)⁶Li reaction and the Cosmological Lithium Problem",
    venue: "Proceedings of the DAE-BRNS Symposium on Nuclear Physics 66, 726 (2022)",
    url: "http://www.sympnp.org/proceedings/",
  },
  {
    id: "dae-66-379",
    category: "conference",
    year: 2022,
    authors:
      "S. Maity, D. Gupta, Sk M. Ali, K. Kundalia, Swapan K. Saha, O. Tengblad, J. D. Ovejas, A. Perea, I. Martel, J. Cederkall, J. Park",
    title: "Breakup of deuteron from ⁷Be + d reaction at 5 MeV/u",
    venue: "Proceedings of the DAE-BRNS Symposium on Nuclear Physics 66, 379 (2022)",
    url: "http://www.sympnp.org/proceedings/",
  },
  {
    id: "dae-65-488",
    category: "conference",
    year: 2021,
    authors:
      "K. Kundalia, D. Gupta, Sk M. Ali, Swapan K. Saha, O. Tengblad, J. D. Ovejas, A. Perea, I. Martel, J. Cederkall, J. Park, S. Szwec",
    title: "Study of alpha-cluster transfer reaction with ⁷Be in the context of He-burning process",
    venue: "Proceedings of the DAE-BRNS Symposium on Nuclear Physics 65, 488 (2021)",
    url: "http://www.sympnp.org/proceedings/",
  },
  {
    id: "dae-65-449",
    category: "conference",
    year: 2021,
    authors:
      "K. Kundalia, D. Gupta, Sk M. Ali, Swapan K. Saha, O. Tengblad, J. D. Ovejas, A. Perea, I. Martel, J. Cederkall, J. Park, S. Szwec",
    title: "Elastic and inelastic scattering of ⁷Be on ¹²C at 5 MeV/A",
    venue: "Proceedings of the DAE-BRNS Symposium on Nuclear Physics 65, 449 (2021)",
    url: "http://www.sympnp.org/proceedings/",
  },
  {
    id: "dae-65-840",
    category: "conference",
    year: 2021,
    authors: "K. Kundalia, D. Gupta, Sk M. Ali, S. Maity, Swapan K. Saha",
    title: "Comparison of different calibration methods for Si-strip detectors",
    venue: "Proceedings of the DAE-BRNS Symposium on Nuclear Physics 65, 840 (2021)",
    url: "http://www.sympnp.org/proceedings/",
  },
  {
    id: "dae-65-486",
    category: "conference",
    year: 2021,
    authors:
      "Sk M. Ali, D. Gupta, K. Kundalia, Swapan K. Saha, O. Tengblad, J. D. Ovejas, A. Perea, I. Martel, J. Cederkall, J. Park, S. Szwec",
    title: "Measurement of the ⁷Be(d, p)⁸Be* reaction at 5 MeV/A at HIE-ISOLDE, CERN",
    venue: "Proceedings of the DAE-BRNS Symposium on Nuclear Physics 65, 486 (2021)",
    url: "http://www.sympnp.org/proceedings/",
  },
  {
    id: "dae-65-309",
    category: "conference",
    year: 2021,
    authors:
      "Sk M. Ali, D. Gupta, K. Kundalia, Swapan K. Saha, O. Tengblad, J. D. Ovejas, A. Perea, I. Martel, J. Cederkall, J. Park, S. Szwec",
    title: "Study of ⁷Be + p elastic scattering at 5 MeV/A",
    venue: "Proceedings of the DAE-BRNS Symposium on Nuclear Physics 65, 309 (2021)",
    url: "http://www.sympnp.org/proceedings/",
  },
  {
    id: "dae-64-570",
    category: "conference",
    year: 2019,
    authors:
      "Sk M. Ali, D. Gupta, K. Kundalia, Swapan K. Saha, O. Tengblad, J. D. Ovejas, A. Perea, I. Martel, J. Cederkall, J. Park, S. Szwec",
    title: "Resonance excitations in the ⁷Be + d experiment at CERN−ISOLDE",
    venue: "Proceedings of the DAE-BRNS Symposium on Nuclear Physics 64, 570 (2019)",
    url: "http://www.sympnp.org/proceedings/",
  },
  {
    id: "dae-64-582",
    category: "conference",
    year: 2019,
    authors:
      "K. Kundalia, D. Gupta, Sk M. Ali, Swapan K. Saha, O. Tengblad, J. D. Ovejas, A. Perea, I. Martel, J. Cederkall, J. Park, S. Szwec",
    title: "Study of α−cluster transfer reaction with ⁷Be",
    venue: "Proceedings of the DAE-BRNS Symposium on Nuclear Physics 64, 582 (2019)",
    url: "http://www.sympnp.org/proceedings/",
  },
  {
    id: "dae-64-892",
    category: "conference",
    year: 2019,
    authors:
      "Sk M. Ali, D. Gupta, K. Kundalia, Swapan K. Saha, O. Tengblad, J. D. Ovejas, A. Perea, I. Martel, J. Cederkall, J. Park, S. Szwec",
    title: "NPTool simulations for ⁷Be + d experiment at CERN−ISOLDE",
    venue: "Proceedings of the DAE-BRNS Symposium on Nuclear Physics 64, 892 (2019)",
    url: "http://www.sympnp.org/proceedings/",
  },

  // Activity Reports
  {
    id: "infn-2025",
    category: "report",
    year: 2026,
    authors: "K. Kundalia, T. Petruse, L. Lamia, C. Matei for the ASFIN & ELI-NP collaboration",
    title: "p + ¹¹B fusion measurement with ELISSA",
    venue: "INFN-LNS Activity Report (2025–2026)",
  },
  {
    id: "isolde-2022",
    category: "report",
    year: 2022,
    authors: "K. Kundalia, Sk M. Ali, D. Gupta for the IS554 collaboration",
    title: "Transfer reaction with ⁷Be to study ¹²C(α, γ)¹⁶O",
    venue: "ISOLDE Newsletter (2022)",
  },
  {
    id: "isolde-2021",
    category: "report",
    year: 2021,
    authors: "Sk M. Ali, K. Kundalia, D. Gupta for the IS554 collaboration",
    title: "Resonance excitations in the ⁷Be(d, p)⁸Be* reaction up to 20 MeV",
    venue: "ISOLDE Newsletter (2021)",
  },
  {
    id: "isolde-2020",
    category: "report",
    year: 2020,
    authors: "Sk M. Ali, K. Kundalia, D. Gupta for the IS554 collaboration",
    title: "Resonance excitations in the ⁷Be + d reaction",
    venue: "ISOLDE Newsletter (2020)",
  },
];
