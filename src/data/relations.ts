import { FORESTS, type ForestPoint } from "./forests";
import { TREE_SPECIES, type TreeSpecies } from "./species";
import type { VerificationStatus } from "./sources";

export type PresenceRelationType =
  | "natural_distribution"
  | "observed_location"
  | "ecosystem_association";

export interface ForestSpeciesLink {
  forestId: string;
  speciesId: string;
  relationType: PresenceRelationType;
  role?: "dominant" | "co_dominant" | "companion" | "relict";
  status: VerificationStatus;
  sourceIds: string[];
}

export interface EcologyTopicLink {
  topicId: string;
  relatedSpeciesIds: string[];
  relatedForestIds: string[];
  status: VerificationStatus;
  sourceIds: string[];
}

/**
 * Orman <-> Tür ilişkileri için tek doğruluk kaynağı.
 * Ters yönlü sorgular da bu tek diziden türetilir.
 */
export const FOREST_SPECIES_LINKS: ForestSpeciesLink[] = [
  {
    forestId: "belgrad",
    speciesId: "dogu-kayini",
    relationType: "ecosystem_association",
    role: "co_dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "kazdaglari",
    speciesId: "kazdagi-goknari",
    relationType: "natural_distribution",
    role: "dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "kazdaglari",
    speciesId: "kizilcam",
    relationType: "ecosystem_association",
    role: "co_dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "uludag",
    speciesId: "dogu-kayini",
    relationType: "ecosystem_association",
    role: "co_dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "yedigoller",
    speciesId: "dogu-kayini",
    relationType: "ecosystem_association",
    role: "dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "yedigoller",
    speciesId: "saricam",
    relationType: "ecosystem_association",
    role: "co_dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "yenice",
    speciesId: "dogu-kayini",
    relationType: "ecosystem_association",
    role: "dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "kure",
    speciesId: "dogu-kayini",
    relationType: "ecosystem_association",
    role: "dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "ilgaz",
    speciesId: "saricam",
    relationType: "ecosystem_association",
    role: "dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "koprulu",
    speciesId: "toros-sediri",
    relationType: "ecosystem_association",
    role: "co_dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "koprulu",
    speciesId: "kizilcam",
    relationType: "ecosystem_association",
    role: "dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "amanos",
    speciesId: "dogu-kayini",
    relationType: "observed_location",
    role: "relict",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "amanos",
    speciesId: "toros-sediri",
    relationType: "ecosystem_association",
    role: "co_dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "amanos",
    speciesId: "kizilcam",
    relationType: "ecosystem_association",
    role: "co_dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "firtina",
    speciesId: "dogu-ladini",
    relationType: "ecosystem_association",
    role: "dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "karagol",
    speciesId: "dogu-ladini",
    relationType: "ecosystem_association",
    role: "dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "karagol",
    speciesId: "saricam",
    relationType: "ecosystem_association",
    role: "co_dominant",
    status: "unverified",
    sourceIds: [],
  },
  {
    forestId: "sarikamis",
    speciesId: "saricam",
    relationType: "natural_distribution",
    role: "dominant",
    status: "unverified",
    sourceIds: [],
  },
];

export const ECOLOGY_TOPIC_LINKS: EcologyTopicLink[] = [
  {
    topicId: "yangin-ekolojisi",
    relatedSpeciesIds: ["kizilcam"],
    relatedForestIds: ["koprulu", "amanos", "kazdaglari"],
    status: "unverified",
    sourceIds: [],
  },
  {
    topicId: "iklim-degisikligi",
    relatedSpeciesIds: ["toros-sediri", "saricam", "kazdagi-goknari"],
    relatedForestIds: ["sarikamis", "koprulu", "kazdaglari"],
    status: "unverified",
    sourceIds: [],
  },
];

export interface ResolvedForestSpecies {
  species: TreeSpecies;
  link: ForestSpeciesLink;
}

export interface ResolvedSpeciesForest {
  forest: ForestPoint;
  link: ForestSpeciesLink;
}

export function getSpeciesForForest(forestId: string): ResolvedForestSpecies[] {
  return FOREST_SPECIES_LINKS.filter((l) => l.forestId === forestId)
    .map((link) => {
      const species = TREE_SPECIES.find((s) => s.id === link.speciesId);
      return species ? { species, link } : null;
    })
    .filter((item): item is ResolvedForestSpecies => item !== null);
}

export function getForestsForSpecies(speciesId: string): ResolvedSpeciesForest[] {
  return FOREST_SPECIES_LINKS.filter((l) => l.speciesId === speciesId)
    .map((link) => {
      const forest = FORESTS.find((f) => f.id === link.forestId);
      return forest ? { forest, link } : null;
    })
    .filter((item): item is ResolvedSpeciesForest => item !== null);
}

export function getSpeciesForTopic(topicId: string): TreeSpecies[] {
  const topicLink = ECOLOGY_TOPIC_LINKS.find((t) => t.topicId === topicId);
  if (!topicLink) return [];
  return topicLink.relatedSpeciesIds
    .map((id) => TREE_SPECIES.find((s) => s.id === id))
    .filter((s): s is TreeSpecies => s !== undefined);
}

export function getForestsForTopic(topicId: string): ForestPoint[] {
  const topicLink = ECOLOGY_TOPIC_LINKS.find((t) => t.topicId === topicId);
  if (!topicLink) return [];
  return topicLink.relatedForestIds
    .map((id) => FORESTS.find((f) => f.id === id))
    .filter((f): f is ForestPoint => f !== undefined);
}

export function getRelationTypeLabel(type: PresenceRelationType): string {
  switch (type) {
    case "natural_distribution":
      return "Doğal Yayılış";
    case "observed_location":
      return "Gözlemlenen Konum";
    case "ecosystem_association":
      return "Ekosistem İlişkisi";
  }
}
