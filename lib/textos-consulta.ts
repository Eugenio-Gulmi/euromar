import type { Lang } from "@/lib/i18n";

/** Textos del popup "Pedir cotización", por idioma. */
export type TextosConsulta = {
  titulo: string;
  bajada: string;
  nombre: string;
  empresa: string;
  email: string;
  pais: string;
  producto: string;
  productos: string[];
  mensaje: string;
  enviar: string;
  enviando: string;
  gracias: string;
  graciasTexto: string;
  error: string;
  cerrar: string;
  boton: string;
  privacidad: string;
};

export const CONSULTA: Record<Lang, TextosConsulta> = {
  es: {
    titulo: "¿Buscás precio o disponibilidad?", bajada: "Contanos qué producto necesitás y te respondemos en 24 h hábiles con una cotización.",
    nombre: "Nombre", empresa: "Empresa", email: "Email", pais: "País", producto: "Producto de interés",
    productos: ["Merluza", "Langostino", "Calamar Illex", "Merluza negra", "Mejillones", "Apanados", "Harina y aceite de pescado", "Otro"],
    mensaje: "Volumen, formato o lo que quieras contarnos (opcional)", enviar: "Pedir cotización", enviando: "Enviando…",
    gracias: "¡Gracias!", graciasTexto: "Recibimos tu consulta. Te escribimos a la brevedad.", error: "No se pudo enviar. Probá de nuevo o escribinos por WhatsApp.",
    cerrar: "Cerrar", boton: "Cotizar", privacidad: "Usamos tus datos solo para responderte.",
  },
  en: {
    titulo: "Looking for price or availability?", bajada: "Tell us which product you need and we'll reply within 24 business hours with a quote.",
    nombre: "Name", empresa: "Company", email: "Email", pais: "Country", producto: "Product of interest",
    productos: ["Hake", "Argentine red shrimp", "Illex squid", "Patagonian toothfish", "Mussels", "Breaded products", "Fishmeal and fish oil", "Other"],
    mensaje: "Volume, format or anything else (optional)", enviar: "Request a quote", enviando: "Sending…",
    gracias: "Thank you!", graciasTexto: "We received your enquiry and will get back to you shortly.", error: "Could not send. Please try again or message us on WhatsApp.",
    cerrar: "Close", boton: "Get a quote", privacidad: "We only use your details to reply to you.",
  },
  zh: {
    titulo: "想了解价格或供货情况？", bajada: "告诉我们您需要的产品，我们将在 24 个工作小时内回复报价。",
    nombre: "姓名", empresa: "公司", email: "邮箱", pais: "国家", producto: "感兴趣的产品",
    productos: ["鳕鱼（无须鳕）", "阿根廷红虾", "阿根廷鱿鱼", "南极犬牙鱼（银鳕鱼）", "贻贝", "裹粉制品", "鱼粉和鱼油", "其他"],
    mensaje: "数量、规格或其他需求（选填）", enviar: "获取报价", enviando: "发送中…",
    gracias: "谢谢！", graciasTexto: "我们已收到您的询价，将尽快回复。", error: "发送失败。请重试或通过 WhatsApp 联系我们。",
    cerrar: "关闭", boton: "询价", privacidad: "您的信息仅用于回复您。",
  },
  fr: {
    titulo: "Vous cherchez un prix ou une disponibilité ?", bajada: "Dites-nous quel produit vous intéresse et nous vous répondons sous 24 h ouvrées avec un devis.",
    nombre: "Nom", empresa: "Entreprise", email: "E-mail", pais: "Pays", producto: "Produit recherché",
    productos: ["Merlu", "Crevette rouge d'Argentine", "Encornet Illex", "Légine australe", "Moules", "Produits panés", "Farine et huile de poisson", "Autre"],
    mensaje: "Volume, format ou autre précision (facultatif)", enviar: "Demander un devis", enviando: "Envoi…",
    gracias: "Merci !", graciasTexto: "Nous avons bien reçu votre demande et vous répondrons rapidement.", error: "Envoi impossible. Réessayez ou écrivez-nous sur WhatsApp.",
    cerrar: "Fermer", boton: "Devis", privacidad: "Vos données servent uniquement à vous répondre.",
  },
  nl: {
    titulo: "Op zoek naar prijs of beschikbaarheid?", bajada: "Laat ons weten welk product u zoekt; binnen 24 werkuren sturen we een offerte.",
    nombre: "Naam", empresa: "Bedrijf", email: "E-mail", pais: "Land", producto: "Gewenst product",
    productos: ["Heek", "Argentijnse rode garnaal", "Illex-pijlinktvis", "Patagonische tandvis", "Mosselen", "Gepaneerde producten", "Vismeel en visolie", "Anders"],
    mensaje: "Volume, verpakking of andere wensen (optioneel)", enviar: "Offerte aanvragen", enviando: "Verzenden…",
    gracias: "Bedankt!", graciasTexto: "We hebben uw aanvraag ontvangen en nemen snel contact op.", error: "Verzenden mislukt. Probeer opnieuw of stuur ons een WhatsApp.",
    cerrar: "Sluiten", boton: "Offerte", privacidad: "We gebruiken uw gegevens alleen om te antwoorden.",
  },
  ar: {
    titulo: "تبحث عن السعر أو التوفّر؟", bajada: "أخبرنا بالمنتج الذي تحتاجه وسنرد عليك خلال 24 ساعة عمل بعرض سعر.",
    nombre: "الاسم", empresa: "الشركة", email: "البريد الإلكتروني", pais: "الدولة", producto: "المنتج المطلوب",
    productos: ["سمك النازلي", "الروبيان الأحمر الأرجنتيني", "حبار إيليكس", "سمك باتاغونيا المسنن", "بلح البحر", "منتجات مغطاة بالبقسماط", "مسحوق وزيت السمك", "أخرى"],
    mensaje: "الكمية أو الشكل أو أي تفاصيل أخرى (اختياري)", enviar: "اطلب عرض سعر", enviando: "جارٍ الإرسال…",
    gracias: "شكرًا!", graciasTexto: "استلمنا طلبك وسنتواصل معك قريبًا.", error: "تعذّر الإرسال. حاول مجددًا أو راسلنا عبر واتساب.",
    cerrar: "إغلاق", boton: "عرض سعر", privacidad: "نستخدم بياناتك للرد عليك فقط.",
  },
  pt: {
    titulo: "Procurando preço ou disponibilidade?", bajada: "Conte qual produto você precisa e respondemos em até 24 horas úteis com uma cotação.",
    nombre: "Nome", empresa: "Empresa", email: "E-mail", pais: "País", producto: "Produto de interesse",
    productos: ["Merluza", "Camarão vermelho argentino", "Lula Illex", "Merluza-negra", "Mexilhões", "Empanados", "Farinha e óleo de peixe", "Outro"],
    mensaje: "Volume, formato ou outros detalhes (opcional)", enviar: "Pedir cotação", enviando: "Enviando…",
    gracias: "Obrigado!", graciasTexto: "Recebemos sua consulta e responderemos em breve.", error: "Não foi possível enviar. Tente de novo ou fale conosco pelo WhatsApp.",
    cerrar: "Fechar", boton: "Cotação", privacidad: "Usamos seus dados só para responder.",
  },
  it: {
    titulo: "Cerchi prezzo o disponibilità?", bajada: "Dicci quale prodotto ti serve e ti rispondiamo entro 24 ore lavorative con un preventivo.",
    nombre: "Nome", empresa: "Azienda", email: "E-mail", pais: "Paese", producto: "Prodotto di interesse",
    productos: ["Nasello", "Gambero rosso argentino", "Calamaro Illex", "Merluzzo nero (toothfish)", "Cozze", "Prodotti impanati", "Farina e olio di pesce", "Altro"],
    mensaje: "Volume, formato o altri dettagli (facoltativo)", enviar: "Chiedi un preventivo", enviando: "Invio…",
    gracias: "Grazie!", graciasTexto: "Abbiamo ricevuto la tua richiesta e ti risponderemo a breve.", error: "Invio non riuscito. Riprova o scrivici su WhatsApp.",
    cerrar: "Chiudi", boton: "Preventivo", privacidad: "Usiamo i tuoi dati solo per risponderti.",
  },
  ru: {
    titulo: "Нужна цена или наличие?", bajada: "Напишите, какой продукт вам нужен, и мы ответим с предложением в течение 24 рабочих часов.",
    nombre: "Имя", empresa: "Компания", email: "Эл. почта", pais: "Страна", producto: "Интересующий продукт",
    productos: ["Хек", "Аргентинская красная креветка", "Кальмар Иллекс", "Патагонский клыкач", "Мидии", "Продукция в панировке", "Рыбная мука и рыбий жир", "Другое"],
    mensaje: "Объём, фасовка или другие детали (необязательно)", enviar: "Запросить цену", enviando: "Отправка…",
    gracias: "Спасибо!", graciasTexto: "Мы получили ваш запрос и скоро ответим.", error: "Не удалось отправить. Попробуйте ещё раз или напишите нам в WhatsApp.",
    cerrar: "Закрыть", boton: "Цена", privacidad: "Ваши данные используются только для ответа.",
  },
  ja: {"titulo": "価格・在庫状況のお問い合わせ", "bajada": "ご希望の製品をお知らせください。24営業時間内に見積もりをご返信いたします。", "nombre": "氏名", "empresa": "会社名", "email": "メールアドレス", "pais": "国", "producto": "ご希望の製品", "productos": ["メルルーサ", "アルゼンチン赤エビ", "アルゼンチンマツイカ（イレックス）", "メロ（マゼランアイナメ）", "ムール貝", "パン粉付け製品", "魚粉・魚油", "その他"], "mensaje": "数量、加工形態、その他のご要望（任意）", "enviar": "見積もりを依頼する", "enviando": "送信中...", "gracias": "ありがとうございます！", "graciasTexto": "お問い合わせを受け付けました。間もなくご連絡いたします。", "error": "送信できませんでした。もう一度お試しいただくか、WhatsAppでメッセージをお送りください。", "cerrar": "閉じる", "boton": "見積もりを依頼", "privacidad": "お客様の情報は、返信の目的にのみ使用いたします。"},
  pl: {"titulo": "Szukają Państwo ceny lub dostępności?", "bajada": "Prosimy wskazać potrzebny produkt – odpowiemy z ofertą cenową w ciągu 24 godzin roboczych.", "nombre": "Imię i nazwisko", "empresa": "Firma", "email": "E-mail", "pais": "Kraj", "producto": "Interesujący Państwa produkt", "productos": ["Morszczuk argentyński", "Krewetka argentyńska", "Kałamarnica Illex", "Antar patagoński", "Małże", "Produkty panierowane", "Mączka i olej rybny", "Inne"], "mensaje": "Ilość, postać produktu lub inne informacje (opcjonalnie)", "enviar": "Poproś o wycenę", "enviando": "Wysyłanie…", "gracias": "Dziękujemy!", "graciasTexto": "Otrzymaliśmy Państwa zapytanie i wkrótce się skontaktujemy.", "error": "Nie udało się wysłać. Prosimy spróbować ponownie lub napisać do nas na WhatsApp.", "cerrar": "Zamknij", "boton": "Uzyskaj wycenę", "privacidad": "Państwa dane wykorzystujemy wyłącznie do udzielenia odpowiedzi."},
};
