import type { Lang } from "@/lib/i18n";

/** Textos del aviso de cookies y de la página de privacidad, por idioma. */
export type TextosCookies = {
  aviso: string;
  aceptar: string;
  rechazar: string;
  mas: string;
  ajustes: string;
  privacidad: string;
};

export const COOKIES: Record<Lang, TextosCookies> = {
  es: { aviso: "Usamos cookies para saber qué anuncios y canales nos traen compradores, y así mostrar menos publicidad irrelevante. ¿Nos ayudás?", aceptar: "Aceptar", rechazar: "No, gracias", mas: "Más información", ajustes: "Cookies", privacidad: "Privacidad" },
  en: { aviso: "We use cookies to learn which ads and channels bring us buyers, so we show less irrelevant advertising. Will you help us?", aceptar: "Accept", rechazar: "No, thanks", mas: "Learn more", ajustes: "Cookies", privacidad: "Privacy" },
  zh: { aviso: "我们使用 Cookie 来了解哪些广告和渠道为我们带来买家，从而减少无关广告。您愿意帮助我们吗？", aceptar: "接受", rechazar: "不用了，谢谢", mas: "了解更多", ajustes: "Cookie 设置", privacidad: "隐私" },
  fr: { aviso: "Nous utilisons des cookies pour savoir quelles annonces et quels canaux nous amènent des acheteurs, afin de diffuser moins de publicité inutile. Vous nous aidez ?", aceptar: "Accepter", rechazar: "Non, merci", mas: "En savoir plus", ajustes: "Cookies", privacidad: "Confidentialité" },
  nl: { aviso: "We gebruiken cookies om te zien welke advertenties en kanalen ons kopers opleveren, zodat we minder irrelevante reclame tonen. Helpt u ons?", aceptar: "Accepteren", rechazar: "Nee, bedankt", mas: "Meer informatie", ajustes: "Cookies", privacidad: "Privacy" },
  ar: { aviso: "نستخدم ملفات تعريف الارتباط لمعرفة الإعلانات والقنوات التي تجلب لنا المشترين، حتى نعرض إعلانات أقل غير ذات صلة. هل تساعدنا؟", aceptar: "موافق", rechazar: "لا، شكرًا", mas: "مزيد من المعلومات", ajustes: "ملفات تعريف الارتباط", privacidad: "الخصوصية" },
  pt: { aviso: "Usamos cookies para saber quais anúncios e canais nos trazem compradores e, assim, mostrar menos publicidade irrelevante. Você nos ajuda?", aceptar: "Aceitar", rechazar: "Não, obrigado", mas: "Saiba mais", ajustes: "Cookies", privacidad: "Privacidade" },
  it: { aviso: "Usiamo i cookie per capire quali annunci e canali ci portano acquirenti, così mostriamo meno pubblicità inutile. Ci aiuti?", aceptar: "Accetta", rechazar: "No, grazie", mas: "Maggiori informazioni", ajustes: "Cookie", privacidad: "Privacy" },
  ru: { aviso: "Мы используем cookie, чтобы понимать, какая реклама и какие каналы приводят к нам покупателей, и показывать меньше ненужной рекламы. Поможете нам?", aceptar: "Принять", rechazar: "Нет, спасибо", mas: "Подробнее", ajustes: "Cookie", privacidad: "Конфиденциальность" },
  ja: {"aviso": "当社は、どの広告やチャネルが購入者をもたらすかを把握し、無関係な広告の表示を減らすためにCookieを使用しています。ご協力いただけますか？", "aceptar": "同意する", "rechazar": "いいえ、結構です", "mas": "詳細を見る", "ajustes": "Cookie設定", "privacidad": "プライバシー"},
  pl: {"aviso": "Używamy plików cookie, aby wiedzieć, które reklamy i kanały przyciągają do nas kupujących, i dzięki temu wyświetlać mniej nietrafionych reklam. Czy zechcą nam Państwo pomóc?", "aceptar": "Akceptuj", "rechazar": "Nie, dziękuję", "mas": "Dowiedz się więcej", "ajustes": "Pliki cookie", "privacidad": "Prywatność"},
};

export type TextosPrivacidad = { titulo: string; meta: string; secciones: [string, string][]; cambiar: string; aceptar: string; rechazar: string; estado: [string, string, string] };

const MAIL = "hpedeconi@euromar.com.ar";

export const PRIVACIDAD: Record<Lang, TextosPrivacidad> = {
  es: {
    titulo: "Privacidad y cookies", meta: "Qué datos recoge la web de Euromar SA, para qué, y cómo cambiar tu elección de cookies.",
    secciones: [
      ["Quiénes somos", `Euromar SA, Mar del Plata, Argentina. Por cualquier consulta sobre tus datos escribinos a ${MAIL}.`],
      ["Formulario de contacto", "Si nos escribís, usamos tu nombre, mail y mensaje solo para responderte. Junto con el mensaje enviamos de dónde llegaste a la web (por ejemplo, un anuncio o un buscador). Lo mismo vale para la ventana «Pedir cotización», que además pide empresa, país y producto; el navegador recuerda si ya la viste o la enviaste para no volver a mostrártela."],
      ["Medición propia", "Un registro propio, en un servidor nuestro, cuenta visitas, mensajes y clics en WhatsApp por canal y campaña. Sin tu permiso no guarda identificadores ni cookies; la dirección IP nunca se guarda en claro."],
      ["Cookies de Google y ChatGPT Ads (con tu permiso)", "Google Analytics, Google Ads y el píxel de ChatGPT Ads nos dicen qué anuncios funcionan. En Europa no guardan cookies hasta que aceptás; sin permiso, Google solo recibe avisos anónimos sin cookies."],
      ["Microsoft Clarity (con tu permiso)", "Registra cómo se usa la web (clics, desplazamiento) para mejorarla. Los campos donde escribís quedan ocultos."],
      ["Tus derechos", `Podés pedir ver, corregir o borrar tus datos escribiendo a ${MAIL}, y cambiar tu elección de cookies cuando quieras con el botón de abajo.`],
    ],
    cambiar: "Tu elección de cookies", aceptar: "Aceptar cookies", rechazar: "Rechazar cookies", estado: ["Ahora: aceptadas", "Ahora: rechazadas", "Ahora: sin elegir"],
  },
  en: {
    titulo: "Privacy and cookies", meta: "What data the Euromar SA website collects, why, and how to change your cookie choice.",
    secciones: [
      ["Who we are", `Euromar SA, Mar del Plata, Argentina. For any question about your data, write to ${MAIL}.`],
      ["Contact form", "If you write to us, we use your name, email and message only to reply. Along with the message we send where you came from (for example, an ad or a search engine). The same applies to the \"Request a quote\" window, which also asks for company, country and product; your browser remembers whether you already saw or sent it so it is not shown again."],
      ["Our own measurement", "Our own log, on a server we run, counts visits, messages and WhatsApp clicks by channel and campaign. Without your permission it stores no identifiers or cookies; your IP address is never stored in clear."],
      ["Google and ChatGPT Ads cookies (with your permission)", "Google Analytics, Google Ads and the ChatGPT Ads pixel tell us which ads work. In Europe they store no cookies until you accept; without permission, Google only receives anonymous cookieless pings."],
      ["Microsoft Clarity (with your permission)", "Records how the site is used (clicks, scrolling) so we can improve it. Fields where you type are masked."],
      ["Your rights", `You can ask to see, correct or delete your data by writing to ${MAIL}, and change your cookie choice at any time with the button below.`],
    ],
    cambiar: "Your cookie choice", aceptar: "Accept cookies", rechazar: "Reject cookies", estado: ["Now: accepted", "Now: rejected", "Now: not chosen"],
  },
  zh: {
    titulo: "隐私与 Cookie", meta: "Euromar SA 网站收集哪些数据、用途以及如何更改您的 Cookie 选择。",
    secciones: [
      ["我们是谁", `Euromar SA，阿根廷马德普拉塔。如对您的数据有任何疑问，请写信至 ${MAIL}。`],
      ["联系表单", "如果您给我们留言，我们仅使用您的姓名、邮箱和留言来回复您。随留言一起发送的还有您进入网站的来源（例如广告或搜索引擎）。“获取报价”窗口同样如此，并额外询问公司、国家和产品；浏览器会记住您是否已看过或提交过，以免重复显示。"],
      ["自有统计", "我们自己服务器上的记录按渠道和广告活动统计访问、留言和 WhatsApp 点击。未经您同意，不保存任何标识符或 Cookie；IP 地址从不以明文保存。"],
      ["Google 与 ChatGPT Ads Cookie（经您同意）", "Google Analytics、Google Ads 和 ChatGPT Ads 像素告诉我们哪些广告有效。在欧洲，您接受之前不会保存 Cookie；未经同意，Google 只收到不含 Cookie 的匿名信号。"],
      ["Microsoft Clarity（经您同意）", "记录网站的使用方式（点击、滚动）以便改进。您输入内容的字段会被隐藏。"],
      ["您的权利", `您可以写信至 ${MAIL} 要求查看、更正或删除您的数据，并可随时通过下方按钮更改 Cookie 选择。`],
    ],
    cambiar: "您的 Cookie 选择", aceptar: "接受 Cookie", rechazar: "拒绝 Cookie", estado: ["当前：已接受", "当前：已拒绝", "当前：未选择"],
  },
  fr: {
    titulo: "Confidentialité et cookies", meta: "Quelles données le site d'Euromar SA collecte, pourquoi, et comment modifier votre choix de cookies.",
    secciones: [
      ["Qui sommes-nous", `Euromar SA, Mar del Plata, Argentine. Pour toute question sur vos données, écrivez à ${MAIL}.`],
      ["Formulaire de contact", "Si vous nous écrivez, nous utilisons votre nom, votre e-mail et votre message uniquement pour vous répondre. Avec le message, nous envoyons votre provenance (par exemple une annonce ou un moteur de recherche). Il en va de même pour la fenêtre « Demander un devis », qui demande aussi l'entreprise, le pays et le produit ; votre navigateur retient si vous l'avez déjà vue ou envoyée pour ne pas la réafficher."],
      ["Mesure interne", "Notre propre registre, sur un serveur que nous gérons, compte les visites, les messages et les clics WhatsApp par canal et par campagne. Sans votre accord, il ne conserve ni identifiant ni cookie ; votre adresse IP n'est jamais stockée en clair."],
      ["Cookies Google et ChatGPT Ads (avec votre accord)", "Google Analytics, Google Ads et le pixel ChatGPT Ads nous indiquent quelles annonces fonctionnent. En Europe, ils ne déposent aucun cookie avant votre accord ; sans accord, Google ne reçoit que des signaux anonymes sans cookie."],
      ["Microsoft Clarity (avec votre accord)", "Enregistre l'utilisation du site (clics, défilement) pour l'améliorer. Les champs de saisie sont masqués."],
      ["Vos droits", `Vous pouvez demander à consulter, corriger ou supprimer vos données en écrivant à ${MAIL}, et modifier votre choix de cookies à tout moment avec le bouton ci-dessous.`],
    ],
    cambiar: "Votre choix de cookies", aceptar: "Accepter les cookies", rechazar: "Refuser les cookies", estado: ["Actuellement : acceptés", "Actuellement : refusés", "Actuellement : non choisi"],
  },
  nl: {
    titulo: "Privacy en cookies", meta: "Welke gegevens de website van Euromar SA verzamelt, waarom, en hoe u uw cookiekeuze wijzigt.",
    secciones: [
      ["Wie we zijn", `Euromar SA, Mar del Plata, Argentinië. Voor vragen over uw gegevens kunt u schrijven naar ${MAIL}.`],
      ["Contactformulier", "Als u ons schrijft, gebruiken we uw naam, e-mail en bericht alleen om te antwoorden. Met het bericht sturen we mee waar u vandaan kwam (bijvoorbeeld een advertentie of zoekmachine). Hetzelfde geldt voor het venster ‘Offerte aanvragen’, dat ook om bedrijf, land en product vraagt; uw browser onthoudt of u het al zag of verstuurde, zodat het niet opnieuw verschijnt."],
      ["Eigen meting", "Een eigen registratie, op een server die we zelf beheren, telt bezoeken, berichten en WhatsApp-klikken per kanaal en campagne. Zonder uw toestemming slaat zij geen identificatoren of cookies op; uw IP-adres wordt nooit leesbaar opgeslagen."],
      ["Cookies van Google en ChatGPT Ads (met uw toestemming)", "Google Analytics, Google Ads en de ChatGPT Ads-pixel laten ons zien welke advertenties werken. In Europa plaatsen ze geen cookies voordat u akkoord gaat; zonder toestemming ontvangt Google alleen anonieme signalen zonder cookies."],
      ["Microsoft Clarity (met uw toestemming)", "Registreert hoe de site wordt gebruikt (klikken, scrollen) om haar te verbeteren. Invoervelden worden gemaskeerd."],
      ["Uw rechten", `U kunt vragen uw gegevens in te zien, te corrigeren of te wissen via ${MAIL}, en uw cookiekeuze op elk moment wijzigen met de knop hieronder.`],
    ],
    cambiar: "Uw cookiekeuze", aceptar: "Cookies accepteren", rechazar: "Cookies weigeren", estado: ["Nu: geaccepteerd", "Nu: geweigerd", "Nu: niet gekozen"],
  },
  ar: {
    titulo: "الخصوصية وملفات تعريف الارتباط", meta: "ما البيانات التي يجمعها موقع Euromar SA، ولماذا، وكيف تغيّر اختيارك لملفات تعريف الارتباط.",
    secciones: [
      ["من نحن", `Euromar SA، مار ديل بلاتا، الأرجنتين. لأي استفسار حول بياناتك، راسلنا على ${MAIL}.`],
      ["نموذج الاتصال", "إذا راسلتنا، نستخدم اسمك وبريدك ورسالتك للرد عليك فقط. ونرسل مع الرسالة مصدر وصولك إلى الموقع (مثل إعلان أو محرك بحث). وينطبق ذلك على نافذة «اطلب عرض سعر» التي تطلب أيضًا الشركة والدولة والمنتج؛ ويتذكّر متصفحك إن كنت رأيتها أو أرسلتها حتى لا تظهر مجددًا."],
      ["قياس خاص بنا", "سجلّ خاص بنا، على خادم نديره، يحصي الزيارات والرسائل ونقرات واتساب حسب القناة والحملة. دون إذنك لا يحفظ أي معرّفات أو ملفات تعريف ارتباط، ولا يُحفظ عنوان IP بشكل مقروء أبدًا."],
      ["ملفات Google وChatGPT Ads (بإذنك)", "تخبرنا Google Analytics وGoogle Ads وبكسل ChatGPT Ads بالإعلانات الناجحة. في أوروبا لا تحفظ أي ملفات قبل موافقتك؛ ودون إذن لا تتلقى Google سوى إشارات مجهولة دون ملفات تعريف ارتباط."],
      ["Microsoft Clarity (بإذنك)", "يسجّل كيفية استخدام الموقع (النقرات والتمرير) لتحسينه. الحقول التي تكتب فيها تبقى مخفية."],
      ["حقوقك", `يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها بمراسلة ${MAIL}، وتغيير اختيارك لملفات تعريف الارتباط في أي وقت بالزر أدناه.`],
    ],
    cambiar: "اختيارك لملفات تعريف الارتباط", aceptar: "قبول ملفات تعريف الارتباط", rechazar: "رفض ملفات تعريف الارتباط", estado: ["الآن: مقبولة", "الآن: مرفوضة", "الآن: لم تختر بعد"],
  },
  pt: {
    titulo: "Privacidade e cookies", meta: "Quais dados o site da Euromar SA coleta, para quê, e como mudar sua escolha de cookies.",
    secciones: [
      ["Quem somos", `Euromar SA, Mar del Plata, Argentina. Para qualquer dúvida sobre seus dados, escreva para ${MAIL}.`],
      ["Formulário de contato", "Se você nos escrever, usamos seu nome, e-mail e mensagem apenas para responder. Junto com a mensagem enviamos de onde você chegou ao site (por exemplo, um anúncio ou um buscador). O mesmo vale para a janela «Pedir cotação», que também pede empresa, país e produto; o navegador lembra se você já a viu ou enviou para não mostrá-la de novo."],
      ["Medição própria", "Um registro próprio, em um servidor nosso, conta visitas, mensagens e cliques no WhatsApp por canal e campanha. Sem sua permissão não guarda identificadores nem cookies; o endereço IP nunca é guardado em claro."],
      ["Cookies do Google e do ChatGPT Ads (com sua permissão)", "Google Analytics, Google Ads e o pixel do ChatGPT Ads nos dizem quais anúncios funcionam. Na Europa não guardam cookies até você aceitar; sem permissão, o Google recebe apenas sinais anônimos sem cookies."],
      ["Microsoft Clarity (com sua permissão)", "Registra como o site é usado (cliques, rolagem) para melhorá-lo. Os campos onde você escreve ficam ocultos."],
      ["Seus direitos", `Você pode pedir para ver, corrigir ou apagar seus dados escrevendo para ${MAIL}, e mudar sua escolha de cookies quando quiser com o botão abaixo.`],
    ],
    cambiar: "Sua escolha de cookies", aceptar: "Aceitar cookies", rechazar: "Recusar cookies", estado: ["Agora: aceitos", "Agora: recusados", "Agora: sem escolha"],
  },
  it: {
    titulo: "Privacy e cookie", meta: "Quali dati raccoglie il sito di Euromar SA, perché, e come cambiare la tua scelta sui cookie.",
    secciones: [
      ["Chi siamo", `Euromar SA, Mar del Plata, Argentina. Per qualsiasi domanda sui tuoi dati scrivi a ${MAIL}.`],
      ["Modulo di contatto", "Se ci scrivi, usiamo nome, e-mail e messaggio solo per risponderti. Insieme al messaggio inviamo da dove sei arrivato sul sito (per esempio un annuncio o un motore di ricerca). Lo stesso vale per la finestra «Chiedi un preventivo», che chiede anche azienda, paese e prodotto; il browser ricorda se l'hai già vista o inviata per non mostrarla di nuovo."],
      ["Misurazione propria", "Un registro nostro, su un server che gestiamo, conta visite, messaggi e clic su WhatsApp per canale e campagna. Senza il tuo permesso non salva identificativi né cookie; l'indirizzo IP non viene mai salvato in chiaro."],
      ["Cookie di Google e ChatGPT Ads (con il tuo permesso)", "Google Analytics, Google Ads e il pixel di ChatGPT Ads ci dicono quali annunci funzionano. In Europa non salvano cookie finché non accetti; senza permesso Google riceve solo segnali anonimi senza cookie."],
      ["Microsoft Clarity (con il tuo permesso)", "Registra come viene usato il sito (clic, scorrimento) per migliorarlo. I campi in cui scrivi restano nascosti."],
      ["I tuoi diritti", `Puoi chiedere di vedere, correggere o cancellare i tuoi dati scrivendo a ${MAIL}, e cambiare la tua scelta sui cookie quando vuoi con il pulsante qui sotto.`],
    ],
    cambiar: "La tua scelta sui cookie", aceptar: "Accetta i cookie", rechazar: "Rifiuta i cookie", estado: ["Ora: accettati", "Ora: rifiutati", "Ora: nessuna scelta"],
  },
  ru: {
    titulo: "Конфиденциальность и cookie", meta: "Какие данные собирает сайт Euromar SA, зачем и как изменить выбор cookie.",
    secciones: [
      ["Кто мы", `Euromar SA, Мар-дель-Плата, Аргентина. По любым вопросам о ваших данных пишите на ${MAIL}.`],
      ["Форма обратной связи", "Если вы нам пишете, мы используем ваше имя, почту и сообщение только для ответа. Вместе с сообщением мы передаём, откуда вы пришли на сайт (например, из рекламы или поиска). То же касается окна «Запросить цену», где также спрашиваются компания, страна и продукт; браузер запоминает, видели ли вы его или отправляли, чтобы не показывать снова."],
      ["Собственная статистика", "Собственный журнал на нашем сервере считает визиты, сообщения и клики в WhatsApp по каналам и кампаниям. Без вашего согласия он не хранит идентификаторов и cookie; IP-адрес никогда не хранится в открытом виде."],
      ["Cookie Google и ChatGPT Ads (с вашего согласия)", "Google Analytics, Google Ads и пиксель ChatGPT Ads показывают, какая реклама работает. В Европе они не сохраняют cookie, пока вы не согласитесь; без согласия Google получает только анонимные сигналы без cookie."],
      ["Microsoft Clarity (с вашего согласия)", "Фиксирует, как используется сайт (клики, прокрутка), чтобы улучшать его. Поля ввода скрываются."],
      ["Ваши права", `Вы можете запросить просмотр, исправление или удаление своих данных, написав на ${MAIL}, и в любой момент изменить выбор cookie кнопкой ниже.`],
    ],
    cambiar: "Ваш выбор cookie", aceptar: "Принять cookie", rechazar: "Отклонить cookie", estado: ["Сейчас: приняты", "Сейчас: отклонены", "Сейчас: не выбрано"],
  },
  ja: {"titulo": "プライバシーとCookie", "meta": "Euromar S.A.のウェブサイトが収集するデータ、その目的、およびCookieの選択を変更する方法について。", "secciones": [["運営者情報", "アルゼンチン Mar del Plata、Euromar S.A.。データに関するご質問は、hpedeconi@euromar.com.ar までお問い合わせください。"], ["お問い合わせフォーム", "お問い合わせいただいた場合、氏名、メールアドレス、メッセージは返信の目的にのみ使用します。メッセージと共に、お客様のアクセス元（例：広告や検索エンジン）の情報も送信されます。会社名、国、製品もお伺いする「見積もりを依頼」ウィンドウについても同様です。再表示を防ぐため、すでに表示または送信したかどうかをお客様のブラウザが記憶します。"], ["独自の測定", "当社が管理するサーバー上の独自のログにより、チャネルおよびキャンペーンごとの訪問数、メッセージ数、WhatsAppのクリック数をカウントします。お客様の許可なしに識別子やCookieを保存することはありません。IPアドレスが平文で保存されることは決してありません。"], ["GoogleおよびChatGPT AdsのCookie（お客様の許可がある場合）", "Google Analytics、Google Ads、ChatGPT Adsのピクセルにより、当社はどの広告が効果的かを把握しています。欧州では、お客様が同意されるまでCookieは保存されません。同意がない場合、GoogleはCookieを使用しない匿名のpingのみを受信します。"], ["Microsoft Clarity（お客様の許可がある場合）", "サイトの改善のため、サイトの利用状況（クリック、スクロール）を記録します。入力フィールドはマスキングされます。"], ["お客様の権利", "hpedeconi@euromar.com.ar に連絡することで、データの閲覧、訂正、削除を要求できます。また、下のボタンからいつでもCookieの選択を変更できます。"]], "cambiar": "Cookieの選択", "aceptar": "Cookieを受け入れる", "rechazar": "Cookieを拒否する", "estado": ["現在の状態：同意済み", "現在の状態：拒否済み", "現在の状態：未選択"]},
  pl: {"titulo": "Prywatność i pliki cookie", "meta": "Jakie dane gromadzi strona internetowa Euromar SA, dlaczego i jak zmienić wybór dotyczący plików cookie.", "secciones": [["Kim jesteśmy", "Euromar SA, Mar del Plata, Argentyna. W przypadku jakichkolwiek pytań dotyczących Państwa danych, prosimy pisać na adres hpedeconi@euromar.com.ar."], ["Formularz kontaktowy", "Jeśli Państwo do nas napiszą, użyjemy Państwa imienia i nazwiska, adresu e-mail oraz wiadomości wyłącznie w celu udzielenia odpowiedzi. Wraz z wiadomością przesyłamy informację, skąd Państwo do nas trafili (na przykład z reklamy lub wyszukiwarki). To samo dotyczy okna „Poproś o wycenę”, które pyta również o firmę, kraj i produkt; Państwa przeglądarka zapamiętuje, czy już je Państwo widzieli lub wysłali, aby nie wyświetlało się ponownie."], ["Nasze własne pomiary", "Nasz własny rejestr, na serwerze, którym zarządzamy, zlicza wizyty, wiadomości i kliknięcia WhatsApp według kanału i kampanii. Bez Państwa zgody nie przechowuje żadnych identyfikatorów ani plików cookie; Państwa adres IP nigdy nie jest przechowywany w postaci jawnej."], ["Pliki cookie Google i ChatGPT Ads (za Państwa zgodą)", "Google Analytics, Google Ads i piksel ChatGPT Ads informują nas, które reklamy działają. W Europie nie przechowują one żadnych plików cookie, dopóki Państwo ich nie zaakceptują; bez zgody Google otrzymuje jedynie anonimowe sygnały bez plików cookie."], ["Microsoft Clarity (za Państwa zgodą)", "Rejestruje, w jaki sposób strona jest używana (kliknięcia, przewijanie), abyśmy mogli ją ulepszyć. Pola, w których Państwo piszą, są maskowane."], ["Państwa prawa", "Mogą Państwo poprosić o wgląd, poprawienie lub usunięcie swoich danych, pisząc na adres hpedeconi@euromar.com.ar, a także w dowolnym momencie zmienić swój wybór dotyczący plików cookie za pomocą poniższego przycisku."]], "cambiar": "Państwa wybór dotyczący plików cookie", "aceptar": "Akceptuj pliki cookie", "rechazar": "Odrzuć pliki cookie", "estado": ["Obecnie: zaakceptowane", "Obecnie: odrzucone", "Obecnie: nie wybrano"]},
};
