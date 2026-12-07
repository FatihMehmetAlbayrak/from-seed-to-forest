export interface TreeSpecies {
  id: string;
  commonName: string;
  latinName: string;
  family: string;
  leafType: "İğne Yapraklı" | "Geniş Yapraklı";
  endemism: "Endemik" | "Yerli";
  conservationStatus: string;
  elevationRange: string;
  maxHeight: string;
  lifespan: string;
  carbonPerYearKg: number;
  waterRetentionLitersPerYear: number;
  oxygenKgPerYear: number;
  regions: string[];
  summary: string;
  botanicalNotes: {
    bark: string;
    foliage: string;
    coneOrFruit: string;
    ecology: string;
  };
}

export const TREE_SPECIES: TreeSpecies[] = [
  {
    id: "kazdagi-goknari",
    commonName: "Kazdağı Göknarı",
    latinName: "Abies nordmanniana subsp. equi-trojani",
    family: "Pinaceae",
    leafType: "İğne Yapraklı",
    endemism: "Endemik",
    conservationStatus: "Tehlike Altında (EN) · Koruma Öncelikli",
    elevationRange: "300 – 1.774 m",
    maxHeight: "30 – 35 m",
    lifespan: "300 – 400 yıl",
    carbonPerYearKg: 24,
    waterRetentionLitersPerYear: 3800,
    oxygenKgPerYear: 115,
    regions: ["Kazdağları", "Marmara Güneyi"],
    summary:
      "Yalnızca Kuzeybatı Anadolu’nun yüksek nemli yamaçlarında doğal yayılış gösteren endemik göknar alt türü.",
    botanicalNotes: {
      bark: "Gençken pürüzsüz gri-kahverengi, yaşlandıkça boyuna çatlaklı koyu gri kabuk.",
      foliage: "2–3 cm uzunluğunda, ucu hafif çentikli, alt yüzeyi iki belirgin beyaz stoma şeritli iğne yapraklar.",
      coneOrFruit: "Dallarda dik duran 12–16 cm silindirik kozalaklar; olgunlaşınca pulları dağılır.",
      ecology: "Sis ve dağ nemini yoğun biçimde tutarak Kazdağları su havzalarını besler.",
    },
  },
  {
    id: "toros-sediri",
    commonName: "Toros Sediri",
    latinName: "Cedrus libani",
    family: "Pinaceae",
    leafType: "İğne Yapraklı",
    endemism: "Yerli",
    conservationStatus: "Hassas (VU) · Dünyadaki En Geniş Doğal Yayılış Türkiye’de",
    elevationRange: "800 – 2.200 m",
    maxHeight: "35 – 40 m",
    lifespan: "600 – 1.000+ yıl",
    carbonPerYearKg: 28,
    waterRetentionLitersPerYear: 4200,
    oxygenKgPerYear: 128,
    regions: ["Toroslar", "Amanos Dağları", "Antalya"],
    summary:
      "Toros Dağları’nın simgesi; yaşlandıkça yatay katmanlar oluşturan görkemli tacıyla bin yıla yaklaşan ömre sahiptir.",
    botanicalNotes: {
      bark: "Koyu gri-kahverengi, derin ve düzensiz plakalar halinde çatlaklı reçineli kabuk.",
      foliage: "Kısa sürgünlerde 20–40’lı demetler halinde dizilen koyu yeşil veya mavimsi iğneler.",
      coneOrFruit: "Fıçı biçimli, 8–10 cm uzunluğunda dik kozalaklar; olgunlaşması 2 yıl sürer.",
      ecology: "Karstik kireçtaşı kayalıklarında derin çatlaklara kök salarak erozyonu önler.",
    },
  },
  {
    id: "dogu-ladini",
    commonName: "Doğu Ladini",
    latinName: "Picea orientalis",
    family: "Pinaceae",
    leafType: "İğne Yapraklı",
    endemism: "Yerli",
    conservationStatus: "Asgari Endişe (LC) · Doğu Karadeniz Baskın Türü",
    elevationRange: "400 – 2.400 m",
    maxHeight: "40 – 50 m",
    lifespan: "400 – 500 yıl",
    carbonPerYearKg: 26,
    waterRetentionLitersPerYear: 4500,
    oxygenKgPerYear: 122,
    regions: ["Kaçkar & Fırtına Vadisi", "Karagöl-Sahara"],
    summary:
      "Doğu Karadeniz’in yoğun sisli ve yağışlı vadilerinde 50 metreye ulaşabilen, Türkiye’nin en kısa iğneli ladin türü.",
    botanicalNotes: {
      bark: "Kırmızımsı gri, ince pullar halinde dökülen reçineli kabuk.",
      foliage: "6–10 mm uzunluğunda, dört köşeli ve parlak koyu yeşil kısa iğne yapraklar.",
      coneOrFruit: "Aşağı sarkık, 6–9 cm uzunluğunda silindirik kahverengi kozalaklar.",
      ecology: "Yüksek yağışlı yamaçlarda yosun ve eğrelti otlarıyla zengin alt orman dokusu kurar.",
    },
  },
  {
    id: "saricam",
    commonName: "Sarıçam",
    latinName: "Pinus sylvestris",
    family: "Pinaceae",
    leafType: "İğne Yapraklı",
    endemism: "Yerli",
    conservationStatus: "Asgari Endişe (LC) · Yüksek İrtifa Adaptasyonu",
    elevationRange: "1.000 – 2.650 m",
    maxHeight: "25 – 35 m",
    lifespan: "250 – 400 yıl",
    carbonPerYearKg: 21,
    waterRetentionLitersPerYear: 3100,
    oxygenKgPerYear: 102,
    regions: ["Sarıkamış", "Ilgaz Dağı", "Yedigöller"],
    summary:
      "Gövdesinin üst kısmındaki turuncu-bakır renkli ince kabuğuyla tanınan, sert kış koşullarına en dayanıklı çam türü.",
    botanicalNotes: {
      bark: "Alt gövdede kalın ve koyu kahverengi; üst gövde ve dallarda ince, turuncu-kızıl yapraklı kabuk.",
      foliage: "İkili demetler halinde, 4–7 cm uzunluğunda hafif burgu yapmış gri-yeşil iğneler.",
      coneOrFruit: "3–6 cm boyutunda konik, mat gri-kahverengi kozalaklar.",
      ecology: "Sarıkamış’ta 2.200 metre üzerinde saf yüksek irtifa ormanları oluşturur.",
    },
  },
  {
    id: "dogu-kayini",
    commonName: "Doğu Kayını",
    latinName: "Fagus orientalis",
    family: "Fagaceae",
    leafType: "Geniş Yapraklı",
    endemism: "Yerli",
    conservationStatus: "Asgari Endişe (LC) · Karadeniz & Marmara Yapraklı Kuşağı",
    elevationRange: "100 – 1.800 m",
    maxHeight: "30 – 40 m",
    lifespan: "250 – 350 yıl",
    carbonPerYearKg: 23,
    waterRetentionLitersPerYear: 3900,
    oxygenKgPerYear: 112,
    regions: ["Yenice Ormanları", "Belgrad Ormanı", "Küre Dağları", "Amanos Dağları"],
    summary:
      "Gümüşi gri pürüzsüz gövdesi ve yoğun gölge oluşturan yaprak tacıyla Türkiye’nin yaşlı yapraklı ormanlarının temel taşıdır.",
    botanicalNotes: {
      bark: "Yaşlandığında bile pürüzsüz kalan açık gümüşi-gri kabuk.",
      foliage: "8–15 cm uzunluğunda, belirgin paralel damarlı, sonbaharda bakır-altın tonlara dönen yapraklar.",
      coneOrFruit: "Dikenli kupula içinde üç köşeli besleyici kayın palamutları.",
      ecology: "Dökülen yapraklarıyla kalın, verimli bir humus tabakası ve güçlü mikoriza ağı kurar.",
    },
  },
  {
    id: "kizilcam",
    commonName: "Kızılçam",
    latinName: "Pinus brutia",
    family: "Pinaceae",
    leafType: "İğne Yapraklı",
    endemism: "Yerli",
    conservationStatus: "Asgari Endişe (LC) · Akdeniz Kuşağı Ana Türü",
    elevationRange: "0 – 1.200 m",
    maxHeight: "20 – 30 m",
    lifespan: "150 – 250 yıl",
    carbonPerYearKg: 19,
    waterRetentionLitersPerYear: 2700,
    oxygenKgPerYear: 95,
    regions: ["Köprülü Kanyon", "Kazdağları", "Amanos Dağları"],
    summary:
      "Akdeniz ve Ege iklimine uyum sağlamış, yangın sonrası kapalı kozalaklarını açarak doğal yenilenme başlatabilen ışık ağacıdır.",
    botanicalNotes: {
      bark: "Gençken gri-kahverengi, olgunlukta derin yarıklı kızıl-kahverengi kalın kabuk.",
      foliage: "İkili demetler halinde, 10–16 cm uzunluğunda esnek açık yeşil iğneler.",
      coneOrFruit: "Dala sapsız oturan 6–10 cm sert kozalaklar; ısı etkisiyle tohumlarını serbest bırakır.",
      ecology: "Kuraklığa ve sıcak yazlara yüksek tolerans gösterir; Akdeniz ekosisteminin öncü türüdür.",
    },
  },
];
