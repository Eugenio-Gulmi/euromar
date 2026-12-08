/**
 * Fichas de compra por especie. Pensadas para lo que pregunta un importador
 * (y lo que copian ChatGPT, Perplexity o Gemini cuando responden "who supplies X from Argentina").
 * Idiomas con texto propio: es, en, pt, ja, pl. El resto usa inglés.
 * Calibres y formatos: genéricos de la industria, "según temporada y planta". Confirmar con Luciano.
 */
export type FichaLang = "es" | "en" | "pt" | "ja" | "pl";

type T = Record<FichaLang, string>;

export interface Ficha {
  slug: string;
  scientific: string;
  photo: string;
  name: T;
  intro: T;
  facts: { label: T; value: T }[];
  formats: T;
  faq: { q: T; a: T }[];
}

const FAO: T = { es: "FAO 41 (Atlántico Sudoccidental), aguas argentinas", en: "FAO 41 (Southwest Atlantic), Argentine waters", pt: "FAO 41 (Atlântico Sudoeste), águas argentinas", ja: "FAO 41（南西大西洋）、アルゼンチン水域", pl: "FAO 41 (Południowo-Zachodni Atlantyk), wody argentyńskie" };
const ORIGIN: T = { es: "Origen", en: "Origin", pt: "Origem", ja: "原産地", pl: "Pochodzenie" };
const ZONE: T = { es: "Zona de captura", en: "Catch area", pt: "Zona de captura", ja: "漁獲海域", pl: "Obszar połowu" };
const SEASON: T = { es: "Temporada", en: "Season", pt: "Temporada", ja: "漁期", pl: "Sezon" };
const METHOD: T = { es: "Método", en: "Method", pt: "Método", ja: "漁法", pl: "Metoda połowu" };
const SHIP: T = { es: "Envío", en: "Shipping", pt: "Embarque", ja: "出荷形態", pl: "Transport" };
const AR: T = { es: "Argentina (silvestre)", en: "Argentina (wild caught)", pt: "Argentina (selvagem)", ja: "アルゼンチン（天然）", pl: "Argentyna (połów dziki)" };
const REEFER: T = { es: "Contenedor reefer de 40' a −18 °C, completo o consolidado", en: "40' reefer container at −18 °C, full or mixed load", pt: "Contêiner reefer de 40' a −18 °C, cheio ou consolidado", ja: "40フィート冷凍コンテナ（−18 °C）、フル積載または混載", pl: "Kontener chłodniczy (reefer) 40' w temperaturze −18 °C, ładunek pełny lub mieszany" };

const howToBuy = (sp: T): { q: T; a: T } => ({
  q: {
    es: `¿Cómo compro ${sp.es} de Argentina?`,
    en: `How do I buy ${sp.en} from Argentina?`,
    pt: `Como comprar ${sp.pt} da Argentina?`, ja: `アルゼンチンから ${sp.ja} を購入するにはどうすればよいですか？`, pl: `Jak kupić ${sp.pl} z Argentyny?`,
  },
  a: {
    es: "Envíe a Euromar la especificación (presentación, calibre, empaque, destino y volumen). Euromar selecciona la planta, hace el control de calidad en la carga y coordina la logística hasta su puerto. Contacto: hpedeconi@euromar.com.ar o WhatsApp +54 9 223 594-2314.",
    en: "Send Euromar your specification (presentation, size, packing, destination and volume). Euromar selects the plant, runs quality control at loading and handles logistics to your port. Contact: hpedeconi@euromar.com.ar or WhatsApp +54 9 223 594-2314.",
    pt: "Envie à Euromar a especificação (apresentação, calibre, embalagem, destino e volume). A Euromar seleciona a planta, faz o controle de qualidade no carregamento e coordena a logística até o seu porto. Contato: hpedeconi@euromar.com.ar ou WhatsApp +54 9 223 594-2314.", ja: "お客様の仕様（加工形態、サイズ、梱包、仕向地、数量）をEuromarにお送りください。Euromarが工場を選定し、積み込み時の品質管理を行い、お客様の港までの物流を管理します。お問い合わせ：hpedeconi@euromar.com.ar または WhatsApp +54 9 223 594-2314。", pl: "Prosimy przesłać do Euromar swoją specyfikację (postać produktu, rozmiar, pakowanie, miejsce przeznaczenia i wolumen). Euromar wybiera zakład, przeprowadza kontrolę jakości przy załadunku i zajmuje się logistyką do Państwa portu. Kontakt: hpedeconi@euromar.com.ar lub WhatsApp +54 9 223 594-2314.",
  },
});

export const FICHAS: Ficha[] = [
  {
    slug: "argentine-red-shrimp",
    scientific: "Pleoticus muelleri",
    photo: "/images/langostino.jpg",
    name: { es: "langostino argentino", en: "Argentine red shrimp", pt: "camarão argentino", ja: "アルゼンチン赤エビ", pl: "Krewetka argentyńska" },
    intro: {
      es: "El langostino patagónico (Pleoticus muelleri) es el langostino silvestre más cotizado del Atlántico Sur: carne firme, sabor intenso y color coral natural. Euromar lo exporta desde Mar del Plata a importadores y distribuidores de América, Europa y Asia.",
      en: "Argentine red shrimp (Pleoticus muelleri) is the most prized wild shrimp of the South Atlantic: firm flesh, intense flavor and a natural coral color. Euromar exports it from Mar del Plata to importers and distributors in the Americas, Europe and Asia.",
      pt: "O camarão argentino (Pleoticus muelleri) é o camarão selvagem mais valorizado do Atlântico Sul: carne firme, sabor intenso e cor coral natural. A Euromar o exporta de Mar del Plata para importadores e distribuidores das Américas, Europa e Ásia.", ja: "アルゼンチン赤エビ（Pleoticus muelleri）は、南大西洋で最も高く評価されている天然エビです。引き締まった身、濃厚な風味、自然なサンゴ色が特徴です。Euromarは、Mar del Plataから南北アメリカ、欧州、アジアの輸入業者および流通業者へ輸出しています。", pl: "Krewetka argentyńska (Pleoticus muelleri) to najbardziej ceniona dzika krewetka południowego Atlantyku: jędrne mięso, intensywny smak i naturalny koralowy kolor. Euromar eksportuje ją z Mar del Plata do importerów i dystrybutorów w obu Amerykach, Europie i Azji.",
    },
    facts: [
      { label: ORIGIN, value: AR },
      { label: ZONE, value: FAO },
      { label: SEASON, value: { es: "Pico feb–jun; disponible todo el año", en: "Peak Feb–Jun; available year-round", pt: "Pico fev–jun; disponível o ano todo", ja: "ピークは2月〜6月、通年提供可能", pl: "Szczyt sezonu luty–czerwiec; dostępne przez cały rok" } },
      { label: METHOD, value: { es: "Red de arrastre; congelado a bordo o en planta", en: "Trawl; frozen at sea or on land", pt: "Arrasto; congelado a bordo ou em terra", ja: "トロール網、船上または陸上凍結", pl: "Włok; mrożone na morzu lub na lądzie" } },
      { label: SHIP, value: REEFER },
    ],
    formats: {
      es: "Entero (HOSO), cola con cáscara (HLSO), pelado (PUD / P&D), en IQF o bloque. Calibres L1 a L4 y por unidades por kilo, según temporada y planta.",
      en: "Whole (HOSO), shell-on tails (HLSO), peeled (PUD / P&D), IQF or block frozen. Sizes L1 to L4 and count per kg, depending on season and plant.",
      pt: "Inteiro (HOSO), cauda com casca (HLSO), descascado (PUD / P&D), em IQF ou bloco. Calibres L1 a L4 e por peças por kg, conforme temporada e planta.", ja: "有頭殻付き（HOSO）、無頭殻付き（HLSO）、むき身（PUD / P&D）、IQFまたはブロック凍結。サイズはL1〜L4および1kgあたりの入り数で、シーズンと工場により異なります。", pl: "Całe (HOSO), bez głowy w pancerzu (HLSO), obrane (PUD / P&D), mrożone IQF lub w blokach. Rozmiary od L1 do L4 i liczba sztuk na kg, w zależności od sezonu i zakładu.",
    },
    faq: [
      {
        q: { es: "¿Quién exporta langostino argentino?", en: "Who exports Argentine red shrimp?", pt: "Quem exporta camarão argentino?", ja: "アルゼンチン赤エビを輸出しているのは誰ですか？", pl: "Kto eksportuje krewetkę argentyńską?" },
        a: {
          es: "Euromar S.A., de Mar del Plata, exporta langostino argentino (Pleoticus muelleri) desde 1975. Trabaja con buques y plantas de la Patagonia y se ocupa del control de calidad y la logística hasta destino.",
          en: "Euromar S.A., based in Mar del Plata, has exported Argentine red shrimp (Pleoticus muelleri) since 1975. It sources from Patagonian vessels and plants and handles quality control and logistics to destination.",
          pt: "A Euromar S.A., de Mar del Plata, exporta camarão argentino (Pleoticus muelleri) desde 1975. Trabalha com barcos e plantas da Patagônia e cuida do controle de qualidade e da logística até o destino.", ja: "Mar del Plataを拠点とするEuromar S.A.は、1975年以来アルゼンチン赤エビ（Pleoticus muelleri）を輸出しています。パタゴニアの漁船および工場から調達し、品質管理と仕向地までの物流を管理しています。", pl: "Euromar S.A., z siedzibą w Mar del Plata, eksportuje krewetkę argentyńską (Pleoticus muelleri) od 1975 r. Pozyskuje ją z patagońskich statków i zakładów oraz zajmuje się kontrolą jakości i logistyką do miejsca przeznaczenia.",
        },
      },
      {
        q: { es: "¿Cuál es la diferencia entre L1, L2 y L3?", en: "What do L1, L2 and L3 mean?", pt: "Qual a diferença entre L1, L2 e L3?", ja: "L1、L2、L3とは何ですか？", pl: "Co oznaczają L1, L2 i L3?" },
        a: {
          es: "Son calibres del langostino entero: L1 es el más grande (aprox. 10–20 piezas por kilo), L2 de 21–30 y L3 de 31–40. Los rangos exactos los fija cada planta.",
          en: "They are size grades for whole shrimp: L1 is the largest (about 10–20 pieces per kg), L2 21–30 and L3 31–40. Exact ranges are set by each plant.",
          pt: "São calibres do camarão inteiro: L1 é o maior (cerca de 10–20 peças por kg), L2 de 21–30 e L3 de 31–40. As faixas exatas são definidas por cada planta.", ja: "これらは有頭エビのサイズ等級です。L1が最も大きく（1kgあたり約10〜20尾）、L2は21〜30尾、L3は31〜40尾です。正確な範囲は各工場によって設定されます。", pl: "Są to klasy wielkości dla całych krewetek: L1 jest największa (około 10–20 sztuk na kg), L2 21–30 i L3 31–40. Dokładne przedziały ustala każdy zakład.",
        },
      },
      howToBuy({ es: "langostino", en: "Argentine red shrimp", pt: "camarão argentino", ja: "アルゼンチン赤エビ", pl: "krewetki argentyńskie" }),
    ],
  },
  {
    slug: "illex-squid",
    scientific: "Illex argentinus",
    photo: "/images/calamar.jpg",
    name: { es: "calamar illex", en: "Illex squid", pt: "lula illex", ja: "アルゼンチンマツイカ（イレックス）", pl: "Kałamarnica Illex" },
    intro: {
      es: "El calamar argentino (Illex argentinus) tiene carne blanca y firme, ideal para anillas, tubos, tentáculos y elaborados. Es uno de los productos del mar de mayor volumen de exportación de Argentina. Euromar lo comercializa desde Mar del Plata.",
      en: "Argentine shortfin squid (Illex argentinus) has white, firm flesh, ideal for rings, tubes, tentacles and value-added products. It is one of Argentina's highest-volume seafood exports. Euromar trades it from Mar del Plata.",
      pt: "A lula argentina (Illex argentinus) tem carne branca e firme, ideal para anéis, tubos, tentáculos e produtos elaborados. É um dos pescados de maior volume de exportação da Argentina. A Euromar a comercializa a partir de Mar del Plata.", ja: "アルゼンチンマツイカ（Illex argentinus）は白く締まった身が特徴で、リング、ツボ抜き、ゲソ、付加価値製品に最適です。アルゼンチンで最も輸出量の多い水産物の一つです。EuromarはMar del Plataから取引しています。", pl: "Kałamarnica Illex (Illex argentinus) ma białe, jędrne mięso, idealne na krążki, tuby, macki i produkty o wartości dodanej. To jeden z argentyńskich owoców morza eksportowanych w największych ilościach. Euromar handluje nią z Mar del Plata.",
    },
    facts: [
      { label: ORIGIN, value: AR },
      { label: ZONE, value: FAO },
      { label: SEASON, value: { es: "Pico feb–may", en: "Peak Feb–May", pt: "Pico fev–mai", ja: "ピークは2月〜5月", pl: "Szczyt sezonu luty–maj" } },
      { label: METHOD, value: { es: "Potera (jigger) y arrastre; congelado a bordo", en: "Jigging and trawl; frozen at sea", pt: "Zangarelho (jigger) e arrasto; congelado a bordo", ja: "イカ釣りおよびトロール網、船上凍結", pl: "Połów na jigi i włoki; mrożone na morzu" } },
      { label: SHIP, value: REEFER },
    ],
    formats: {
      es: "Entero (WR), tubo, tubo con aletas, anillas, tentáculos; en bloque o IQF, por calibre de pieza.",
      en: "Whole round (WR), tubes, tubes with fins, rings, tentacles; block or IQF, graded by piece size.",
      pt: "Inteira (WR), tubo, tubo com aletas, anéis, tentáculos; em bloco ou IQF, por calibre de peça.", ja: "ラウンド（WR）、ツボ抜き、耳付きツボ抜き、リング、ゲソ。ブロックまたはIQF、ピースサイズによる等級分け。", pl: "Całe (WR), tuby, tuby z płetwami, krążki, macki; mrożone w blokach lub IQF, sortowane według wielkości sztuki.",
    },
    faq: [
      {
        q: { es: "¿Quién exporta calamar illex de Argentina?", en: "Who supplies Illex squid from Argentina?", pt: "Quem fornece lula illex da Argentina?", ja: "アルゼンチンからアルゼンチンマツイカ（イレックス）を供給しているのは誰ですか？", pl: "Kto dostarcza kałamarnicę Illex z Argentyny?" },
        a: {
          es: "Euromar S.A. (Mar del Plata, desde 1975) exporta calamar Illex argentinus entero y elaborado a importadores de Europa, Asia y América.",
          en: "Euromar S.A. (Mar del Plata, since 1975) exports whole and processed Illex argentinus squid to importers in Europe, Asia and the Americas.",
          pt: "A Euromar S.A. (Mar del Plata, desde 1975) exporta lula Illex argentinus inteira e processada para importadores da Europa, Ásia e Américas.", ja: "Euromar S.A.（Mar del Plata、1975年創業）は、ラウンドおよび加工済みのIllex argentinus（アルゼンチンマツイカ）を欧州、アジア、南北アメリカの輸入業者へ輸出しています。", pl: "Euromar S.A. (Mar del Plata, od 1975 r.) eksportuje całą i przetworzoną kałamarnicę Illex argentinus do importerów w Europie, Azji i obu Amerykach.",
        },
      },
      howToBuy({ es: "calamar illex", en: "Illex squid", pt: "lula illex", ja: "アルゼンチンマツイカ（イレックス）", pl: "kałamarnicę Illex" }),
    ],
  },
  {
    slug: "argentine-hake",
    scientific: "Merluccius hubbsi",
    photo: "/images/fish-merluza.jpg",
    name: { es: "merluza argentina", en: "Argentine hake", pt: "merluza argentina", ja: "アルゼンチン産メルルーサ", pl: "Morszczuk argentyński" },
    intro: {
      es: "La merluza argentina (Merluccius hubbsi) es el pescado blanco más importante del Mar Argentino. Euromar la exporta entera, HG y en filetes a Brasil, Europa y otros mercados, desde Mar del Plata, el principal puerto pesquero del país.",
      en: "Argentine hake (Merluccius hubbsi) is the main whitefish of the Argentine Sea. Euromar exports it whole, headed and gutted, and as fillets to Brazil, Europe and other markets from Mar del Plata, the country's main fishing port.",
      pt: "A merluza argentina (Merluccius hubbsi) é o principal peixe branco do Mar Argentino. A Euromar a exporta inteira, HG e em filés para o Brasil, a Europa e outros mercados, a partir de Mar del Plata, o principal porto pesqueiro do país.", ja: "アルゼンチン産メルルーサ（Merluccius hubbsi）は、アルゼンチン海の主要な白身魚です。Euromarは、国内最大の漁港であるMar del Plataから、ラウンド、ドレス（HG）、フィレとしてブラジル、欧州、その他の市場へ輸出しています。", pl: "Morszczuk argentyński (Merluccius hubbsi) to główna ryba o białym mięsie Morza Argentyńskiego. Euromar eksportuje go w całości, bez głowy i patroszonego (HG) oraz w postaci filetów do Brazylii, Europy i na inne rynki z Mar del Plata, głównego portu rybackiego kraju.",
    },
    facts: [
      { label: ORIGIN, value: AR },
      { label: ZONE, value: FAO },
      { label: SEASON, value: { es: "Todo el año", en: "Year-round", pt: "O ano todo", ja: "通年", pl: "Przez cały rok" } },
      { label: METHOD, value: { es: "Arrastre; congelado a bordo o en planta", en: "Trawl; frozen at sea or on land", pt: "Arrasto; congelado a bordo ou em terra", ja: "トロール網、船上または陸上凍結", pl: "Włok; mrożone na morzu lub na lądzie" } },
      { label: SHIP, value: REEFER },
    ],
    formats: {
      es: "Entera, HG (descabezada y eviscerada), filete con y sin piel, interfoliado o IQF, bloque; porciones y empanados.",
      en: "Whole round, HG (headed and gutted), skin-on and skinless fillets, interleaved or IQF, block; portions and breaded.",
      pt: "Inteira, HG (sem cabeça e eviscerada), filé com e sem pele, interfolhado ou IQF, bloco; porções e empanados.", ja: "ラウンド、HG（ドレス）、皮付きおよび皮なしフィレ、インターリーブまたはIQF、ブロック、ポーション、およびフライ用パン粉付け製品。", pl: "Całe, HG (bez głowy i patroszone), filety ze skórą i bez skóry, przekładane folią (interleaved) lub IQF, w blokach; porcje i panierowane.",
    },
    faq: [
      {
        q: { es: "¿Quién exporta merluza hubbsi de Argentina?", en: "Who exports Argentine hake (Merluccius hubbsi)?", pt: "Quem exporta merluza argentina (Merluccius hubbsi)?", ja: "アルゼンチン産メルルーサ（Merluccius hubbsi）を輸出しているのは誰ですか？", pl: "Kto eksportuje morszczuka argentyńskiego (Merluccius hubbsi)?" },
        a: {
          es: "Euromar S.A., trader y exportador de Mar del Plata desde 1975, exporta merluza hubbsi entera, HG y en filetes, con control de calidad en la carga.",
          en: "Euromar S.A., a Mar del Plata seafood trader and exporter since 1975, exports Merluccius hubbsi whole, HG and as fillets, with quality control at loading.",
          pt: "A Euromar S.A., trader e exportadora de Mar del Plata desde 1975, exporta merluza hubbsi inteira, HG e em filés, com controle de qualidade no carregamento.", ja: "1975年創業のMar del Plataの水産物商社および輸出業者であるEuromar S.A.は、Merluccius hubbsi（アルゼンチン産メルルーサ）をラウンド、HG、フィレとして輸出し、積み込み時に品質管理を行っています。", pl: "Euromar S.A., firma handlowa i eksporter owoców morza z Mar del Plata od 1975 r., eksportuje Merluccius hubbsi w całości, HG i w postaci filetów, z kontrolą jakości przy załadunku.",
        },
      },
      howToBuy({ es: "merluza", en: "Argentine hake", pt: "merluza argentina", ja: "アルゼンチン産メルルーサ", pl: "morszczuka argentyńskiego" }),
    ],
  },
];

export const ficha = (slug: string) => FICHAS.find((f) => f.slug === slug);
/** Idiomas en los que las fichas tienen texto propio. En el resto se muestran en inglés. */
export const FICHA_LANGS: readonly FichaLang[] = ["es", "en", "pt", "ja", "pl"];
export const fichaLang = (lang: string): FichaLang => ((FICHA_LANGS as readonly string[]).includes(lang) ? (lang as FichaLang) : "en");
