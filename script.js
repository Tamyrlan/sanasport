const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const storageKey = "sana-sport-content";

document.querySelectorAll("a[href]").forEach((link) => {
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin) return;
  if (!/\.html(?:$|[#?])/.test(url.pathname)) return;
  url.pathname = url.pathname
    .replace(/\/index\.html$/, "/")
    .replace(/\.html$/, "/");
  link.href = `${url.pathname}${url.search}${url.hash}`;
});

document.querySelectorAll(".topbar .social").forEach((social) => {
  social.innerHTML =
    '<a class="social__link social__link--whatsapp" href="https://wa.me/77000701036" target="_blank" rel="noopener" aria-label="Написать в WhatsApp"><svg aria-hidden="true"><use href="images/social-icons.svg#whatsapp"></use></svg></a><a class="social__link social__link--instagram" href="https://www.instagram.com/sanasportkz/" target="_blank" rel="noopener" aria-label="Открыть Instagram Sana Sport"><svg aria-hidden="true"><use href="images/social-icons.svg#instagram"></use></svg></a>';
});

const contactDetails = document.querySelector(".contacts-copy dl");
const topbarSocial = document.querySelector(".topbar .social");
if (contactDetails && topbarSocial) {
  const contactSocial = document.createElement("div");
  contactSocial.className = "social contacts-social";
  contactSocial.innerHTML = topbarSocial.innerHTML;
  contactDetails.after(contactSocial);
}

document.querySelectorAll(".footer-social").forEach((social) => {
  social.innerHTML =
    '<a class="social__link social__link--whatsapp" href="https://wa.me/77000701036" target="_blank" rel="noopener" aria-label="Написать в WhatsApp"><svg aria-hidden="true"><use href="images/social-icons.svg#whatsapp"></use></svg></a><a class="social__link social__link--instagram" href="https://www.instagram.com/sanasportkz/" target="_blank" rel="noopener" aria-label="Открыть Instagram Sana Sport"><svg aria-hidden="true"><use href="images/social-icons.svg#instagram"></use></svg></a><a class="footer-social__phone" href="tel:+77470947211" aria-label="Позвонить по номеру +7 (747) 094 72 11"><svg aria-hidden="true"><use href="images/social-icons.svg#phone"></use></svg><span>+7 (747) 094 72 11</span></a>';
});

const languageQuery = new URLSearchParams(window.location.search).get("lang");
const activeLanguage = languageQuery === "kz" ? "kz" : "ru";

function languageUrl(language) {
  const url = new URL(window.location.href);
  url.hash = "";
  if (language === "kz") url.searchParams.set("lang", "kz");
  else url.searchParams.delete("lang");
  return `${url.pathname}${url.search}${url.hash}`;
}

function translateTextNodes(translations) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parentTag = node.parentElement?.tagName;
      return parentTag === "SCRIPT" || parentTag === "STYLE"
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach((node) => {
    const source = node.nodeValue;
    const trimmed = source.trim();
    const translated = translations[trimmed];
    if (translated) node.nodeValue = source.replace(trimmed, translated);
  });

  document.querySelectorAll("[placeholder], [aria-label]").forEach((element) => {
    ["placeholder", "aria-label"].forEach((attribute) => {
      const source = element.getAttribute(attribute);
      if (source && translations[source]) element.setAttribute(attribute, translations[source]);
    });
  });
}

function enableKazakhLanguage() {
  const translations = {
    "НАПРАВЛЕНИЯ": "БАҒЫТТАР",
    "О НАС": "БІЗ ТУРАЛЫ",
    "ТАРИФЫ": "ТАРИФТЕР",
    "ДЛЯ РОДИТЕЛЕЙ": "АТА-АНАЛАРҒА",
    "СОТРУДНИЧЕСТВО": "СЕРІКТЕСТІК",
    "НОВОСТИ": "ЖАҢАЛЫҚТАР",
    "КОНТАКТЫ": "БАЙЛАНЫС",
    "НОВОЕ": "ЖАҢА",
    "Направления": "Бағыттар",
    "О нас": "Біз туралы",
    "Тарифы": "Тарифтер",
    "Для родителей": "Ата-аналарға",
    "Аренда": "Жалға алу",
    "Новости": "Жаңалықтар",
    "Гости": "Қонақтар",
    "Гости Sana Sport": "Sana Sport қонақтары",
    "Контакты": "Байланыс",
    "Личный кабинет": "Жеке кабинет",
    "Главная": "Басты бет",
    "Меню": "Мәзір",
    "Другое": "Басқа",
    "Политика конфиденциальности": "Құпиялылық саясаты",
    "Правила посещения центра": "Орталыққа келу ережелері",
    "Оферта": "Жария оферта",
    "Политика обработки данных": "Деректерді өңдеу саясаты",
    "Спорт": "Спорт",
    "Творчество": "Шығармашылық",
    "Образование": "Білім",
    "Все": "Барлығы",
    "Подробнее →": "Толығырақ →",
    "Все тарифы →": "Барлық тарифтер →",
    "Перейти в магазин": "Дүкенге өту",
    "Тренеры и преподаватели": "Жаттықтырушылар мен оқытушылар",
    "Должность": "Лауазымы",
    "Достижения": "Жетістіктері",
    "Вопрос-ответ": "Сұрақ-жауап",
    "Отправить заявку": "Өтінім жіберу",
    "Ваше имя": "Атыңыз",
    "Телефон родителя": "Ата-ананың телефоны",
    "Закрыть": "Жабу",
    "Связаться с нами": "Бізбен байланысу",
    "Связаться с администратором": "Әкімшімен байланысу",
    "Задать вопрос": "Сұрақ қою",
    "Узнать больше →": "Көбірек білу →",
    "Читать новость": "Жаңалықты оқу",
    "Заказать товар": "Тауарға тапсырыс беру",
    "Одежда": "Киім",
    "Экипировка": "Жабдық",
    "Сувениры": "Кәдесыйлар",
    "Рекомендации для родителей": "Ата-аналарға арналған кеңестер",
    "Памятка для родителей": "Ата-аналарға арналған жадынама",
    "Правила посещения": "Келу ережелері",
    "Пропуски и заморозка": "Сабақты жіберу және мұздату",
    "Безопасность детей": "Балалардың қауіпсіздігі",
    "Остались вопросы?": "Сұрақтарыңыз бар ма?",
    "Аренда и партнёрство": "Жалға алу және серіктестік",
    "Аренда поля и залов": "Алаң мен залдарды жалға алу",
    "Корпоративные предложения": "Корпоративтік ұсыныстар",
    "Размещение рекламы": "Жарнама орналастыру",
    "Оставить заявку на аренду": "Жалға алуға өтінім қалдыру",
    "Мы всегда на связи": "Біз әрдайым байланыстамыз",
    "Аренда и сотрудничество": "Жалға алу және серіктестік",
    "Подробнее об аренде": "Жалға алу туралы толығырақ",
    "Найти": "Табу",
    "Открыть в Яндекс.Картах ↗": "Яндекс.Карталарда ашу ↗",
    "Фирменный мерч Sana Sport": "Sana Sport фирмалық мерчі",
    "Что происходит в Sana Sport": "Sana Sport-та не болып жатыр",
    "Более 20 кружков и секций": "20-дан астам үйірме мен секция",
    "Рисование": "Сурет салу",
    "Жас аспаз": "Жас аспаз",
    "Мастерская \"Еңбек\"": "«Еңбек» шеберханасы",
    "Домбыра": "Домбыра",
    "Фортепиано": "Фортепиано",
    "Вокал": "Вокал",
    "Художественная гимнастика": "Көркем гимнастика",
    "Хореография": "Хореография",
    "Робототехника": "Робототехника",
    "Английский язык": "Ағылшын тілі",
    "Группы продленного дня": "Ұзартылған күн топтары",
    "Подготовка к школе": "Мектепке даярлық",
    "Казахский язык": "Қазақ тілі",
    "ИИ-инженерия": "ЖИ-инженерия",
    "Футбол": "Футбол",
    "Волейбол": "Волейбол",
    "Баскетбол": "Баскетбол",
    "Джиу-джитсу": "Джиу-джитсу",
    "Шахматы": "Шахмат",
    "Настольный теннис": "Үстел теннисі",
    "Бокс": "Бокс",
    "Дзюдо": "Дзюдо",
    "Карате": "Каратэ",
    "Муай-тай": "Муай-тай",
    "Тхэквондо": "Таэквондо",
    "Выбрать": "Таңдау",
    "Sana Sport — семейный спортивный центр": "Sana Sport — отбасылық спорт орталығы",
    "Sana Sport — ": "Sana Sport — ",
    "Семейный спортивный центр": "отбасылық спорт орталығы",
    "Более 20 кружков спорта, творчества и образования": "Спорт, шығармашылық және білім бойынша 20-дан астам үйірме",
    "на 10 000 м². Один центр — весь день ребёнка.": "10 000 м² аумақта. Бір орталық — балаңыздың толық күні.",
    "Записаться на пробное занятие": "Сынақ сабағына жазылу",
    "Купить абонемент": "Абонемент сатып алу",
    "мест для детей": "балаларға арналған орын",
    "площадь комплекса": "кешен аумағы",
    "кружков и секций": "үйірме мен секция",
    "направлений спорта": "спорт бағыты",
    "направлений творчества": "шығармашылық бағыты",
    "Комфортная и безопасная среда": "Жайлы әрі қауіпсіз орта",
    "Sana Sport — флагман среди спорткомплексов Астаны. Эргономичный дизайн, продуманная инфраструктура и лучшие технологии — полный комфорт для ребёнка на всех 10 000 м² центра.": "Sana Sport — Астана спорт кешендерінің көшбасшысы. Эргономикалық дизайн, ойластырылған инфрақұрылым және үздік технологиялар баланың орталықтағы 10 000 м² аумақта өзін жайлы сезінуіне жағдай жасайды.",
    "Дети учатся находить радость в движении и здоровом образе жизни: командные игры, единоборства, настольный теннис.": "Балалар қимыл-қозғалыс пен салауатты өмір салтынан қуаныш табуды үйренеді: командалық ойындар, жекпе-жек және үстел теннисі.",
    "Возможность открыть в себе новое: рисование, музыка, хореография, робототехника.": "Өзіңізден жаңа қыр ашуға мүмкіндік: сурет, музыка, хореография және робототехника.",
    "Знания и навыки, которые помогают расти: языки, подготовка к школе, продлёнка.": "Өсуге көмектесетін білім мен дағдылар: тілдер, мектепке даярлық және ұзартылған күн тобы.",
    "Командные виды спорта": "Командалық спорт түрлері",
    "Единоборства / бокс": "Жекпе-жек / бокс",
    "Индивидуально и в группах": "Жеке және топпен",
    "Все возрастные группы": "Барлық жас топтары",
    "Худи, кепки и рюкзаки с символикой центра.": "Орталықтың символикасы бар худи, кепка және рюкзактар.",
    "Мастера спорта, призёры турниров, обладатели чёрных поясов": "Спорт шеберлері, турнир жүлдегерлері, қара белбеу иелері",
    "и педагоги с высшим образованием.": "және жоғары білімді педагогтер.",
    "Тренер по настольному теннису": "Үстел теннисі жаттықтырушысы",
    "Преподаватель образовательных программ": "Білім беру бағдарламаларының оқытушысы",
    "Преподаватель творческих дисциплин": "Шығармашылық пәндер оқытушысы",
    "Проходят ли детские кружки и секции одновременно с занятиями для взрослых?": "Балалар үйірмелері мен секциялары ересектер сабақтарымен бір уақытта өте ме?",
    "Да, расписание разделено по залам и времени — дети и взрослые не пересекаются на площадках.": "Иә, кесте залдар мен уақыт бойынша бөлінген — балалар мен ересектер алаңдарда қатар келмейді.",
    "Нужно ли специальное снаряжение для занятий?": "Сабаққа арнайы жабдық керек пе?",
    "На первом занятии всё необходимое оборудование предоставляется центром.": "Алғашқы сабақта барлық қажетті жабдықты орталық ұсынады.",
    "У вас есть бесплатный пробный урок?": "Тегін сынақ сабағы бар ма?",
    "Да, оставьте заявку, и администратор подберёт удобное направление.": "Иә, өтінім қалдырыңыз, әкімші ыңғайлы бағытты таңдап береді.",
    "На каких языках проходят занятия?": "Сабақтар қай тілдерде өтеді?",
    "Занятия проходят на русском и казахском языках.": "Сабақтар орыс және қазақ тілдерінде өтеді.",
    "Вы государственная организация?": "Сіздер мемлекеттік ұйымсыздар ма?",
    "Sana Sport — частный семейный спортивный центр.": "Sana Sport — жекеменшік отбасылық спорт орталығы.",
    "Получите бесплатный": "Тегін",
    "пробный урок": "сынақ сабағын алыңыз",
    "Оставьте контакты — вам перезвонят и подберут": "Байланыс деректеріңізді қалдырыңыз — сізге хабарласып,",
    "удобное направление и время.": "ыңғайлы бағыт пен уақытты таңдайды.",
  };

  document.documentElement.lang = "kk";
  document.body.classList.add("is-kazakh");
  translateTextNodes(translations);

  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  };
  const setTextList = (selector, values) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (values[index]) element.textContent = values[index];
    });
  };
  const setLeadingTextList = (selector, values) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (values[index] && element.firstChild) {
        element.firstChild.nodeValue = `${values[index]} `;
      }
    });
  };

  // Page-specific copy is set by selectors so text split by <br> and modal
  // data attributes are translated as well.
  setText(".tariffs-heading .eyebrow", "ТАРИФТЕР");
  setText(".tariffs-heading h1", "Sana Sport абонементтері");
  setText(".tariffs-heading p", "Ай сайынғы төлем, ауру кезінде абонементті тоқтату және бірнеше бағытқа жазылғанда жеңілдік.");
  setTextList(".tariff-card h2", ["Командалық спорт түрлері", "Жекпе-жек / бокс", "Үстел теннисі", "Шығармашылық", "Хореография", "Білім беру"]);
  setTextList(".tariff-card__button", Array(6).fill("Рәсімдеу"));
  document.querySelectorAll(".tariff-card p").forEach((price) => {
    if (price.firstChild) price.firstChild.nodeValue = "бастап ";
  });

  setText(".parents-heading .eyebrow", "АТА-АНАЛАРҒА");
  setText(".parents-heading h1", "Ата-аналарға арналған кеңестер");
  setText(".parents-heading p", "Sana Sport дене белсенділігі мен салауатты өмір салтын қолдауға арналған спорт бағыттары және ата-аналарға пайдалы кеңестер ұсынады.");
  const kazakhParentArticles = [
    ["Ересектерге арналған секциялар", "Sana Sport-тағы ересектер спорты — денсаулық, сергектік және жақсы көңіл күйге арналған жаттығулар.", "Sana Sport-тағы ересектер спорты — денсаулық, сергектік және жақсы көңіл күйге арналған жаттығулар. Өзіңізге ыңғайлы форматты таңдаңыз: жеке немесе топпен."],
    ["Жас спортшының дербестігін тәрбиелеу", "Спорт психологы Михаил Боттиннің жас спортшының дербестігі, мотивациясы және қолдауы туралы дәрісі.", "Спорт психологы Михаил Боттин жас спортшының дербестігін тәрбиелеу, мотивацияны сақтау және нәтижеге жету жолындағы қолдау туралы әңгімелейді."],
    ["Спортшы өміріндегі тамақтану", "Клиникалық нутрициолог Альфия Большепаваның спортшы өміріндегі тамақтану және қалпына келу туралы дәрісі.", "Клиникалық нутрициолог Альфия Большепава спортшы өміріндегі теңгерімді тамақтану мен жаттығудан кейінгі қалпына келу жайлы кеңес береді."],
    ["Залдарды жалға алу", "Жеке мақсаттар, жаттығулар және іс-шаралар үшін әртүрлі көлемдегі залдарды жалға ала аласыз.", "Жеке мақсаттар, жаттығулар және іс-шаралар үшін әртүрлі көлемдегі залдарды жалға ала аласыз. Шарттар туралы толығырақ жалға алу бетінен біліңіз."],
    ["Жеке жаттығулар", "Сағат 19:00-ден кейін жаттықтырушыларымыз жеке мақсаттарыңызға сай жаттығу өткізуге дайын.", "Сағат 19:00-ден кейін жаттықтырушыларымыз жеке мақсаттарыңызға жетуге көмектесіп, жеке бағдарлама құрастыру үшін жаттығу өткізуге дайын."],
  ];
  document.querySelectorAll(".parent-article").forEach((article, index) => {
    const translation = kazakhParentArticles[index];
    if (!translation) return;
    const [title, preview, description] = translation;
    article.dataset.parentTitle = title;
    article.dataset.parentText = description;
    article.querySelector("h2").textContent = title;
    article.querySelector("p").textContent = preview;
  });
  setTextList(".parent-more", Array(5).fill("Толығырақ білу →"));
  setText(".parent-reminders h2", "Ата-аналарға ескерту");
  setTextList(".reminder-grid h3", ["Келу ережелері", "Сабақты өткізіп алу және тоқтату", "Балалардың қауіпсіздігі"]);
  setTextList(".reminder-grid p", ["Ауыстыратын аяқ киім, бағытқа сай киім және сабақ басталардан 10 минут бұрын келу.", "Абонементті ауру кезінде анықтамамен айына 14 күнге дейін тоқтатуға болады.", "Орталық аумағында кіру жүйесі, бейнебақылау және медициналық пункт бар."]);
  setText(".parents-faq > h2", "Сұрақ-жауап");
  setLeadingTextList(".parents-faq summary", ["Балалар үйірмелері мен секциялары ересектерге арналған сабақтармен бір уақытта өте ме?", "Сабақтарға арнайы жабдық керек пе?", "Тегін сынақ сабағы бар ма?", "Сабақтар қай тілдерде өтеді?", "Сіздер мемлекеттік ұйымсыздар ма?"]);
  setTextList(".parents-faq details p", ["Иә, кесте залдар мен уақытқа бөлінген — балалар мен ересектер алаңдарда кездеспейді.", "Алғашқы сабақта барлық қажетті жабдықты орталық ұсынады.", "Иә, өтінім қалдырыңыз, әкімші сізге ыңғайлы бағытты таңдап береді.", "Сабақтар орыс және қазақ тілдерінде өтеді.", "Sana Sport — жекеменшік отбасылық спорт орталығы."]);
  setText(".parents-cta h2", "Сұрақтарыңыз қалды ма?");
  setText(".parents-cta .button", "Әкімшімен байланысу");
  setText(".parent-modal__content small", "АТА-АНАЛАРҒА ПАЙДАЛЫ");
  setText(".parent-modal__content .button", "Сұрақ қою");

  setText(".rental-heading .eyebrow", "СЕРІКТЕСТІК");
  setText(".rental-heading h1", "Жалға алу және серіктестік");
  setText(".rental-heading p", "Sana Sport-та біз өзара пайдалы серіктестікті жоғары бағалаймыз және денсаулықты, фитнесті және шығармашылықты дамытуға бағытталған серіктестік түрлерін қарастыруға дайынбыз.");
  setTextList(".rental-option h2", ["Алаң мен залдарды жалға алу", "Корпоративтік ұсыныстар", "Жарнама орналастыру"]);
  setTextList(".rental-option p", ["Жаттығуларға, іс-шараларға және жеке мақсаттарға арналған әртүрлі көлемдегі залдар — сағаттық жалға алу.", "Компания командалары мен қызметкерлеріне арналған спорт форматтары.", "Кешен аумағындағы адам көп жүретін жарнама орындары."]);
  setText(".rental-cta h2", "Бірге жұмыс істеуге қалай қарайсыз?");
  setText(".rental-cta p", "Бізге info@sanasport.kz мекенжайы арқылы жазыңыз — бірге белсенді әрі салауатты өмірге шабыт беретін жобалар жасай аламыз.");
  setText(".rental-cta .button", "Жалға алуға өтінім қалдыру");

  setText(".news-heading .eyebrow", "ЖАҢАЛЫҚТАР");
  setText(".news-heading h1", "Sana Sport-та не болып жатыр");
  setText(".news-heading p", "Турнирлер, жаңа залдардың ашылуы, акциялар және секцияларға қабылдау.");
  const kazakhNews = [
    ["Sana Sport Grizzlies U17 Қазақстанды Түркиядағы халықаралық турнирде таныстырады!", "2026 жылғы 8 қыркүйек", "2026 жылғы 8–11 қыркүйек аралығында Sana Sport Grizzlies U17 командасы Түркияның Алания қаласында өтетін EVOQ Challenge Cup халықаралық турниріне қатысады.", "2026 жылғы 8–11 қыркүйек аралығында Sana Sport Grizzlies U17 командасы Түркияның Алания қаласында өтетін EVOQ Challenge Cup халықаралық турниріне қатысады. Командаға сенімді ойын мен үлкен жеңістер тілейміз!"],
    ["«Болашақ ойындары» — киберспорт баскетболмен тоғысқанда!", "2026 жылғы 6 қыркүйек", "Sana Sport-та киберспортты, жастарды және нағыз баскетболды біріктірген «Болашақ ойындары» / Hybrid Basketball Cup ерекше турнирі өтті!", "Sana Sport-та киберспортты, жастарды және нағыз баскетболды біріктірген «Болашақ ойындары» / Hybrid Basketball Cup ерекше турнирі өтті! Бұл жарқын матчтар, жаңа таныстықтар және командалық жігерге толы күн болды."],
    ["Sana Sport — үстел теннисіндегі жаңа жеңіс!", "2026 жылғы 6 қыркүйек", "Үстел теннисінен ЦСИЮ №9 чемпионатында Sana Sport тәрбиеленушісі Сердяк На үздік нәтиже көрсетіп, 1-орын иеленді.", "Үстел теннисінен ЦСИЮ №9 чемпионатында Sana Sport тәрбиеленушісі Сердяк На үздік нәтиже көрсетіп, ДЮСШ спортшылары арасында 1-орын иеленді! Чемпионымыз бен жаттықтырушыларды құттықтаймыз."],
  ];
  document.querySelectorAll(".news-card").forEach((card, index) => {
    const translation = kazakhNews[index];
    if (!translation || card.dataset.sheet) return;
    const [title, date, preview, description] = translation;
    card.dataset.newsTitle = title;
    card.dataset.newsDate = date;
    card.dataset.newsText = description;
    card.querySelector("time").textContent = date;
    card.querySelector("h2").textContent = title;
    card.querySelector("p").textContent = preview;
  });
  setTextList(".news-read", Array(3).fill("Жаңалықты оқу"));
  setText(".news-modal__content .button", "Бізбен байланысу");

  setText(".contacts-copy .eyebrow", "БАЙЛАНЫСТАР");
  setText(".contacts-copy h1", "Біз әрдайым байланыстамыз");
  setTextList(".contacts-copy dt", ["МЕКЕНЖАЙ", "ЖҰМЫС УАҚЫТЫ", "ТЕЛЕФОН", "ПОШТА"]);
  setText("#contact-address", "Астана қ., Қажымұқан көшесі, 5");
  setText(".contacts-copy dl > div:nth-child(2) dd", "Дс–Жс, 8:00–23:00, демалыссыз");
  setText(".rental-box h2", "Жалға алу және серіктестік");
  setText(".rental-box p", "Алаңдар мен залдарды жалға алу, корпоративтік ұсыныстар және жарнама орналастыру — info@sanasport.kz поштасына жазыңыз.");
  setText(".rental-box .button", "Жалға алу туралы толығырақ");
  setText(".map-search label", "Картадан мекенжайды табу");
  const mapAddress = document.querySelector("#map-address");
  if (mapAddress) mapAddress.value = "Астана қ., Қажымұқан көшесі, 5";
  setText("#map-search-button", "Табу");
  setText("#map-external", "Яндекс.Карталардан ашу ↗");

  setText(".shop-heading .eyebrow", "SANA SHOP");
  setText(".shop-heading h1", "Sana Sport фирмалық тауарлары");
  setText(".shop-heading p", "Жаттығулар мен күнделікті өмірге арналған киім және аксессуарлар.");
  setTextList(".shop-filter", ["Балалар", "Киім", "Жабдық", "Кәдесыйлар"]);
  setTextList(".shop-group__heading h2", ["Балалар", "Киім", "Жабдық", "Кәдесыйлар"]);
  document.querySelectorAll(".product-card").forEach((card) => {
    card.dataset.product = card.dataset.productKk;
    card.dataset.price = card.dataset.priceKk;
    card.querySelector("h3").textContent = card.dataset.productKk;
    card.querySelector(".product-image img").alt = card.dataset.productKk;
    card.querySelector(".product-info strong").textContent =
      card.dataset.priceKk;
  });
  setText(".shop-modal__content small", "SANA SHOP ТАУАРЫ");
  setText(".shop-modal__content p", "Өлшемді таңдаңыз, тапсырысты растау үшін әкімші сізбен байланысады.");
  const shopSizeLabel = document.querySelector(".shop-modal__content label");
  if (shopSizeLabel?.firstChild) shopSizeLabel.firstChild.nodeValue = "Өлшем";
  setText(".shop-order-button", "Тауарға тапсырыс беру");
  setText(".trainer-modal__content small", "SANA SPORT КОМАНДАСЫ");
  setText(".trainer-modal__content .button", "Бізбен байланысу");
  setText("#shop-delivery-note", "Жеткізу жоқ — тауарларды тек орталықтың өзінен сатып алуға болады.");

  document.querySelectorAll(".contact").forEach((contact) => {
    setText(".contact h2", "Тегін сынақ сабағын алыңыз");
    setText(".contact p", "Байланыс деректеріңізді қалдырыңыз — біз сізге хабарласып, ыңғайлы бағыт пен уақытты таңдаймыз.");
    contact.querySelector('input[type="text"]')?.setAttribute("placeholder", "Аты-жөніңіз");
    contact.querySelector('input[type="tel"]')?.setAttribute("placeholder", "Ата-ананың телефоны");
    const submit = contact.querySelector('button[type="submit"]');
    if (submit) submit.textContent = "Өтінім жіберу";
  });
  const kazakhDirectionCards = [
    ["Футбол", "Командалық ойын, қозғалыс және салауатты әдет.", "Sana Sport-тағы футбол балаларды командалық ойынға баулиды, дағдысын дамытып, белсенді өмір салтын ұната білуге үйретеді."],
    ["Волейбол", "Командалық ойын, үйлесім және қарқынды жаттығу.", "Волейбол балалардың үйлесімін дамытып, командада ойнауды үйретеді және жаттығуды қызықты етеді."],
    ["Баскетбол", "Ептілік, жылдамдық және командалық ойын қуанышы.", "Баскетбол жаттығулары дене белсенділігін қызықты ойынмен ұштастырып, балалардың ептілігін арттырады."],
    ["Джиу-джитсу", "Күш, өзін-өзі бақылау және сенімділік.", "Джиу-джитсу дене күшін дамытып, өзін-өзі бақылауға, құрметке және қорғаныс тәсілдеріне үйретеді."],
    ["Шахмат", "Стратегиялық ойлау мен зейін.", "Шахмат стратегиялық ойлауды дамытып, баланың зейінін шоғырландыруға көмектеседі."],
    ["Үстел теннисі", "Жылдам реакция, дәлдік және үйлесім.", "Үстел теннисі жылдам реакцияны дамытып, қозғалыс үйлесімін жақсартады."],
    ["Бокс", "Дене дайындығы мен тәртіп.", "Бокс дене дайындығын эмоцияны бақылау қабілетімен біріктіріп, балаларды мықты әрі сенімді болуға тәрбиелейді."],
    ["Дзюдо", "Тәртіп, құрмет және мықты мінез.", "Дзюдо дене күшін, тәртіпті және қарсыласқа құрмет сезімін дамытады."],
    ["Каратэ", "Зейін, құрмет және өзін таныту.", "Каратэ балаларға зейінін арттыруға, құрмет көрсетуге және өзін танытуға көмектеседі."],
    ["Муай-тай", "Күш, төзімділік және сенімділік.", "Муай-тай балалардың күшін, төзімділігін және өзіне деген сенімін арттырады."],
    ["Таэквондо", "Икемділік, тәртіп және өзін бақылау.", "Таэквондо икемділікті, тәртіпті және өзін-өзі бақылауды қалыптастырады."],
    ["Робототехника", "Бағдарламалау, инженерия және логика.", "Балалар бағдарламалау мен инженерия негіздерін меңгеріп, логикалық ойлауын және техникалық дағдыларын дамытады."],
    ["Ағылшын тілі", "Сөйлеу тәжірибесі және сенімді қарым-қатынас.", "Бағдарлама балаға ағылшын тілінде еркін сөйлесуге көмектеседі."],
    ["Ұзартылған күн топтары", "Сабаққа көмек және дағдыларды дамыту.", "Бала тәжірибелі педагогпен үй тапсырмасын орындап, өткен тақырыптарды бекітеді."],
    ["Мектепке даярлық", "Сенімді бастау және әлеуетті ашу.", "Бағдарлама баланың қызығушылығы мен қажеттілігін ескере отырып, жан-жақты дамуына бағытталған."],
    ["Қазақ тілі", "Жайлы тәжірибе және еркін қарым-қатынас.", "Қазақ тілін жайлы әрі қызықты ортада меңгергісі келетіндерге арналған."],
    ["ЖИ-инженерия", "Жобалар, технологиялар және жасанды интеллект.", "ЖИ-инженерия жасанды интеллект пен инженерияға байланысты жобаларды құруды қамтиды."],
    ["Сурет салу", "Қиял және өнермен танысу.", "Сурет салу шығармашылық ойлауды, қиялды дамытып, әртүрлі көркемдік тәсілдермен таныстырады."],
    ["Жас аспаз", "Пісіреміз, дәмін татамыз және командада жұмыс істейміз.", "Кішкентай аспаздар қарапайым әрі дәмді тағам дайындап, командамен жұмыс істеу дағдысын дамытады."],
    ["«Еңбек» шеберханасы", "Қол еңбегі, ағаш және шынайы жобалар.", "Шығармашылық сабақ ағашпен жұмыс істеу дағдыларын және түрлі бұйым жасау қабілетін дамытады."],
    ["Домбыра", "Қазақ күйлері, ырғақ және музыкалық есту.", "Домбыра сабақтарында балалар ойнау негіздерін меңгеріп, естуі мен ырғақ сезімін дамытады."],
    ["Фортепиано", "Музыка, есту және сенімді орындау.", "Сабақтарда балалар ойнау негіздерін меңгеріп, ырғақ, есту және сүйемелдеу дағдыларын дамытады."],
    ["Вокал", "Тыныс, дауыс, дикция және әртістік.", "Вокал сабақтарында балалар тыныс алуды, дауысты қоюды, дикция мен артикуляцияны меңгереді."],
    ["Көркем гимнастика", "Икемділік, сымбат, дене қалпы және ырғақ.", "Көркем гимнастика сұлулық пен сымбатты күш және икемділікпен біріктіріп, пластика мен ырғақ сезімін дамытады."],
    ["Хореография", "Би, пластика және музыкалық.", "Сабақтар би арқылы пластиканы, үйлесімділікті, музыкалылықты және әртістікті дамытады."],
  ];
  document.querySelectorAll(".direction-card").forEach((card, index) => {
    const translation = kazakhDirectionCards[index];
    if (!translation || card.dataset.sheet) return;
    const [title, preview, description] = translation;
    card.dataset.name = title;
    card.dataset.description = description;
    card.querySelector("h2").textContent = title;
    card.querySelector("p").textContent = preview;
  });
  const kazakhAgeLabels = {
    "с 3 лет": "3 жастан бастап",
    "с 4 лет": "4 жастан бастап",
    "с 5 лет": "5 жастан бастап",
    "с 6 лет": "6 жастан бастап",
    "с 7 лет": "7 жастан бастап",
    "с 8 лет": "8 жастан бастап",
    "с 11 лет": "11 жастан бастап",
    "Ученики 1–4 классов": "1–4 сынып оқушылары",
  };
  document.querySelectorAll(".direction-card").forEach((card) => {
    const age = kazakhAgeLabels[card.dataset.age] ?? card.dataset.age;
    card.dataset.age = age;
    card.querySelector(".direction-card__image span").textContent = age;
  });
  const modalMeta = document.querySelector(".direction-modal .modal-meta");
  if (modalMeta) modalMeta.textContent = "айына 8 сабақтан бастап";
  document.querySelectorAll('a[href]').forEach((link) => {
    if (link.closest(".languages")) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin === window.location.origin && /\.html$/.test(url.pathname)) {
      url.searchParams.set("lang", "kz");
      const cleanPath = url.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "/");
      link.href = `${cleanPath}${url.search}${url.hash}`;
    }
  });
}

document.querySelectorAll(".languages").forEach((languages) => {
  languages.innerHTML = `<a href="${languageUrl("kz")}" lang="kk"${activeLanguage === "kz" ? " class=\"is-current\"" : ""}>KZ</a> <a href="${languageUrl("ru")}" lang="ru"${activeLanguage === "ru" ? " class=\"is-current\"" : ""}>RU</a>`;
});

function initializeFaq(selector) {
  document.querySelector(`${selector} details[open]`)?.removeAttribute("open");

  document.querySelectorAll(`${selector} details`).forEach((details) => {
  const summary = details.querySelector("summary");
  const answer = details.querySelector("p");
  if (!summary || !answer) return;

  let currentAnimation;
  let currentContentAnimation;

  const finishAnimation = (shouldStayOpen) => {
    currentAnimation?.cancel();
    currentContentAnimation?.cancel();
    currentAnimation = undefined;
    currentContentAnimation = undefined;
    details.open = shouldStayOpen;
    details.style.height = "";
    answer.style.opacity = "";
  };

  summary.addEventListener("click", (event) => {
    event.preventDefault();

    const isClosing = details.dataset.faqClosing === "true";
    if (currentAnimation) finishAnimation(!isClosing);

    const startHeight = details.offsetHeight;
    const shouldOpen = !details.open || isClosing;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const animationOptions = {
      duration: prefersReducedMotion ? 100 : 200,
      easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      fill: "both",
    };
    delete details.dataset.faqClosing;

    if (shouldOpen) {
      answer.style.opacity = "0";
      details.open = true;
    } else {
      details.dataset.faqClosing = "true";
      details.open = false;
    }

    const endHeight = details.offsetHeight;
    details.open = true;
    details.style.height = `${startHeight}px`;

    currentAnimation = details.animate(
      { height: [`${startHeight}px`, `${endHeight}px`] },
      animationOptions,
    );
    currentContentAnimation = answer.animate(
      prefersReducedMotion
        ? { opacity: shouldOpen ? [0, 1] : [1, 0] }
        : {
            opacity: shouldOpen ? [0, 1] : [1, 0],
            transform: shouldOpen
              ? ["translateY(4px)", "translateY(0)"]
              : ["translateY(0)", "translateY(-4px)"],
          },
      animationOptions,
    );

    currentAnimation.onfinish = () => {
      const heightAnimation = currentAnimation;
      const contentAnimation = currentContentAnimation;
      currentAnimation = undefined;
      currentContentAnimation = undefined;
      details.open = shouldOpen;
      details.style.height = "";
      answer.style.opacity = "";
      heightAnimation?.cancel();
      contentAnimation?.cancel();
      delete details.dataset.faqClosing;
    };
  });
  });
}

initializeFaq("#faq");
initializeFaq(".parents-faq");
const defaultContent = {
  heroTitle: "Sana Sport —\nСемейный спортивный центр",
  heroDescription:
    "Более 20 кружков спорта, творчества и образования\nна 10 000 м². Один центр — весь день ребёнка.",
  address: "г. Астана, ул. Кажымукана, 5",
  phone: "+7 (747) 094 72 11",
  heroImage: "images/hero-building.png",
  aboutImage: "images/waitingzone.png",
};

const mobileMenuBackdrop = document.createElement("button");
mobileMenuBackdrop.className = "mobile-menu-backdrop";
mobileMenuBackdrop.type = "button";
mobileMenuBackdrop.setAttribute("aria-label", "Закрыть меню");
document.body.append(mobileMenuBackdrop);
if (!nav.id) nav.id = "main-navigation";
menuToggle.setAttribute("aria-controls", nav.id);

const mobileMenuHeader = document.createElement("div");
mobileMenuHeader.className = "mobile-menu__header";
const mobileMenuLogo = document.querySelector(".header .logo").cloneNode(true);
mobileMenuLogo.classList.add("mobile-menu__logo");
// The menu panel is dark, so it gets the white-lettered logo (the same file as in the footer).
mobileMenuLogo.querySelector("img")?.setAttribute("src", "images/Group 102.png");
const mobileMenuClose = document.createElement("button");
mobileMenuClose.className = "mobile-menu__close";
mobileMenuClose.type = "button";
mobileMenuClose.setAttribute("aria-label", "Закрыть меню");
mobileMenuClose.textContent = "×";
mobileMenuHeader.append(mobileMenuLogo, mobileMenuClose);

const mobileLanguageToggle = document.createElement("button");
mobileLanguageToggle.className = "mobile-menu__language-toggle";
mobileLanguageToggle.type = "button";
mobileLanguageToggle.setAttribute("aria-expanded", "false");
mobileLanguageToggle.innerHTML = `<span class="mobile-menu__language-label"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><ellipse cx="12" cy="12" rx="4" ry="9"></ellipse><path d="M3 12h18M5.2 7.5h13.6M5.2 16.5h13.6"></path></svg><span>Язык</span></span><span class="mobile-menu__language-current">${activeLanguage === "kz" ? "Қазақша" : "Русский"}<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"></path></svg></span>`;

const mobileLanguagePanel = document.createElement("div");
mobileLanguagePanel.className = "mobile-menu__language-panel";
mobileLanguagePanel.hidden = true;
document.querySelectorAll(".topbar .languages a").forEach((languageLink) => {
  const option = languageLink.cloneNode(true);
  option.textContent = option.lang === "kk" ? "Қазақша" : "Русский";
  mobileLanguagePanel.append(option);
});

const mobileMenuLinks = document.createElement("div");
mobileMenuLinks.className = "mobile-menu__links";
Array.from(nav.querySelectorAll(":scope > a")).forEach((link) => {
  mobileMenuLinks.append(link);
});

const mobileMenuAccount = document
  .querySelector(".header__account")
  .cloneNode(true);
mobileMenuAccount.classList.add("mobile-menu__account");

const topbar = document.querySelector(".topbar");
const topbarSpans = Array.from(
  topbar.querySelectorAll(".topbar__inner > span"),
).filter((span) => !span.classList.contains("topbar__dot"));
const mobileMenuContact = document.createElement("div");
mobileMenuContact.className = "mobile-menu__contact";
const topbarPhone = topbar.querySelector('.topbar__right > a[href^="tel:"]');
if (topbarPhone) {
  const phone = topbarPhone.cloneNode(true);
  phone.classList.add("mobile-menu__phone");
  phone.removeAttribute("id");
  phone.setAttribute(
    "aria-label",
    `Позвонить по номеру ${phone.textContent.trim()}`,
  );
  const phoneIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const phoneIconUse = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "use",
  );
  phoneIcon.classList.add("mobile-menu__phone-icon");
  phoneIcon.setAttribute("aria-hidden", "true");
  phoneIconUse.setAttribute("href", "images/social-icons.svg#phone");
  phoneIcon.append(phoneIconUse);
  phone.prepend(phoneIcon);
  mobileMenuContact.append(phone);
}
topbarSpans.forEach((detail) => {
  const row = detail.cloneNode(true);
  row.removeAttribute("id");
  mobileMenuContact.append(row);
});
const mobileMenuSocial = document.createElement("div");
mobileMenuSocial.className = "social";
[
  {
    href: "https://wa.me/77000701036",
    image: "images/whatsapp_mobile.png",
    label: "Написать в WhatsApp",
    network: "whatsapp",
  },
  {
    href: "https://www.instagram.com/sanasportkz/",
    image: "images/instagram_mobile.png",
    label: "Открыть Instagram Sana Sport",
    network: "instagram",
  },
].forEach(({ href, image, label, network }) => {
  const link = document.createElement("a");
  link.className = `social__link social__link--${network}`;
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", label);

  const icon = document.createElement("img");
  icon.src = image;
  icon.alt = "";
  icon.setAttribute("aria-hidden", "true");
  link.append(icon);
  mobileMenuSocial.append(link);
});
mobileMenuContact.append(mobileMenuSocial);

nav.replaceChildren(
  mobileMenuHeader,
  mobileLanguageToggle,
  mobileLanguagePanel,
  mobileMenuLinks,
  mobileMenuAccount,
  mobileMenuContact,
);

const mobileMenuParent = nav.parentElement;
const mobileMenuNextSibling = nav.nextSibling;
function syncMobileMenuLocation() {
  const isMobile = window.matchMedia("(max-width: 700px)").matches;
  if (isMobile && nav.parentElement !== document.body) {
    document.body.append(nav);
  } else if (!isMobile && nav.parentElement === document.body) {
    closeMobileMenu();
    mobileMenuParent.insertBefore(nav, mobileMenuNextSibling);
  }
}
syncMobileMenuLocation();
window.addEventListener("resize", syncMobileMenuLocation);

mobileMenuClose.addEventListener("click", closeMobileMenu);
mobileMenuBackdrop.addEventListener("click", closeMobileMenu);
mobileLanguageToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-language-open");
  mobileLanguagePanel.hidden = !isOpen;
  mobileLanguageToggle.setAttribute("aria-expanded", String(isOpen));
});

function closeMobileMenu() {
  const wasOpen = nav.classList.contains("is-open");
  nav.classList.remove("is-open", "is-language-open");
  mobileMenuBackdrop.classList.remove("is-open");
  document.body.classList.remove("mobile-menu-open");
  mobileLanguagePanel.hidden = true;
  mobileLanguageToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Открыть меню");
  if (wasOpen) menuToggle.focus();
}

menuToggle.addEventListener("click", () => {
  const isOpen = !nav.classList.contains("is-open");
  if (isOpen) nav.classList.add("is-open");
  else closeMobileMenu();
  mobileMenuBackdrop.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("mobile-menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  if (isOpen) mobileMenuClose.focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    closeMobileMenu();
  }
});
document
  .querySelectorAll(".nav a")
  .forEach((link) => link.addEventListener("click", closeMobileMenu));

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelector(".tab.is-active").classList.remove("is-active");
    tab.classList.add("is-active");
  });
});

document.querySelector(".contact form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = document.querySelector(".form-status");
  status.textContent = "Спасибо! Мы свяжемся с вами в ближайшее время.";
  event.currentTarget.reset();
});

const adminPanel = document.querySelector("#admin-panel");
const adminForm = document.querySelector("#admin-form");
const adminStatus = document.querySelector("#admin-status");
if (adminForm) {
  let content = {
    ...defaultContent,
    ...JSON.parse(localStorage.getItem(storageKey) || "{}"),
  };

  function applyContent() {
    // The last line goes in its own span so CSS can keep it on one line.
    const titleLines = content.heroTitle.split("\n");
    const lastTitleLine = titleLines.pop();
    document.querySelector("#hero-title").innerHTML = [
      ...titleLines,
      `<span class="hero-title-line">${lastTitleLine}</span>`,
    ].join(" <br>"); // the space keeps the words apart where the <br> is hidden (phones)
    document.querySelector("#hero-description").innerHTML =
      content.heroDescription
        .replace(/(\d) (\d{3})/g, "$1 $2")
        .replace(/(\d) м²/g, "$1 м²")
        .replace(/\n/g, " <br>");
    document.querySelector("#site-address").textContent = content.address;
    const phone = document.querySelector("#site-phone");
    phone.textContent = content.phone;
    phone.href = `tel:${content.phone.replace(/[^\d+]/g, "")}`;
    const heroImage =
      content.heroImage &&
      !content.heroImage.includes("Hero image placeholder.png")
        ? content.heroImage
        : defaultContent.heroImage;
    document.querySelector(".visual--building img").src = heroImage;
    if (heroImage !== defaultContent.heroImage) {
      document.querySelector(".visual--building source")?.remove();
    }
    const aboutImage = content.aboutImage || defaultContent.aboutImage;
    document.querySelector(".visual--lounge img").src = aboutImage;
  }

  function fillAdminForm() {
    Object.entries(content).forEach(([key, value]) => {
      const field = adminForm.elements[key];
      if (field && field.type !== "file") field.value = value;
    });
  }

  function setAdminOpen(isOpen) {
    adminPanel.classList.toggle("is-open", isOpen);
    adminPanel.setAttribute("aria-hidden", String(!isOpen));
    if (isOpen) fillAdminForm();
  }

  function resizeImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const image = new Image();
        image.onload = () => {
          const scale = Math.min(1, 1600 / image.width, 1200 / image.height);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(image.width * scale);
          canvas.height = Math.round(image.height * scale);
          canvas
            .getContext("2d")
            .drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        image.onerror = reject;
        image.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  document
    .querySelector("#admin-close")
    .addEventListener("click", () => setAdminOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setAdminOpen(false);
    if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "a")
      setAdminOpen(true);
  });

  adminForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(adminForm);
    content.heroTitle = formData.get("heroTitle").trim();
    content.heroDescription = formData.get("heroDescription").trim();
    content.address = formData.get("address").trim();
    content.phone = formData.get("phone").trim();
    for (const imageName of ["heroImage", "aboutImage"]) {
      const file = formData.get(imageName);
      if (file && file.size) content[imageName] = await resizeImage(file);
    }
    localStorage.setItem(storageKey, JSON.stringify(content));
    applyContent();
    adminStatus.textContent = "Изменения сохранены";
    setTimeout(() => {
      adminStatus.textContent = "";
    }, 2500);
  });

  document.querySelectorAll(".admin-remove").forEach((button) => {
    button.addEventListener("click", () => {
      content[button.dataset.image] = "";
      localStorage.setItem(storageKey, JSON.stringify(content));
      applyContent();
      fillAdminForm();
    });
  });

  document.querySelector("#admin-reset").addEventListener("click", () => {
    content = { ...defaultContent };
    localStorage.removeItem(storageKey);
    applyContent();
    fillAdminForm();
    adminStatus.textContent = "Восстановлены исходные данные";
  });

  applyContent();
}

// Numbers are files in images/sana shop; anything with a slash is a full path or link (Google Sheets).
const shopImagePath = (image) =>
  String(image).includes("/") ? image : `images/sana%20shop/${image}.png`;

function renderShopProducts() {
  const shopGrids = document.querySelectorAll("[data-shop-grid]");
  if (!shopGrids.length) return;
  if (!Array.isArray(window.sanaShopProducts)) {
    throw new Error("Sana Shop product data failed to load.");
  }

  const description =
    activeLanguage === "kz"
      ? "Өлшемі, бағасы және бар-жоғын тапсырысты растау кезінде әкімшіден нақтылаңыз."
      : "Размер, цену и наличие уточните у администратора при подтверждении заказа.";

  window.sanaShopProducts.forEach((product) => {
    const grid = document.querySelector(`[data-shop-grid="${product.category}"]`);
    const card = document.createElement("article");
    const imageContainer = document.createElement("div");
    const image = document.createElement("img");
    const info = document.createElement("div");
    const title = document.createElement("h3");
    const footer = document.createElement("div");
    const price = document.createElement("strong");

    card.className = "product-card";
    card.dataset.shopCategory = product.category;
    card.dataset.gallery = (product.gallery || [product.image]).join(",");
    card.dataset.product = product.name;
    card.dataset.productKk = product.kk;
    card.dataset.price = product.price;
    card.dataset.priceKk = product.price;
    card.dataset.hasSize = "false";
    card.dataset.descriptionRu = description;
    card.dataset.descriptionKk =
      "Өлшемі, бағасы және бар-жоғын тапсырысты растау кезінде әкімшіден нақтылаңыз.";
    card.dataset.description =
      activeLanguage === "kz" ? card.dataset.descriptionKk : description;

    imageContainer.className = "product-image";
    image.src = shopImagePath(product.image);
    image.alt = activeLanguage === "kz" ? product.kk : product.name;
    image.loading = "lazy";
    info.className = "product-info";
    title.textContent = activeLanguage === "kz" ? product.kk : product.name;
    footer.append(price);
    price.textContent = product.price;
    info.append(title, footer);
    imageContainer.append(image);
    card.append(imageContainer, info);
    grid.append(card);
  });
}

renderShopProducts();

// Apply the locale after saved editor content has restored the hero copy.
if (activeLanguage === "kz") enableKazakhLanguage();

const directionTabs = document.querySelectorAll(".direction-tab");
const directionCards = document.querySelectorAll(".direction-card");
const directionModal = document.querySelector("#direction-modal");
const directionPriceAmounts = [
  "24 900", "24 900", "24 900", "27 900", "24 900", "29 900",
  "27 900", "27 900", "27 900", "27 900", "27 900", "18 000",
  "24 900", "24 900", "24 900", "24 900", "24 900", "18 000",
  "18 000", "18 000", "18 000", "18 000", "18 000", "20 000",
  "20 000", "20 000", "20 000", "20 000",
];
const directionImagesByName = {
  "Футбол": "directions/футбол.jpg",
  "Волейбол": "directions/волейбол.jpg",
  "Баскетбол": "directions/баскетбол.jpg",
  "Джиу-джитсу": "directions/джиу-джитсу.jpg",
  "Шахматы": "directions/шахмат.jpg",
  "Настольный теннис": "directions/теннис.jpg",
  "Бокс": "directions/бокс.jpg",
  "Дзюдо": "directions/дзюдо.jpg",
  "Карате": "directions/карате.jpg",
  "Муай-тай": "directions/бокс.jpg",
  "Тхэквондо": "directions/тхэквондо.jpg",
  "Английский язык": "directions/англ язык.jpg",
  "Группы продленного дня": "directions/дошколка.jpg",
  "Подготовка к школе": "directions/подготовка к школе.jpg",
  "Казахский язык": "directions/казахский язык.jpg",
  "Рисование": "directions/рисование.jpg",
  "Жас аспаз": "directions/жас аспаз.jpg",
  "Мастерская Еңбек": "directions/енбек.jpg",
  "Домбыра": "directions/домбыра.jpg",
  "Фортепиано": "directions/домбыра.jpg",
  "Вокал": "directions/вокал.jpg",
  "Художественная гимнастика": "directions/афк.jpg",
  "Хореография": "images/dance.png",
  "Ballet": "directions/балет.jpg",
  "Choreo Mix": "images/dance.png",
  "Спортивно-бальные танцы": "directions/спортивно-бальные танцы.jpg",
};

directionCards.forEach((card, index) => {
  if (card.dataset.sheet) return; // cards from Google Sheets carry their own image and price
  card.dataset.image = directionImagesByName[card.dataset.name] ?? card.dataset.image;
  card.dataset.price = directionPriceAmounts[index] ?? "";
});

let openModalCount = 0;

function openModal(modal) {
  if (!modal) return;
  if (!modal.classList.contains("is-open")) openModalCount += 1;
  modal.classList.remove("is-closing");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal(modal) {
  if (!modal || !modal.classList.contains("is-open")) return;

  openModalCount = Math.max(0, openModalCount - 1);
  modal.classList.remove("is-open");
  modal.classList.add("is-closing");
  modal.setAttribute("aria-hidden", "true");
  if (openModalCount === 0) {
    document.body.classList.remove("modal-open");
  }
  modal.addEventListener(
    "transitionend",
    (event) => {
      if (event.target === modal && event.propertyName === "opacity") {
        modal.classList.remove("is-closing");
      }
    },
    { once: true },
  );
}

function revealDirectionCards(cards) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const easing = getComputedStyle(document.documentElement)
    .getPropertyValue("--ease-out")
    .trim();

  cards.forEach((card, index) => {
    card.classList.add("is-revealed");
    card.directionFilterAnimation?.cancel();
    card.directionFilterAnimation = card.animate(
      [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      {
        duration: 160,
        delay: Math.min(index, 3) * 30,
        easing,
      },
    );
  });
}

directionTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    directionTabs.forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");
    const category = tab.dataset.directionFilter;
    directionCards.forEach((card) =>
      card.classList.toggle(
        "is-hidden",
        category !== "all" && card.dataset.category !== category,
      ),
    );
    revealDirectionCards(
      [...directionCards].filter((card) => !card.classList.contains("is-hidden")),
    );
  });
});

const trainerTabs = document.querySelectorAll("[data-trainer-filter]");
const trainerCards = document.querySelectorAll(".trainer-grid article");
const trainerGrid = document.querySelector("#trainer-grid");
const trainerToggle = document.querySelector("#trainer-toggle");
let activeTrainerCategory = "sport";
let areTrainersExpanded = false;

function revealTrainerCards(cards) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const easing = getComputedStyle(document.documentElement)
    .getPropertyValue("--ease-out")
    .trim();

  cards.forEach((card, index) => {
    card.classList.add("is-revealed");
    card.trainerFilterAnimation?.cancel();
    card.trainerFilterAnimation = card.animate(
      [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      {
        duration: 160,
        delay: Math.min(index, 3) * 30,
        easing,
      },
    );
  });
}

function updateTrainerCards(animate = false) {
  if (!trainerGrid || !trainerToggle) return;

  const matchingCards = [...trainerCards].filter((card) =>
    card.dataset.trainerCategory.split(/\s+/).includes(activeTrainerCategory),
  );
  const columns = getComputedStyle(trainerGrid)
    .getPropertyValue("grid-template-columns")
    .trim()
    .split(/\s+/).length;
  const visibleCardCount = columns * 2;

  trainerCards.forEach((card) => {
    const matchIndex = matchingCards.indexOf(card);
    card.classList.toggle("is-hidden", matchIndex === -1);
    card.classList.toggle(
      "is-collapsed",
      matchIndex !== -1 &&
        !areTrainersExpanded &&
        matchIndex >= visibleCardCount,
    );
  });

  trainerToggle.hidden = matchingCards.length <= visibleCardCount;
  trainerToggle.textContent =
    activeLanguage === "kz"
      ? areTrainersExpanded
        ? "Жасыру"
        : "Барлығын көрсету"
      : areTrainersExpanded
        ? "Скрыть"
        : "Показать всех";
  trainerToggle.setAttribute("aria-expanded", String(areTrainersExpanded));

  if (animate) {
    revealTrainerCards(
      areTrainersExpanded
        ? matchingCards
        : matchingCards.slice(0, visibleCardCount),
    );
  }
}

trainerTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeTrainerCategory = tab.dataset.trainerFilter;
    areTrainersExpanded = false;
    trainerTabs.forEach((item) => {
      item.classList.toggle("is-active", item === tab);
      item.setAttribute("aria-selected", String(item === tab));
    });
    updateTrainerCards(true);
  });
});

trainerToggle?.addEventListener("click", () => {
  areTrainersExpanded = !areTrainersExpanded;
  updateTrainerCards(true);
});

updateTrainerCards();
window.addEventListener("resize", () => updateTrainerCards());

const trainerModal = document.querySelector("#trainer-modal");
const trainerLanguageLabels = [
  ["kk", "Қазақша"],
  ["ru", "Русский"],
  ["en", "English"],
];

function renderTrainerLanguages(container, translations) {
  container.replaceChildren();

  trainerLanguageLabels.forEach(([language, label]) => {
    const text = translations?.[language]?.trim();
    if (!text) return;

    const row = document.createElement("p");
    const languageLabel = document.createElement("strong");
    languageLabel.textContent = label;
    const value = document.createElement("span");
    value.textContent = text;
    row.append(languageLabel, value);
    container.append(row);
  });

  return container.childElementCount > 0;
}

function closeTrainerModal() {
  closeModal(trainerModal);
}

function openTrainerCard(card) {
  const photo = card.querySelector(".trainer-photo");
  const modalAvatar = document.querySelector("#trainer-modal-avatar");
  const profile = window.trainerProfiles?.[photo.getAttribute("src").split("/").pop()];
  const roleSection = document.querySelector("#trainer-modal-roles-section");
  const achievementsSection = document.querySelector(
    "#trainer-modal-achievements-section",
  );
  const hasRoles = renderTrainerLanguages(
    document.querySelector("#trainer-modal-roles"),
    profile?.roles,
  );
  const hasAchievements = renderTrainerLanguages(
    document.querySelector("#trainer-modal-achievements"),
    profile?.achievements,
  );

  roleSection.hidden = !hasRoles;
  achievementsSection.hidden = !hasAchievements;
  document.querySelector("#trainer-modal-details").hidden =
    !hasRoles && !hasAchievements;
  document.querySelector("#trainer-modal-name").textContent =
    card.querySelector("h3").textContent.replace(/\s+/g, " ").trim();
  document.querySelector("#trainer-modal-role").textContent =
    card.querySelector("p").textContent;
  modalAvatar.replaceChildren(photo.cloneNode());
  modalAvatar.className = "trainer-modal__avatar";
  openModal(trainerModal);
}

trainerCards.forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.addEventListener("click", () => openTrainerCard(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openTrainerCard(card);
    }
  });
});

document
  .querySelector("#trainer-modal-close")
  ?.addEventListener("click", closeTrainerModal);
trainerModal?.addEventListener("click", (event) => {
  if (event.target === trainerModal) closeTrainerModal();
});

function closeDirectionModal() {
  closeModal(directionModal);
}

function openDirectionCard(card) {
  document.querySelector("#modal-title").textContent = card.dataset.name;
  document.querySelector("#modal-age").textContent = card.dataset.age;
  document.querySelector("#modal-description").textContent =
    card.dataset.description;
  document.querySelector("#modal-price").textContent =
    activeLanguage === "kz"
      ? card.dataset.price
      : `от ${card.dataset.price}`;
  document.querySelector("#modal-price-period").textContent =
    activeLanguage === "kz" ? " / айына" : " / месяц";
  document.querySelector("#modal-image").style.backgroundImage =
    `url("${card.dataset.image}")`;
  openModal(directionModal);
}

directionCards.forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.addEventListener("click", (event) => {
    if (!event.target.closest(".choose-direction")) openDirectionCard(card);
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDirectionCard(card);
    }
  });
  card.querySelector(".choose-direction").addEventListener("click", () => {
    openDirectionCard(card);
  });
});

document
  .querySelector("#modal-close")
  ?.addEventListener("click", closeDirectionModal);
directionModal?.addEventListener("click", (event) => {
  if (event.target === directionModal) closeDirectionModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDirectionModal();
    closeTrainerModal();
  }
});

const shopFilters = document.querySelectorAll(".shop-filter");
const productCards = document.querySelectorAll(".product-card");
const shopModal = document.querySelector("#shop-modal");
const shopModalDescription = document.querySelector(".shop-modal__content p");
const defaultShopModalDescription = shopModalDescription?.textContent ?? "";
shopFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.shopFilter;
    const group = document.getElementById(`shop-group-${category}`);
    if (!group) {
      throw new Error(`Sana Shop category section not found: ${category}`);
    }
    group.scrollIntoView({ behavior: "auto", block: "start" });
  });
});

function closeShopModal() {
  closeModal(shopModal);
}

productCards.forEach((card) => {
  card.addEventListener("click", () => {
    const productImage = card.querySelector(".product-image img");
    const modalImage = document.querySelector("#shop-modal-image");
    const thumbnails = document.querySelector("#shop-modal-thumbnails");
    const galleryImages = card.dataset.gallery.split(",");
    document.querySelector("#shop-modal-title").textContent =
      card.dataset.product;
    document.querySelector("#shop-modal-price").textContent =
      card.dataset.price;
    modalImage.src = productImage.src;
    modalImage.alt = productImage.alt;
    thumbnails.replaceChildren();
    thumbnails.hidden = galleryImages.length < 2;
    galleryImages.forEach((imageNumber, index) => {
      const thumbnailButton = document.createElement("button");
      const thumbnailImage = document.createElement("img");
      const imagePath = shopImagePath(imageNumber);
      thumbnailButton.type = "button";
      thumbnailButton.className = "shop-modal__thumbnail";
      thumbnailButton.setAttribute(
        "aria-label",
        activeLanguage === "kz"
          ? `${index + 1}-суретті көрсету`
          : `Показать фото ${index + 1}`,
      );
      thumbnailButton.setAttribute("aria-pressed", String(index === 0));
      thumbnailImage.src = imagePath;
      thumbnailImage.alt = "";
      thumbnailImage.loading = "lazy";
      thumbnailButton.append(thumbnailImage);
      thumbnailButton.addEventListener("click", () => {
        modalImage.src = imagePath;
        modalImage.alt = productImage.alt;
        thumbnails
          .querySelectorAll(".shop-modal__thumbnail")
          .forEach((button) =>
            button.setAttribute("aria-pressed", String(button === thumbnailButton)),
          );
      });
      thumbnails.append(thumbnailButton);
    });
    const sizeSelect = document.querySelector("#shop-modal-size");
    const sizeLabel = sizeSelect?.closest("label");
    const hasSize = card.dataset.hasSize !== "false";
    if (shopModalDescription) {
      shopModalDescription.textContent =
        card.dataset.description || defaultShopModalDescription;
    }
    if (sizeLabel) sizeLabel.hidden = !hasSize;
    if (!hasSize) {
      sizeSelect.innerHTML = "";
      openModal(shopModal);
      return;
    }
    const sizeHint = activeLanguage === "kz" ? "Өлшемін нақтылау" : "Уточнить размер";
    sizeSelect.innerHTML = `<option>${card.dataset.size}</option><option>${sizeHint}</option>`;
    openModal(shopModal);
  });
});

document
  .querySelector("#shop-modal-close")
  ?.addEventListener("click", closeShopModal);
shopModal?.addEventListener("click", (event) => {
  if (event.target === shopModal) closeShopModal();
});

const newsCards = document.querySelectorAll(".news-card");
const newsModal = document.querySelector("#news-modal");
const newsMonthFilter = document.querySelector("#news-month-filter");
const newsMonthFilterValue = document.querySelector("#news-month-filter-value");
const newsMonthOptions = document.querySelector("#news-month-options");
const newsShowMoreButton = document.querySelector("#news-show-more");
const newsEmptyState = document.querySelector("#news-empty");
const newsDefaultVisibleCount = 5;
let newsExpanded = false;
let selectedNewsMonth = "all";

newsCards.forEach((card) => {
  const dateValue = card.dataset.newsDate || "";
  const normalizedDate = dateValue.includes(" ") ? dateValue.replace(" ", "T") : dateValue;
  const parsedDate = new Date(normalizedDate);
  if (!Number.isNaN(parsedDate.getTime())) {
    const monthKey = `${parsedDate.getFullYear()}-${String(parsedDate.getMonth() + 1).padStart(2, "0")}`;
    card.dataset.newsMonth = monthKey;
  }
});

function formatNewsMonthLabel(monthKey) {
  if (!monthKey) return "";
  const [year, month] = monthKey.split("-").map(Number);
  const date = new Date(year, month - 1, 1);
  return new Intl.DateTimeFormat("ru-RU", {
    month: "long",
    year: "numeric",
  }).format(date);
}

function getFilteredNewsCards() {
  return [...newsCards].filter((card) => {
    if (selectedNewsMonth === "all") return true;
    return card.dataset.newsMonth === selectedNewsMonth;
  });
}

function applyNewsListState() {
  const filteredCards = getFilteredNewsCards();
  const visibleItems = newsExpanded ? filteredCards.length : Math.min(newsDefaultVisibleCount, filteredCards.length);

  newsCards.forEach((card) => {
    card.classList.add("is-hidden");
  });

  filteredCards.forEach((card, index) => {
    const shouldShow = index < visibleItems;
    card.classList.toggle("is-hidden", !shouldShow);
  });

  if (newsEmptyState) {
    newsEmptyState.classList.toggle("is-visible", filteredCards.length === 0);
  }

  if (newsShowMoreButton) {
    const shouldToggle = filteredCards.length > newsDefaultVisibleCount;
    newsShowMoreButton.hidden = !shouldToggle;
    newsShowMoreButton.textContent = newsExpanded ? "Скрыть" : "Показать ещё";
  }
}

if (newsMonthFilter && newsMonthFilterValue && newsMonthOptions) {
  const monthKeys = [...new Set([...newsCards].map((card) => card.dataset.newsMonth).filter(Boolean))].sort().reverse();
  const months = [
    { key: "all", label: "Все месяцы" },
    ...monthKeys.map((key) => ({ key, label: formatNewsMonthLabel(key) })),
  ];

  months.forEach(({ key, label }) => {
    const option = document.createElement("div");
    option.className = "news-filter__option";
    option.id = `news-month-option-${key}`;
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(key === selectedNewsMonth));
    option.tabIndex = -1;
    option.dataset.month = key;
    option.textContent = label;
    newsMonthOptions.append(option);
  });

  function getNewsMonthOptionIndex() {
    return [...newsMonthOptions.querySelectorAll('[role="option"]')].findIndex(
      (option) => option.dataset.month === selectedNewsMonth,
    );
  }

  function focusNewsMonthOption(index) {
    const options = [...newsMonthOptions.querySelectorAll('[role="option"]')];
    if (!options.length) return;
    const boundedIndex = Math.max(0, Math.min(index, options.length - 1));
    options[boundedIndex].focus();
  }

  function closeNewsMonthOptions({ restoreFocus = false } = {}) {
    newsMonthOptions.hidden = true;
    newsMonthFilter.setAttribute("aria-expanded", "false");
    newsMonthFilter.closest(".news-filter").classList.remove("is-open");
    if (restoreFocus) newsMonthFilter.focus();
  }

  function openNewsMonthOptions() {
    newsMonthOptions.hidden = false;
    newsMonthFilter.setAttribute("aria-expanded", "true");
    newsMonthFilter.closest(".news-filter").classList.add("is-open");
    focusNewsMonthOption(getNewsMonthOptionIndex());
  }

  function selectNewsMonth(option) {
    selectedNewsMonth = option.dataset.month;
    newsMonthFilterValue.textContent = option.textContent;
    newsMonthOptions.querySelectorAll('[role="option"]').forEach((item) => {
      item.setAttribute("aria-selected", String(item === option));
    });
    newsExpanded = false;
    closeNewsMonthOptions({ restoreFocus: true });
    applyNewsListState();
  }

  newsMonthFilter.addEventListener("click", () => {
    if (newsMonthOptions.hidden) openNewsMonthOptions();
    else closeNewsMonthOptions();
  });

  newsMonthFilter.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openNewsMonthOptions();
    }
  });

  newsMonthOptions.addEventListener("click", (event) => {
    const option = event.target.closest('[role="option"]');
    if (option) selectNewsMonth(option);
  });

  newsMonthOptions.addEventListener("keydown", (event) => {
    const options = [...newsMonthOptions.querySelectorAll('[role="option"]')];
    const currentIndex = options.indexOf(document.activeElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      focusNewsMonthOption(currentIndex + (event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      focusNewsMonthOption(event.key === "Home" ? 0 : options.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (options[currentIndex]) selectNewsMonth(options[currentIndex]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeNewsMonthOptions({ restoreFocus: true });
    }
  });

  newsMonthOptions.addEventListener("focusout", (event) => {
    if (!newsMonthFilter.closest(".news-filter").contains(event.relatedTarget)) {
      closeNewsMonthOptions();
    }
  });

  document.addEventListener("click", (event) => {
    if (!newsMonthFilter.closest(".news-filter").contains(event.target)) {
      closeNewsMonthOptions();
    }
  });
}

if (newsShowMoreButton) {
  newsShowMoreButton.addEventListener("click", () => {
    const filteredCards = getFilteredNewsCards();
    if (!filteredCards.length) return;
    newsExpanded = !newsExpanded;
    applyNewsListState();
  });
}

applyNewsListState();

function closeNewsModal() {
  closeModal(newsModal);
}

const newsGallery = document.querySelector("#news-modal-image");
let newsSlideCount = 0;

function newsSlideIndex() {
  return Math.round(newsGallery.querySelector(".news-carousel").scrollLeft / newsGallery.clientWidth);
}

function goToNewsSlide(index) {
  const track = newsGallery.querySelector(".news-carousel");
  const target = (index + newsSlideCount) % newsSlideCount;
  track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
}

// Photo carousel on top of the news window: every photo is shown whole on a blurred copy of itself.
function renderNewsGallery(images) {
  newsSlideCount = images.length;
  const slides = images.map((src) => {
    const slide = document.createElement("div");
    slide.className = "news-slide";
    slide.style.setProperty("--news-slide-bg", `url("${src}")`);
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    slide.append(img);
    return slide;
  });
  const track = document.createElement("div");
  track.className = "news-carousel";
  track.append(...slides);
  newsGallery.replaceChildren(track);
  if (images.length < 2) return;

  const dots = document.createElement("div");
  dots.className = "news-carousel__dots";
  images.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Фото ${index + 1}`);
    dot.addEventListener("click", () => goToNewsSlide(index));
    dots.append(dot);
  });
  const arrow = (direction, label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `news-carousel__arrow news-carousel__arrow--${direction > 0 ? "next" : "prev"}`;
    button.setAttribute("aria-label", label);
    button.addEventListener("click", () => goToNewsSlide(newsSlideIndex() + direction));
    return button;
  };
  const markActive = () => {
    const active = newsSlideIndex();
    [...dots.children].forEach((dot, index) => dot.classList.toggle("is-active", index === active));
  };
  track.addEventListener("scroll", markActive, { passive: true });
  newsGallery.append(arrow(-1, "Предыдущее фото"), arrow(1, "Следующее фото"), dots);
  markActive();
}

document.addEventListener("keydown", (event) => {
  if (!newsModal?.classList.contains("is-open") || newsSlideCount < 2) return;
  if (event.key === "ArrowLeft") goToNewsSlide(newsSlideIndex() - 1);
  if (event.key === "ArrowRight") goToNewsSlide(newsSlideIndex() + 1);
});

function openNewsCard(card) {
  const coverImage = card.querySelector(".news-card__image");
  const coverBackground = coverImage ? getComputedStyle(coverImage).backgroundImage : "";
  const coverUrl = (coverBackground.match(/url\("?(.*?)"?\)/) || [])[1];
  const images = (card.dataset.newsImages || "").split("\n").filter(Boolean);
  if (!images.length && (coverUrl || card.dataset.newsImage)) images.push(coverUrl || card.dataset.newsImage);

  document.querySelector("#news-modal-date").textContent =
    card.dataset.newsDate;
  document.querySelector("#news-modal-title").textContent =
    card.dataset.newsTitle;
  document.querySelector("#news-modal-text").textContent =
    card.dataset.newsText;
  renderNewsGallery(images);
  newsModal.querySelector(".news-modal__content").scrollTop = 0;
  openModal(newsModal);
}

newsCards.forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.addEventListener("click", (event) => {
    if (!event.target.closest(".news-read")) openNewsCard(card);
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openNewsCard(card);
    }
  });
  card.querySelector(".news-read").addEventListener("click", () => {
    openNewsCard(card);
  });
});

document
  .querySelector("#news-modal-close")
  ?.addEventListener("click", (event) => {
    event.preventDefault();
    closeNewsModal();
  });
newsModal?.addEventListener("click", (event) => {
  if (event.target === newsModal) closeNewsModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && newsModal?.classList.contains("is-open")) {
    closeNewsModal();
  }
});

const parentArticles = document.querySelectorAll(".parent-article");
const parentModal = document.querySelector("#parent-modal");
const parentImagePaths = [
  "images/parent1.jpg",
  "images/parent2.png",
  "images/parent3.png",
  "images/parent4.png",
  "images/parent5.png",
];

parentArticles.forEach((article, index) => {
  article.dataset.parentImage = parentImagePaths[index] ?? article.dataset.parentImage;
});

function closeParentModal() {
  closeModal(parentModal);
}

parentArticles.forEach((article) => {
  article.addEventListener("click", () => {
    document.querySelector("#parent-modal-title").textContent =
      article.dataset.parentTitle;
    document.querySelector("#parent-modal-text").textContent =
      article.dataset.parentText;
    document.querySelector("#parent-modal-image").style.backgroundImage =
      `url("${article.dataset.parentImage}")`;
    openModal(parentModal);
  });
});

document
  .querySelector("#parent-modal-close")
  ?.addEventListener("click", closeParentModal);
parentModal?.addEventListener("click", (event) => {
  if (event.target === parentModal) closeParentModal();
});

const mapSearchButton = document.querySelector("#map-search-button");
const mapAddressInput = document.querySelector("#map-address");
const contactMap = document.querySelector("#contact-map");
const mapExternal = document.querySelector("#map-external");
const mapStatus = document.querySelector("#map-status");

mapSearchButton?.addEventListener("click", () => {
  const address = mapAddressInput.value.trim();
  if (!address) {
    mapStatus.textContent = "Введите адрес для поиска";
    return;
  }
  const encodedAddress = encodeURIComponent(address);
  contactMap.src = `https://yandex.ru/map-widget/v1/?text=${encodedAddress}&z=16`;
  mapExternal.href = `https://yandex.ru/maps/?text=${encodedAddress}`;
  mapStatus.textContent = "Карта обновлена";
});

(function setupPageTransitions() {
  const duration = 600;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) return;

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");

    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      link.target === "_blank" ||
      link.hasAttribute("download") ||
      link.origin !== window.location.origin ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const destination = new URL(link.href);
    const isSameDocument =
      destination.pathname === window.location.pathname &&
      destination.search === window.location.search;

    if (isSameDocument) return;

    event.preventDefault();
    document.body.classList.add("is-leaving");

    window.setTimeout(() => {
      window.location.assign(destination.href);
    }, duration);
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      document.body.classList.remove("is-leaving");
    }
  });
})();

(function setupScrollReveal() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) return;

  const revealSelector = [
    "main > section:not(.shop-catalog):not(.guests-gallery):not(.hero-shell)",
    "footer.footer",
    ".direction-card",
    ".trainer-grid article",
    ".product-card",
    ".news-card",
    ".parent-article",
    ".tariff-card",
    ".rental-option",
    ".reminder-grid article",
  ].join(",");
  const revealTargets = document.querySelectorAll(revealSelector);

  revealTargets.forEach((element) => {
    element.classList.add("reveal-on-scroll");
  });

  let updateScheduled = false;
  const updateRevealProgress = () => {
    const startLine = window.innerHeight * 0.9;
    const revealDistance = window.innerHeight * 0.5;

    revealTargets.forEach((element) => {
      const distanceFromStart = startLine - element.getBoundingClientRect().top;
      const progress = Math.min(
        1,
        Math.max(0, distanceFromStart / revealDistance),
      );
      element.style.setProperty("--scroll-reveal-progress", progress.toFixed(3));
      element.style.setProperty(
        "--scroll-reveal-offset",
        `${((1 - progress) * 44).toFixed(1)}px`,
      );
    });
  };
  const scheduleRevealUpdate = () => {
    if (updateScheduled) return;
    updateScheduled = true;
    window.requestAnimationFrame(() => {
      updateScheduled = false;
      updateRevealProgress();
    });
  };

  window.addEventListener("scroll", scheduleRevealUpdate, { passive: true });
  window.addEventListener("resize", scheduleRevealUpdate);
  updateRevealProgress();
})();

(function setupHeroScroll() {
  const hero = document.querySelector(".hero-shell");
  if (!hero) return;

  const stage = hero.closest(".hero-scroll-stage");
  const background = hero.querySelector(".visual--building img");
  if (!background) return;
  const texts = [...hero.querySelectorAll('[data-anim="text"]')];
  const cards = [...hero.querySelectorAll(".stat")];
  const hint = hero.querySelector(".hero__scroll-hint");
  const counters = cards
    .map((card) => {
      const element = card.querySelector("[data-count-to]");
      if (!element) return null;

      return {
        card,
        element,
        target: Number(element.dataset.countTo),
        suffix: element.dataset.countSuffix || "",
      };
    })
    .filter(Boolean);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const clamp = (value) => Math.min(1, Math.max(0, value));
  const easeInOut = (value) =>
    value < 0.5
      ? 4 * value ** 3
      : 1 - ((-2 * value + 2) ** 3) / 2;
  const segmentProgress = (progress, start, duration) =>
    easeInOut(clamp((progress - start) / duration));
  const format = (value) =>
    String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  // Phones (<=760px): no scroll scene, the hero plays once by itself when it comes into view.
  // CSS animations do the motion (.hero-shell.is-playing in styles.css) so it stays smooth on phones;
  // only the counters are counted here. Card delays below match the CSS ones.
  if (window.matchMedia("(max-width: 760px)").matches) {
    const CARD_DELAY_MS = 1600;
    const CARD_STAGGER_MS = 150;
    const COUNT_MS = 1800;
    texts.forEach((element, index) => element.style.setProperty("--i", index));
    cards.forEach((card, index) => card.style.setProperty("--i", index));
    counters.forEach(({ element, suffix }) => { element.textContent = `0${suffix}`; });
    hero.classList.add("is-autoplay");
    new IntersectionObserver((entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      hero.classList.add("is-playing");
      const startedAt = performance.now();
      const count = (now) => {
        let running = false;
        counters.forEach(({ card, element, target, suffix }) => {
          const delay = CARD_DELAY_MS + cards.indexOf(card) * CARD_STAGGER_MS;
          const t = clamp((now - startedAt - delay) / COUNT_MS);
          element.textContent = `${format(target * (1 - (1 - t) ** 3))}${suffix}`;
          if (t < 1) running = true;
        });
        if (running) window.requestAnimationFrame(count);
      };
      window.requestAnimationFrame(count);
    }, { threshold: 0.2 }).observe(hero);
    return;
  }

  let updateScheduled = false;
  const scrollProgress = () => {
    const stageTop = stage
      ? stage.getBoundingClientRect().top + window.scrollY
      : hero.getBoundingClientRect().top + window.scrollY;
    const scrollDistance = stage
      ? Math.max(1, stage.offsetHeight - hero.offsetHeight)
      : hero.offsetHeight;
    return clamp((window.scrollY - stageTop) / scrollDistance);
  };
  const renderHero = (progress) => {
    const isNarrow = window.matchMedia("(max-width: 760px)").matches;
    const backgroundStart = isNarrow ? 0.16 : 0.27;
    const backgroundDuration = isNarrow ? 0.68 : 0.7;
    const backgroundProgress = easeInOut(
      clamp((progress - backgroundStart) / backgroundDuration),
    );
    const isMobile = window.matchMedia("(max-width: 700px)").matches;
    let backgroundY;
    let backgroundScale;

    if (backgroundProgress < 0.5) {
      const segment = easeInOut(backgroundProgress * 2);
      backgroundY = isMobile ? -3 + segment : -8 + segment * 8;
      backgroundScale = isMobile ? 1.3 - segment * 0.15 : 1.3;
    } else {
      const segment = easeInOut((backgroundProgress - 0.5) * 2);
      backgroundY = isMobile ? -2 + segment * 2 : 0;
      backgroundScale = isMobile
        ? 1.15 - segment * 0.15
        : 1.3 - segment * 0.3;
    }

    background.style.opacity = String(
      segmentProgress(progress, 0, backgroundStart),
    );
    background.style.transform =
      `translateY(${backgroundY}%) scale(${backgroundScale})`;

    texts.forEach((element, index) => {
      const start =
        (isNarrow ? 0.18 : 0.27) + index * (isNarrow ? 0.045 : 0.05);
      const reveal = segmentProgress(progress, start, isNarrow ? 0.095 : 0.19);
      element.style.opacity = String(reveal);
      element.style.translate = `0 ${(1 - reveal) * 14}px`;
    });

    counters.forEach(({ card, element, target, suffix }, index) => {
      const start = 0.4 + index * (isNarrow ? 0.095 : 0.11); // last counter must finish by progress 1
      const reveal = segmentProgress(progress, start, isNarrow ? 0.06 : 0.1);
      const count = segmentProgress(progress, start, isNarrow ? 0.22 : 0.15);
      card.style.opacity = String(reveal);
      card.style.translate = `0 ${(1 - reveal) * 40}px`;
      element.textContent = `${format(target * count)}${suffix}`;
    });

    const hintProgress = segmentProgress(progress, 0, isNarrow ? 0.12 : 0.22);
    if (hint) {
      hint.style.opacity = String(1 - hintProgress);
      hint.style.visibility = hintProgress === 1 ? "hidden" : "visible";
    }
  };
  // The animation eases towards the scroll position over a few frames instead of jumping with it,
  // so mouse-wheel steps (~100px each) play as one smooth motion.
  let shownProgress = scrollProgress();
  const tick = () => {
    const target = scrollProgress();
    shownProgress += (target - shownProgress) * 0.16;
    if (Math.abs(target - shownProgress) < 0.0004) shownProgress = target;
    renderHero(shownProgress);
    if (shownProgress === target) updateScheduled = false;
    else window.requestAnimationFrame(tick);
  };
  const scheduleUpdate = () => {
    if (updateScheduled) return;
    updateScheduled = true;
    window.requestAnimationFrame(tick);
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  renderHero(shownProgress);
})();

// Bitrix24 CRM form 460 (same form as sanasportt.bitrix24.site/crm_form_v5jyf): leads go straight to the CRM.
// After 8 s without activity the form is embedded in "auto" mode: Bitrix shows it as a centred popup after the delay
// set in the form settings (5 s now), so ~13 s in total. Once per browser session, never over another open window.
(() => {
  const IDLE_MS = 8000;
  const SHOWN_KEY = "sanaLeadPopupShown";
  if (sessionStorage.getItem(SHOWN_KEY)) return;

  const events = ["pointermove", "pointerdown", "keydown", "scroll", "touchstart", "wheel"];
  let timer;
  const restart = () => {
    clearTimeout(timer);
    timer = setTimeout(show, IDLE_MS);
  };
  function show() {
    if (document.querySelector(".is-open")) return restart(); // a modal or the menu is open: wait for the next idle period
    events.forEach((name) => window.removeEventListener(name, restart));
    sessionStorage.setItem(SHOWN_KEY, "1");
    const loader = document.createElement("script");
    loader.dataset.b24Form = "auto/460/432gq6";
    loader.dataset.skipMoving = "true";
    loader.textContent =
      "(function(w,d,u){var s=d.createElement('script');s.async=true;s.src=u+'?'+(Date.now()/180000|0);" +
      "var h=d.getElementsByTagName('script')[0];h.parentNode.insertBefore(s,h);})" +
      "(window,document,'https://cdn-ru.bitrix24.kz/b28031720/crm/form/loader_460.js');";
    document.body.append(loader);
  }
  events.forEach((name) => window.addEventListener(name, restart, { passive: true }));
  restart();
})();
