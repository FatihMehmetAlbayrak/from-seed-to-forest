import type { VerificationStatus } from "./sources";

export type GrowthStageKey = "seed" | "sprout" | "sapling" | "tree";

export interface StageMediaSource {
  mp4?: string;
  webm?: string;
  poster?: string;
  caption: string;
}

export interface StageFloor {
  id: string;
  stage: GrowthStageKey;
  num: string;
  title: string;
  latinTerm: string;
  subtitle: string;
  description: string;
  scientificFacts: Array<{
    label: string;
    value: string;
    verificationStatus?: VerificationStatus;
    sourceIds?: string[];
  }>;
  bgVar: string;
  media: StageMediaSource;
}

export const STAGES: StageFloor[] = [
  {
    id: "tohum",
    stage: "seed",
    num: "01",
    title: "Tohum",
    latinTerm: "Semen · Dormansi Fazı",
    subtitle: "Toprakla ilk buluşma ve genetik uyanış öncesi sessizlik.",
    description:
      "Her orman tek bir tohumla başlar. Uygun mevsimde nemli ve mineral bakımından zengin toprağa ulaşan tohum; kabuğunun altında uyuyan embriyoyu harekete geçirmek için ilk yağmuru ve ideal toprak sıcaklığını bekler.",
    scientificFacts: [
      { label: "EKİM DERİNLİĞİ", value: "2 – 4 cm" },
      { label: "TOPRAK SICAKLIĞI", value: "10°C – 16°C" },
      { label: "NEM EŞİĞİ", value: "%60 – %70" },
    ],
    bgVar: "var(--bg-stage-1)",
    media: {
      caption: "FAZ 01 GEÇİCİ GÖRSEL · TOHUM EKİMİ",
    },
  },
  {
    id: "cimlenme",
    stage: "sprout",
    num: "02",
    title: "Çimlenme",
    latinTerm: "Germinatio · Kök & Kotiledon",
    subtitle: "Karanlıktan ışığa ilk çıkış.",
    description:
      "Su emen tohum şişerek kabuğunu çatlatır. Önce yerçekimine uyarak aşağıya doğru beyaz kazık kök (radikula) salar; hemen ardından ilk yeşil kotiledon yapraklar toprağı yararak güneşe uzanır.",
    scientificFacts: [
      { label: "İLK KÖK SALIMI", value: "7 – 14 Gün" },
      { label: "FOTOSENTEZ BAŞLANGICI", value: "Kotiledon Yapraklar" },
      { label: "YÖNELİM MEKANİZMASI", value: "Gravitropizm & Fototropizm" },
    ],
    bgVar: "var(--bg-stage-2)",
    media: {
      caption: "FAZ 01 GEÇİCİ GÖRSEL · ÇİMLENME",
    },
  },
  {
    id: "fidan",
    stage: "sapling",
    num: "03",
    title: "Fidan",
    latinTerm: "Lignificatio · Odunlaşma & Dal",
    subtitle: "Gövde güçleniyor, yan dallar ve kök ağı kuruluyor.",
    description:
      "İnce yeşil sürgün zamanla odunsu bir gövdeye dönüşür. Gerçek yapraklar çoğalırken, toprak altındaki kök ağı mantarlarla mikoriza ortaklığı kurarak su ve mineral erişimini katlar.",
    scientificFacts: [
      { label: "GÖVDE YAPISI", value: "Kambiyum & Odunsu Kabuk" },
      { label: "KÖK SİMBİYOZU", value: "Mikoriza Ağı" },
      { label: "GELİŞİM SÜRESİ", value: "1 – 3 Yıl" },
    ],
    bgVar: "var(--bg-stage-3)",
    media: {
      caption: "FAZ 01 GEÇİCİ GÖRSEL · FİDAN GELİŞİMİ",
    },
  },
  {
    id: "agac",
    stage: "tree",
    num: "04",
    title: "Ağaç",
    latinTerm: "Arbor · Kanopi & Ekosistem",
    subtitle: "Ormanın kalbi ve karbon döngüsünün taşıyıcısı.",
    description:
      "Yıllar içinde yükselen fidan, geniş tacıyla yüzlerce canlıya yuva olan ulu bir ağaca dönüşür. Karbonu hapseder, toprağı erozyondan korur ve yağmur döngüsünü besleyerek ormanın geleceğini taşır.",
    scientificFacts: [
      { label: "KARBON TUTULUMU", value: "~22 kg CO₂ / Yıl" },
      { label: "EKOSİSTEM KATMANI", value: "Kanopi & Biyoçeşitlilik" },
      { label: "YAŞAM DÖNGÜSÜ", value: "100+ Yıl" },
    ],
    bgVar: "var(--bg-stage-4)",
    media: {
      caption: "FAZ 01 GEÇİCİ GÖRSEL · OLGUN AĞAÇ",
    },
  },
];
