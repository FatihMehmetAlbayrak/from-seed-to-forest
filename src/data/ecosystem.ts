import type { VerificationStatus } from "./sources";

export interface ForestLayer {
  id: string;
  elevationLabel: string;
  title: string;
  subtitle: string;
  description: string;
  keyOrganisms: string;
  ecologicalRole: string;
  verificationStatus?: VerificationStatus;
  sourceIds?: string[];
}

export interface SeasonPhase {
  id: "spring" | "summer" | "autumn" | "winter";
  name: string;
  months: string;
  headline: string;
  physiology: string;
  forestState: string;
  metrics: Array<{ label: string; value: string }>;
  verificationStatus?: VerificationStatus;
  sourceIds?: string[];
}

export interface EcologyTopic {
  id: string;
  tag: string;
  title: string;
  summary: string;
  points: Array<{ label: string; detail: string }>;
  verificationStatus?: VerificationStatus;
  sourceIds?: string[];
}

export const FOREST_LAYERS: ForestLayer[] = [
  {
    id: "kanopi",
    elevationLabel: "25 – 45 m",
    title: "Kanopi (Taç Katmanı)",
    subtitle: "Güneş enerjisinin karşılandığı üst çatı.",
    description:
      "Yaşlı ağaçların birleşen taçları doğrudan güneş ışığının %70–85’ini yakalar, rüzgâr hızını keser ve orman içi nemli mikro iklimi korur.",
    keyOrganisms: "Yırtıcı kuşlar, ağaçkakanlar, epifit likenler, kanopi böcekleri",
    ecologicalRole: "Maksimum fotosentez, yağmur damlası enerjisini kırma ve karbon tutulumu.",
  },
  {
    id: "orta-katman",
    elevationLabel: "5 – 25 m",
    title: "Orta Katman & Genç Gövdeler",
    subtitle: "Işık boşluklarını bekleyen gelecek nesil.",
    description:
      "Gölgeye dayanıklı genç kayınlar, göknarlar ve orta boylu ağaçlar, üst katmanda bir ağaç devrildiğinde açılan ışık penceresine doğru hızla yükselir.",
    keyOrganisms: "Genç fidanlar, ötücü kuşlar, sincaplar, kabuk böcekleri",
    ecologicalRole: "Ormanın kendini yenileme rezervi ve dikey biyolojik çeşitlilik koridoru.",
  },
  {
    id: "ortu-cali",
    elevationLabel: "0 – 5 m",
    title: "Çalı & Orman Örtüsü",
    subtitle: "Nem deposu ve ayrışma laboratuvarı.",
    description:
      "Eğrelti otları, yaban mersini, ormangülü ve dökülen yaprak/dal örtüsü toprağı güneşten ve yağmur erozyonundan koruyarak sünger gibi su tutar.",
    keyOrganisms: "Eğreltiler, yosunlar, çürükçül böcekler, memeli yaban hayatı",
    ecologicalRole: "Yüzey akışını yavaşlatma, humus üretimi ve tohum yatağı oluşturma.",
  },
  {
    id: "rizosfer",
    elevationLabel: "0 – -4 m (Toprak Altı)",
    title: "Rizosfer & Mikoriza Ağı",
    subtitle: "Ormanın görünmeyen iletişim ve besin ağı.",
    description:
      "Ağaç kökleri toprak mantarlarıyla simbiyotik mikoriza ortaklığı kurar. Su, azot, fosfor ve karbon bileşikleri bu ağ üzerinden ağaçlar arasında aktarılır.",
    keyOrganisms: "Mikoriza mantarları, azot bağlayıcı bakteriler, toprak solucanları",
    ecologicalRole: "Kök emilim yüzeyini katlama, kuraklık direnci ve toprak karbon depolaması.",
  },
];

export const SEASON_PHASES: SeasonPhase[] = [
  {
    id: "spring",
    name: "İlkbahar",
    months: "Mart – Mayıs",
    headline: "Tomurcuk Patlaması & Özsu Yükselişi",
    physiology:
      "Toprak sıcaklığının 10°C’yi aşmasıyla kökler su ve mineral pompalamaya başlar; uyuyan tomurcuklar açılarak taze klorofilli yapraklar verir.",
    forestState:
      "Işık henüz kanopiden tabana süzülürken orman altı geofitleri ve genç fideler hızlı büyüme dönemine girer.",
    metrics: [
      { label: "FOTOSENTEZ", value: "Hızlanan Faz" },
      { label: "TOPRAK NEMİ", value: "Yüksek (Kar Erimesi)" },
      { label: "BÜYÜME HALKASI", value: "İlkbahar Odunu (Geniş)" },
    ],
  },
  {
    id: "summer",
    name: "Yaz",
    months: "Haziran – Ağustos",
    headline: "Tam Kanopi & Karbon Zirvesi",
    physiology:
      "Yaprak yüzeyi maksimuma ulaşır; stoma gözenekleri günün serin saatlerinde CO₂ emilimini artırırken sıcak öğle saatlerinde su kaybını önlemek için kısmen kapanır.",
    forestState:
      "Kanopi altı dış ortama göre 4–7°C daha serin kalır; Akdeniz kuşağında kuraklık stresi ve yangın riski yükselir.",
    metrics: [
      { label: "KARBON TUTULUMU", value: "Yıllık Zirve" },
      { label: "TERLEME (TRANSPİRASYON)", value: "Çok Yüksek" },
      { label: "BÜYÜME HALKASI", value: "Yaz Odunu (Yoğun)" },
    ],
  },
  {
    id: "autumn",
    name: "Sonbahar",
    months: "Eylül – Kasım",
    headline: "Besin Geri Çekimi & Humus Döngüsü",
    physiology:
      "Günlerin kısalmasıyla yapraklı ağaçlar klorofili parçalar ve değerli azot/mineralleri gövdeye geri çeker; karotenoid ve antosiyanin pigmentleri belirir.",
    forestState:
      "Dökülen milyonlarca yaprak toprağı örter; sonbahar yağmurlarıyla mantar sporları aktifleşir ve tohumlar kış uykusuna dağılır.",
    metrics: [
      { label: "KLOROFİL", value: "Geri Çekiliyor" },
      { label: "MİKORİZA AKTİVİTESİ", value: "Yüksek" },
      { label: "TOHUM DAĞILIMI", value: "Aktif" },
    ],
  },
  {
    id: "winter",
    name: "Kış",
    months: "Aralık – Şubat",
    headline: "Dormansi & Yapısal Dayanıklılık",
    physiology:
      "Yapraklı türler metabolizmayı minimuma indirerek don hasarından korunur; ibreli türler ise reçineli iğne yapraklarıyla düşük düzeyde fotosentezi sürdürür.",
    forestState:
      "Kar örtüsü toprağı yalıtır ve ilkbaharda kökleri besleyecek su rezervini yavaşça biriktirir.",
    metrics: [
      { label: "METABOLİZMA", value: "Minimum (Dormansi)" },
      { label: "SU REZERVİ", value: "Kar Birikimi" },
      { label: "TOMURCUK", value: "Soğuklama İhtiyacı" },
    ],
  },
];

export const ECOLOGY_TOPICS: EcologyTopic[] = [
  {
    id: "yangin-ekolojisi",
    tag: "YANGIN & YENİLENME",
    title: "Yangın Ekolojisi ve Doğal Restorasyon",
    summary:
      "Akdeniz havzasındaki Kızılçam ormanları milyonlarca yıllık evrimle ateşe uyum geliştirmiştir; ancak artan sıcak hava dalgaları yangın sıklığını doğal eşiklerin üzerine taşımaktadır.",
    points: [
      {
        label: "Doğal Tohum Bankası",
        detail:
          "Kızılçam kozalaklarının bir bölümü reçineyle kapalı kalır; yangın ısısıyla açılarak küllü toprağa milyonlarca tohum bırakır.",
      },
      {
        label: "Pasif Restorasyon Önceliği",
        detail:
          "İlk 1–2 yıl içinde toprağı ağır iş makineleriyle sürmeden doğal çimlenmeyi izlemek, yerel genetik çeşitliliği korur.",
      },
      {
        label: "Yangın Emniyet Şeritleri",
        detail:
          "İbreli orman sınırlarında yapraklı ve yanıcılığı düşük türlerle tampon kuşaklar oluşturmak yayılımı yavaşlatır.",
      },
    ],
  },
  {
    id: "iklim-degisikligi",
    tag: "İKLİM & YAYILIŞ",
    title: "İklim Değişikliği ve Ağaç Sınırı Kayması",
    summary:
      "Artan ortalama sıcaklıklar ve düzensiz yağış rejimi, Türkiye’nin özellikle güney ve iç bölgelerindeki orman kuşaklarını yukarı rakımlara ve kuzey bakılara doğru zorlamaktadır.",
    points: [
      {
        label: "Yükselen Ağaç Sınırı",
        detail:
          "Toros Sediri ve Sarıçam gibi türler alt rakımlarda kuraklık stresi yaşarken, üst rakım sınırlarında tutunma alanı aramaktadır.",
      },
      {
        label: "Karışık Orman Direnci",
        detail:
          "Tek türden oluşan (monokültür) ormanlar zararlı salgınlarına ve kuraklığa karşı kırılgan iken, çok türlü yaşlı ormanlar çok daha dirençlidir.",
      },
      {
        label: "Doğru Ağaçlandırma",
        detail:
          "Her bölgeye rastgele çam dikmek yerine, o havzanın doğal potansiyel bitki örtüsüne uygun yerel tür ve orijin seçilmelidir.",
      },
    ],
  },
];

export const NATIONAL_FOREST_STATS = [
  { label: "ORMAN VARLIĞI", value: "~23,2 Milyon ha", note: "Ülke yüzölçümünün yaklaşık %29,8’i" },
  { label: "ATLASA ALINAN EKOSİSTEM", value: "12 Bölge", note: "Marmara’dan Doğu Karadeniz ve Toroslar’a" },
  { label: "TEMEL AĞAÇ TÜRLERİ", value: "6 Odak Tür", note: "Endemik göknardan yüksek irtifa sarıçamına" },
  { label: "OLGUN AĞAÇ KARBONU", value: "~19–28 kg / Yıl", note: "Türe ve yaşa göre yıllık CO₂ tutulumu" },
];
