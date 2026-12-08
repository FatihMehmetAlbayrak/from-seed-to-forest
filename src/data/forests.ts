import type {
  AdministrativeBoundaryType,
  ElevationClaim,
  ForestAreaClaim,
  ScientificField,
} from "./sources";

export type ForestRegionId =
  | "marmara"
  | "karadeniz"
  | "akdeniz"
  | "dogu-anadolu";

export interface ForestPoint {
  id: string;
  city: string;
  forest: string;
  regionId: ForestRegionId;
  shortInfo: string;
  detailInfo: string;
  species: string;
  area: string;
  elevation: string;
  climate: string;
  lon: number;
  lat: number;
  /** Gerçek resmi CBS verisi entegre edilene kadar örnek referans veri olduğunu belirtir */
  isSampleCoordinate: boolean;
  areaClaim: ScientificField<ForestAreaClaim>;
  elevationClaim: ScientificField<ElevationClaim>;
  climateClaim: ScientificField<string>;
  coordinateClaim: ScientificField<{ lon: number; lat: number }>;
}

type LegacyForestInput = Omit<
  ForestPoint,
  "regionId" | "areaClaim" | "elevationClaim" | "climateClaim" | "coordinateClaim"
> & {
  regionId: ForestRegionId;
  boundaryType: AdministrativeBoundaryType;
};

function createForestRecord(input: LegacyForestInput): ForestPoint {
  const { regionId, boundaryType, ...base } = input;
  return {
    ...base,
    regionId,
    areaClaim: {
      value: {
        hectares: null,
        displayLabel: base.area,
        boundaryType,
      },
      status: "unverified",
      sourceIds: [],
      uncertaintyNote:
        "Alan değeri ve idari sınır tanımı resmi envanterle henüz eşleştirilmemiştir.",
    },
    elevationClaim: {
      value: {
        minM: null,
        maxM: null,
        displayLabel: base.elevation,
      },
      status: "unverified",
      sourceIds: [],
    },
    climateClaim: {
      value: base.climate,
      status: "unverified",
      sourceIds: [],
    },
    coordinateClaim: {
      value: { lon: base.lon, lat: base.lat },
      status: base.isSampleCoordinate ? "estimated" : "verified",
      sourceIds: [],
      methodologyNote: base.isSampleCoordinate
        ? "Merkez referans koordinatıdır; resmi CBS poligon sınırı değildir."
        : undefined,
    },
  };
}

export const ATLAS_METADATA = {
  coordinateBounds: "36°N – 42°N · 26°E – 45°E",
  projectionLabel: "WGS 84 · MERCATOR",
  borderSource: "Natural Earth 1:10m",
  dataNotice:
    "Orman noktaları şu aşamada yaklaşık referans koordinatlarıyla örnek veri olarak sunulmaktadır.",
};

const RAW_FORESTS: LegacyForestInput[] = [
  {
    id: "belgrad",
    regionId: "marmara",
    boundaryType: "ekosistem_havzasi",
    city: "İstanbul",
    forest: "Belgrad Ormanı",
    shortInfo: "Marmara’nın en köklü yapraklı orman ekosistemi.",
    detailInfo:
      "Tarihi su bentleri ve yüzlerce yıllık meşe-gürgen topluluklarıyla İstanbul’un kuzeyindeki en önemli oksijen ve su havzasıdır.",
    species: "Meşe, Gürgen, Anadolu Kestanesi, Kayın",
    area: "5.442 ha",
    elevation: "40 – 230 m",
    climate: "Karadeniz – Marmara Geçiş",
    lon: 28.97,
    lat: 41.18,
    isSampleCoordinate: true,
  },
  {
    id: "kazdaglari",
    regionId: "marmara",
    boundaryType: "milli_park",
    city: "Balıkesir / Çanakkale",
    forest: "Kazdağları Ormanları",
    shortInfo: "Endemik Kazdağı göknarının ana vatanı.",
    detailInfo:
      "Yüksek oksijen yoğunluğu, derin kanyonları ve yalnızca bu bölgeye özgü endemik Kazdağı göknarı popülasyonuyla biyolojik çeşitlilik merkezidir.",
    species: "Kazdağı Göknarı, Karaçam, Kızılçam",
    area: "20.935 ha",
    elevation: "200 – 1.774 m",
    climate: "Akdeniz – Dağ İklimi",
    lon: 26.83,
    lat: 39.7,
    isSampleCoordinate: true,
  },
  {
    id: "uludag",
    regionId: "marmara",
    boundaryType: "milli_park",
    city: "Bursa",
    forest: "Uludağ Ormanları",
    shortInfo: "Yükseltiye göre değişen çok katmanlı bitki kuşağı.",
    detailInfo:
      "Eteklerde kestane ve meşeden başlayıp orta kuşakta kayın, yükseklerde ise Uludağ göknarı ve alpin çayırlara uzanan nadir bir dikey orman kesitidir.",
    species: "Uludağ Göknarı, Doğu Kayını, Kestane",
    area: "13.024 ha",
    elevation: "350 – 2.543 m",
    climate: "Marmara – Alpin Dağ",
    lon: 29.13,
    lat: 40.07,
    isSampleCoordinate: true,
  },
  {
    id: "yedigoller",
    regionId: "karadeniz",
    boundaryType: "milli_park",
    city: "Bolu",
    forest: "Yedigöller & Abant Ormanları",
    shortInfo: "Heyelan gölleri çevresinde karışık yaşlı orman.",
    detailInfo:
      "Sonbaharda renk cümbüşü oluşturan kayın, meşe, ıhlamur ve sarıçam ağaçları ile Türkiye’nin en zengin karışık yapraklı-iğneli ormanlarındandır.",
    species: "Doğu Kayını, Meşe, Sarıçam, Ihlamur",
    area: "1.623 ha",
    elevation: "780 – 1.400 m",
    climate: "Nemli Batı Karadeniz",
    lon: 31.74,
    lat: 40.94,
    isSampleCoordinate: true,
  },
  {
    id: "yenice",
    regionId: "karadeniz",
    boundaryType: "orman_isletme",
    city: "Karabük",
    forest: "Yenice Ormanları",
    shortInfo: "Koruma öncelikli seçilen yaşlı orman sıcak noktası.",
    detailInfo:
      "Anıt ağaçları, kesintisiz derin vadileri ve el değmemiş yaşlı orman dokusuyla Avrupa’nın en önemli doğal miras alanlarından biridir.",
    species: "Doğu Kayını, Göknar, Porsuk, Akçaağaç",
    area: "74.000 ha",
    elevation: "250 – 1.450 m",
    climate: "Ilıman Nemli Karadeniz",
    lon: 32.33,
    lat: 41.19,
    isSampleCoordinate: true,
  },
  {
    id: "kure",
    regionId: "karadeniz",
    boundaryType: "milli_park",
    city: "Kastamonu / Bartın",
    forest: "Küre Dağları Ormanları",
    shortInfo: "Kanyonlar ve karstik mağaralarla çevrili yaşlı orman.",
    detailInfo:
      "Derin Valla ve Horma kanyonları boyunca uzanan yoğun göknar ve kayın ormanlarına ev sahipliği yapar.",
    species: "Kayın, Uludağ Göknarı, Karaçam",
    area: "37.753 ha",
    elevation: "300 – 1.650 m",
    climate: "Yağışlı Karadeniz",
    lon: 33.15,
    lat: 41.72,
    isSampleCoordinate: true,
  },
  {
    id: "ilgaz",
    regionId: "karadeniz",
    boundaryType: "milli_park",
    city: "Çankırı / Kastamonu",
    forest: "Ilgaz Dağı Ormanları",
    shortInfo: "Orta Anadolu ile Karadeniz arasındaki iğne yapraklı kuşak.",
    detailInfo:
      "Yüksek sırtlarda yoğunlaşan sarıçam ve göknar ormanları, kar örtüsüyle birlikte bölgenin en önemli su ve yaban hayatı koridorudur.",
    species: "Sarıçam, Karaçam, Göknar",
    area: "1.088 ha",
    elevation: "1.200 – 2.587 m",
    climate: "Karasal – Karadeniz Geçiş",
    lon: 33.73,
    lat: 41.07,
    isSampleCoordinate: true,
  },
  {
    id: "koprulu",
    regionId: "akdeniz",
    boundaryType: "milli_park",
    city: "Antalya",
    forest: "Köprülü Kanyon & Toros Ormanları",
    shortInfo: "Akdeniz’in en geniş doğal servi ormanına ev sahipliği yapar.",
    detailInfo:
      "Toros eteklerindeki kızılçam ve sedir topluluklarının yanında dünyada nadir görülen saf Akdeniz servilerinin en büyük doğal yayılışını barındırır.",
    species: "Akdeniz Servisi, Toros Sediri, Kızılçam",
    area: "36.614 ha",
    elevation: "150 – 1.800 m",
    climate: "Akdeniz Dağ İklimi",
    lon: 31.18,
    lat: 37.19,
    isSampleCoordinate: true,
  },
  {
    id: "amanos",
    regionId: "akdeniz",
    boundaryType: "ekosistem_havzasi",
    city: "Hatay / Osmaniye",
    forest: "Amanos Dağları Ormanları",
    shortInfo: "Kuzey ve güney florasının kesiştiği nadir ekosistem.",
    detailInfo:
      "Akdeniz sıcağında Karadeniz kökenli kayın ağaçlarının yaşayabildiği, zengin endemik bitki ve göçmen kuş rotası barındıran eşsiz bir dağ silsilesidir.",
    species: "Doğu Kayını, Lübnan Sediri, Kızılçam",
    area: "48.000 ha",
    elevation: "300 – 2.240 m",
    climate: "Doğu Akdeniz Nemli",
    lon: 36.32,
    lat: 36.75,
    isSampleCoordinate: true,
  },
  {
    id: "firtina",
    regionId: "karadeniz",
    boundaryType: "milli_park",
    city: "Rize",
    forest: "Kaçkar & Fırtına Vadisi",
    shortInfo: "Türkiye’nin en yüksek yağış alan ılıman yağmur ormanları.",
    detailInfo:
      "Sürekli sis ve yüksek yağış sayesinde devleşen doğu ladini, şimşir ve kızılağaç topluluklarıyla biyolojik çeşitlilik bakımından olağanüstü zengindir.",
    species: "Doğu Ladini, Kızılağaç, Anadolu Şimşiri",
    area: "52.970 ha",
    elevation: "200 – 2.400 m",
    climate: "Subtropikal Nemli Karadeniz",
    lon: 41.02,
    lat: 40.96,
    isSampleCoordinate: true,
  },
  {
    id: "karagol",
    regionId: "karadeniz",
    boundaryType: "milli_park",
    city: "Artvin",
    forest: "Karagöl-Sahara Ormanları",
    shortInfo: "Doğu Karadeniz’in el değmemiş ladin ve sarıçam ormanları.",
    detailInfo:
      "Buzul ve heyelan göllerini çevreleyen yoğun ladin-sarıçam ormanları, Kafkasya ekosisteminin Türkiye’deki en güçlü temsilcilerindendir.",
    species: "Doğu Ladini, Sarıçam, Kafkas Göknarı",
    area: "3.251 ha",
    elevation: "1.400 – 2.100 m",
    climate: "Yüksek Dağ Nemli",
    lon: 42.47,
    lat: 41.24,
    isSampleCoordinate: true,
  },
  {
    id: "sarikamis",
    regionId: "dogu-anadolu",
    boundaryType: "milli_park",
    city: "Kars",
    forest: "Sarıkamış Sarıçam Ormanları",
    shortInfo: "2.200 metre üzerinde yetişen nadir yüksek irtifa sarıçamları.",
    detailInfo:
      "Soğuk karasal iklime uyum sağlamış kristal kar altındaki sarıçam ormanları, dünyada bu yükseklikte saf orman kurabilen sayılı ekosistemlerdendir.",
    species: "Yüksek İrtifa Sarıçamı",
    area: "21.982 ha",
    elevation: "2.100 – 2.650 m",
    climate: "Sert Karasal Yüksek Dağ",
    lon: 42.58,
    lat: 40.33,
    isSampleCoordinate: true,
  },
];

export const FORESTS: ForestPoint[] = RAW_FORESTS.map(createForestRecord);
