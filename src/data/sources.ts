export type VerificationStatus =
  | "verified"
  | "estimated"
  | "unverified"
  | "missing";

export interface CitationSource {
  id: string;
  organizationOrAuthor: string;
  title: string;
  year: number;
  url?: string;
  doi?: string;
  methodology?: string;
  reliability: "high" | "medium" | "low";
}

export interface ScientificField<T> {
  value: T | null;
  status: VerificationStatus;
  sourceIds: string[];
  methodologyNote?: string;
  uncertaintyNote?: string;
}

export type ConservationScale = "global_iucn" | "national_red_list";

export type ConservationAssessment =
  | {
      assessmentState: "not_evaluated";
      status: VerificationStatus;
      sourceIds: string[];
    }
  | {
      assessmentState: "data_deficient";
      scale: ConservationScale;
      category: "DD";
      assessmentYear?: number;
      status: VerificationStatus;
      sourceIds: string[];
    }
  | {
      assessmentState: "outdated" | "current";
      scale: ConservationScale;
      category: "CR" | "EN" | "VU" | "NT" | "LC";
      assessmentYear?: number;
      status: VerificationStatus;
      sourceIds: string[];
    };

export type AdministrativeBoundaryType =
  | "milli_park"
  | "tabiat_parki"
  | "orman_isletme"
  | "ekosistem_havzasi"
  | "unspecified";

export interface ForestAreaClaim {
  hectares: number | null;
  displayLabel: string;
  boundaryType: AdministrativeBoundaryType;
}

export interface ElevationClaim {
  minM: number | null;
  maxM: number | null;
  displayLabel: string;
}

export interface SpeciesEcoCoefficients {
  isScientificallyCalibrated: boolean;
  carbonPerYearKg: ScientificField<number>;
  oxygenKgPerYear: ScientificField<number>;
  waterRetentionLitersPerYear: ScientificField<number>;
}

/**
 * Yalnızca projede doğrudan doğrulanan kaynaklar burada listelenir.
 * Kaynağı henüz bağlanmamış veriler için uydurma kaynak eklenmez.
 */
export const CITATION_SOURCES: Record<string, CitationSource> = {
  "natural-earth-10m": {
    id: "natural-earth-10m",
    organizationOrAuthor: "Natural Earth",
    title: "Admin 0 – Countries (1:10m) — Türkiye Sınır Verisi",
    year: 2024,
    url: "https://www.naturalearthdata.com/",
    methodology: "WGS 84 vektör sınır poligonu (src/data/turkey.json)",
    reliability: "high",
  },
};

export function getVerificationBadgeLabel(status: VerificationStatus): string {
  switch (status) {
    case "verified":
      return "Doğrulanmış";
    case "estimated":
      return "Tahmini";
    case "unverified":
      return "Kaynak Bekliyor";
    case "missing":
      return "Veri Eksik";
  }
}

export function getBoundaryTypeLabel(type: AdministrativeBoundaryType): string {
  switch (type) {
    case "milli_park":
      return "Milli Park";
    case "tabiat_parki":
      return "Tabiat Parkı";
    case "orman_isletme":
      return "Orman İşletme";
    case "ekosistem_havzasi":
      return "Ekosistem Havzası";
    case "unspecified":
      return "Tanımsız Sınır";
  }
}
