/**
 * The sample pocket papers: on the homepage, and out of the printer in the bookshop.
 *
 * Every vote here is real and was copied from OpenVote's database on 2026-11-30 and
 * 2026-12-01: the plain-English title, the official title, the tally, the link to the
 * official record and how New York's members voted. OpenVote stores English only, so
 * the other languages are sample translations written for this page.
 */

export type Language = 'en' | 'es' | 'zh' | 'ru' | 'bn' | 'ht' | 'ko' | 'ar' | 'ur' | 'fr' | 'pl';
export type Topic = 'housing' | 'tariffs' | 'health' | 'immigration' | 'education' | 'environment' | 'workers' | 'taxes' | 'veterans';
export type VoteCast = 'yea' | 'nay' | 'notVoting';

type Localized = Record<Language, string>;

export type PaperVote = {
  id: string;
  chamber: 'house' | 'senate';
  /** The day of the vote, as YYYY-MM-DD. */
  date: string;
  /** The title in the official record, which is published in English only. */
  official: string;
  headline: Localized;
  outcome: 'passed' | 'rejected';
  yea: number;
  nay: number;
  /** How the sample reader's own members voted: one representative, or both senators. */
  members: { name: string; vote: VoteCast }[];
  /** The vote in the official record. */
  source: string;
};

/** English, then the ten languages New York City's agencies translate into. Each is named in its own language. */
export const LANGUAGES: { id: Language; label: string; htmlLang: string; locale: string; dir: 'ltr' | 'rtl' }[] = [
  { id: 'en', label: 'English', htmlLang: 'en', locale: 'en-US', dir: 'ltr' },
  { id: 'es', label: 'Español', htmlLang: 'es', locale: 'es-US', dir: 'ltr' },
  { id: 'zh', label: '中文', htmlLang: 'zh-Hans', locale: 'zh-CN', dir: 'ltr' },
  { id: 'ru', label: 'Русский', htmlLang: 'ru', locale: 'ru', dir: 'ltr' },
  { id: 'bn', label: 'বাংলা', htmlLang: 'bn', locale: 'bn', dir: 'ltr' },
  { id: 'ht', label: 'Kreyòl ayisyen', htmlLang: 'ht', locale: 'en-US', dir: 'ltr' },
  { id: 'ko', label: '한국어', htmlLang: 'ko', locale: 'ko', dir: 'ltr' },
  // Arabic is set with Arabic-Indic digits, as in the headlines below.
  { id: 'ar', label: 'العربية', htmlLang: 'ar', locale: 'ar-u-nu-arab', dir: 'rtl' },
  { id: 'ur', label: 'اردو', htmlLang: 'ur', locale: 'ur', dir: 'rtl' },
  { id: 'fr', label: 'Français', htmlLang: 'fr', locale: 'fr', dir: 'ltr' },
  { id: 'pl', label: 'Polski', htmlLang: 'pl', locale: 'pl', dir: 'ltr' },
];

export const TOPICS: { id: Topic; name: Localized }[] = [
  { id: 'housing', name: { en: 'Housing', es: 'Vivienda', zh: '住房', ru: 'Жильё', bn: 'আবাসন', ht: 'Lojman', ko: '주거', ar: 'الإسكان', ur: 'رہائش', fr: 'Logement', pl: 'Mieszkania' } },
  { id: 'tariffs', name: { en: 'Tariffs', es: 'Aranceles', zh: '关税', ru: 'Пошлины', bn: 'শুল্ক', ht: 'Tarif', ko: '관세', ar: 'الرسوم الجمركية', ur: 'محصولات', fr: 'Droits de douane', pl: 'Cła' } },
  { id: 'health', name: { en: 'Health care', es: 'Salud', zh: '医疗', ru: 'Здравоохранение', bn: 'স্বাস্থ্যসেবা', ht: 'Swen sante', ko: '의료', ar: 'الرعاية الصحية', ur: 'صحت', fr: 'Santé', pl: 'Ochrona zdrowia' } },
  { id: 'immigration', name: { en: 'Immigration', es: 'Inmigración', zh: '移民', ru: 'Иммиграция', bn: 'অভিবাসন', ht: 'Imigrasyon', ko: '이민', ar: 'الهجرة', ur: 'امیگریشن', fr: 'Immigration', pl: 'Imigracja' } },
  { id: 'education', name: { en: 'Education', es: 'Educación', zh: '教育', ru: 'Образование', bn: 'শিক্ষা', ht: 'Edikasyon', ko: '교육', ar: 'التعليم', ur: 'تعلیم', fr: 'Éducation', pl: 'Edukacja' } },
  { id: 'environment', name: { en: 'Environment', es: 'Medio ambiente', zh: '环境', ru: 'Экология', bn: 'পরিবেশ', ht: 'Anviwònman', ko: '환경', ar: 'البيئة', ur: 'ماحولیات', fr: 'Environnement', pl: 'Środowisko' } },
  { id: 'workers', name: { en: 'Workers', es: 'Trabajadores', zh: '劳工', ru: 'Труд', bn: 'শ্রমিক', ht: 'Travayè', ko: '노동', ar: 'العمّال', ur: 'مزدور', fr: 'Travail', pl: 'Praca' } },
  { id: 'taxes', name: { en: 'Taxes', es: 'Impuestos', zh: '税收', ru: 'Налоги', bn: 'কর', ht: 'Taks', ko: '세금', ar: 'الضرائب', ur: 'ٹیکس', fr: 'Impôts', pl: 'Podatki' } },
  { id: 'veterans', name: { en: 'Veterans', es: 'Veteranos', zh: '退伍军人', ru: 'Ветераны', bn: 'প্রবীণ সৈনিক', ht: 'Veteran', ko: '재향군인', ar: 'المحاربون القدامى', ur: 'سابق فوجی', fr: 'Anciens combattants', pl: 'Weterani' } },
];

// Arabic and Urdu set "NY-8" apart, so it reads left to right inside right-to-left text.
const NY8 = '⁦NY-8⁩';

export const STRINGS: Record<Language, {
  paperOn: string;
  printedFor: string;
  house: string;
  senate: string;
  passed: string;
  rejected: string;
  representative: string;
  senators: string;
  votes: Record<VoteCast, string>;
  official: string;
  source: string;
  footer: string;
}> = {
  en: {
    paperOn: 'Your pocket paper on',
    printedFor: 'Printed for a reader in NY-8, Brooklyn',
    house: 'House', senate: 'Senate', passed: 'Passed', rejected: 'Rejected',
    representative: 'Your representative', senators: 'Your senators',
    votes: { yea: 'Yea', nay: 'Nay', notVoting: 'Not voting' },
    official: 'Official title', source: 'Source',
    footer: 'Every item cites the official record. No pundits.',
  },
  es: {
    paperOn: 'Tu periódico de bolsillo sobre',
    printedFor: 'Impreso para un lector del distrito NY-8, Brooklyn',
    house: 'Cámara', senate: 'Senado', passed: 'Aprobado', rejected: 'Rechazado',
    representative: 'Tu representante', senators: 'Tus senadores',
    votes: { yea: 'A favor', nay: 'En contra', notVoting: 'No votó' },
    official: 'Título oficial', source: 'Fuente',
    footer: 'Cada nota cita el registro oficial. Sin comentaristas.',
  },
  zh: {
    paperOn: '你的口袋报 · 本期主题',
    printedFor: '为纽约第8选区（布鲁克林）的读者印制',
    house: '众议院', senate: '参议院', passed: '通过', rejected: '未通过',
    representative: '你的众议员', senators: '你的参议员',
    votes: { yea: '赞成', nay: '反对', notVoting: '未投票' },
    official: '官方标题', source: '来源',
    footer: '每条都注明官方记录出处，没有评论员。',
  },
  ru: {
    paperOn: 'Ваша карманная газета на тему',
    printedFor: 'Напечатано для читателя из округа NY-8, Бруклин',
    house: 'Палата представителей', senate: 'Сенат', passed: 'Принято', rejected: 'Отклонено',
    representative: 'Ваш представитель', senators: 'Ваши сенаторы',
    votes: { yea: 'За', nay: 'Против', notVoting: 'Не голосовал(а)' },
    official: 'Официальное название', source: 'Источник',
    footer: 'Каждая заметка ссылается на официальный протокол. Без комментаторов.',
  },
  bn: {
    paperOn: 'আপনার পকেট পত্রিকার বিষয়',
    printedFor: 'NY-8, ব্রুকলিনের একজন পাঠকের জন্য ছাপা',
    house: 'প্রতিনিধি পরিষদ', senate: 'সিনেট', passed: 'পাস হয়েছে', rejected: 'বাতিল হয়েছে',
    representative: 'আপনার প্রতিনিধি', senators: 'আপনার সিনেটররা',
    votes: { yea: 'পক্ষে', nay: 'বিপক্ষে', notVoting: 'ভোট দেননি' },
    official: 'সরকারি শিরোনাম', source: 'সূত্র',
    footer: 'প্রতিটি খবরে সরকারি রেকর্ডের উল্লেখ আছে। কোনো ভাষ্যকার নেই।',
  },
  ht: {
    paperOn: 'Ti jounal pòch ou sou',
    printedFor: 'Enprime pou yon lektè nan NY-8, Brooklyn',
    house: 'Chanm Reprezantan', senate: 'Sena', passed: 'Pase', rejected: 'Rejte',
    representative: 'Reprezantan ou', senators: 'Senatè ou yo',
    votes: { yea: 'Pou', nay: 'Kont', notVoting: 'Pa t vote' },
    official: 'Tit ofisyèl', source: 'Sous',
    footer: 'Chak atik site dosye ofisyèl la. Pa gen kòmantatè.',
  },
  ko: {
    paperOn: '나만의 포켓 신문 · 주제',
    printedFor: '브루클린 NY-8 선거구 독자를 위해 인쇄됨',
    house: '하원', senate: '상원', passed: '가결', rejected: '부결',
    representative: '내 하원의원', senators: '내 상원의원',
    votes: { yea: '찬성', nay: '반대', notVoting: '불참' },
    official: '공식 명칭', source: '출처',
    footer: '모든 기사는 공식 기록을 인용합니다. 논평가는 없습니다.',
  },
  ar: {
    paperOn: 'جريدة الجيب الخاصة بك عن',
    printedFor: `طُبعت لقارئ في دائرة ${NY8}، بروكلين`,
    house: 'مجلس النواب', senate: 'مجلس الشيوخ', passed: 'أُقرّ', rejected: 'رُفض',
    representative: 'نائبك', senators: 'عضوا مجلس الشيوخ عن ولايتك',
    votes: { yea: 'نعم', nay: 'لا', notVoting: 'لم يصوّت' },
    official: 'العنوان الرسمي', source: 'المصدر',
    footer: 'كل خبر يستند إلى السجل الرسمي. بلا معلّقين.',
  },
  ur: {
    paperOn: 'آپ کا جیبی اخبار، موضوع',
    printedFor: `${NY8}، بروکلن کے ایک قاری کے لیے چھاپا گیا`,
    house: 'ایوانِ نمائندگان', senate: 'سینیٹ', passed: 'منظور', rejected: 'مسترد',
    representative: 'آپ کا نمائندہ', senators: 'آپ کے سینیٹرز',
    votes: { yea: 'حق میں', nay: 'مخالفت میں', notVoting: 'ووٹ نہیں دیا' },
    official: 'سرکاری عنوان', source: 'ماخذ',
    footer: 'ہر خبر سرکاری ریکارڈ کا حوالہ دیتی ہے۔ کوئی تبصرہ نگار نہیں۔',
  },
  fr: {
    paperOn: 'Votre journal de poche sur',
    printedFor: 'Imprimé pour un lecteur de NY-8, Brooklyn',
    house: 'Chambre', senate: 'Sénat', passed: 'Adopté', rejected: 'Rejeté',
    representative: 'Votre représentant', senators: 'Vos sénateurs',
    votes: { yea: 'Pour', nay: 'Contre', notVoting: "N'a pas voté" },
    official: 'Titre officiel', source: 'Source',
    footer: 'Chaque article cite le compte rendu officiel. Sans commentateurs.',
  },
  pl: {
    paperOn: 'Twoja gazeta kieszonkowa · temat',
    printedFor: 'Wydrukowano dla czytelnika z okręgu NY-8, Brooklyn',
    house: 'Izba Reprezentantów', senate: 'Senat', passed: 'Przyjęto', rejected: 'Odrzucono',
    representative: 'Twój przedstawiciel', senators: 'Twoi senatorowie',
    votes: { yea: 'Za', nay: 'Przeciw', notVoting: 'Nie głosował(a)' },
    official: 'Tytuł oficjalny', source: 'Źródło',
    footer: 'Każda informacja cytuje oficjalny protokół. Bez komentatorów.',
  },
};

const house = (rollCall: number) => `https://clerk.house.gov/Votes/2026${rollCall}`;
const senate = (vote: string) => `https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_${vote}.htm`;
const jeffries = (vote: VoteCast) => [{ name: 'Jeffries', vote }];
const senators = (schumer: VoteCast, gillibrand: VoteCast) => [{ name: 'Schumer', vote: schumer }, { name: 'Gillibrand', vote: gillibrand }];

/** Three recent votes per topic. The first leads the page; the other two run as briefs. */
export const ISSUES: Record<Topic, PaperVote[]> = {
  housing: [
    {
      id: 'house-224', chamber: 'house', date: '2026-06-23', outcome: 'passed', yea: 358, nay: 32, members: jeffries('yea'), source: house(224),
      official: 'On Motion to Suspend the Rules and Concur in Senate Adt to House Adt to Senate Adt: H.R. 6644',
      headline: {
        en: 'Give final approval to housing supply bill',
        es: 'Dar la aprobación final al proyecto de ley de oferta de vivienda',
        zh: '最终批准住房供应法案',
        ru: 'Окончательно одобрить законопроект о предложении жилья',
        bn: 'আবাসন সরবরাহ বিলের চূড়ান্ত অনুমোদন',
        ht: 'Bay apwobasyon final pou pwojè lwa sou kantite lojman',
        ko: '주택 공급 법안 최종 승인',
        ar: 'إقرار نهائي لمشروع قانون زيادة المعروض من المساكن',
        ur: 'مکانات کی فراہمی کے بل کی حتمی منظوری',
        fr: "Approuver définitivement le projet de loi sur l'offre de logements",
        pl: 'Ostatecznie przyjąć ustawę o podaży mieszkań',
      },
    },
    {
      id: 'senate-142', chamber: 'senate', date: '2026-06-04', outcome: 'rejected', yea: 46, nay: 52, members: senators('yea', 'yea'), source: senate('00142'),
      official: 'Motion to Waive All Applicable Budgetary Discipline Re: Hassan Amdt. No. 5535',
      headline: {
        en: 'Help build 7 million new homes',
        es: 'Ayudar a construir 7 millones de viviendas nuevas',
        zh: '帮助新建700万套住房',
        ru: 'Помочь построить 7 миллионов новых домов',
        bn: '৭০ লাখ নতুন বাড়ি নির্মাণে সহায়তা',
        ht: 'Ede bati 7 milyon nouvo kay',
        ko: '신규 주택 700만 호 건설 지원',
        ar: 'المساعدة في بناء ٧ ملايين منزل جديد',
        ur: '70 لاکھ نئے گھر بنانے میں مدد',
        fr: 'Aider à construire 7 millions de logements neufs',
        pl: 'Pomóc zbudować 7 milionów nowych domów',
      },
    },
    {
      id: 'house-303', chamber: 'house', date: '2026-09-16', outcome: 'passed', yea: 424, nay: 0, members: jeffries('yea'), source: house(303),
      official: 'On Motion to Suspend the Rules and Pass, as Amended: H.R. 4646',
      headline: {
        en: 'Extend whistleblower protections to all HUD contracts',
        es: 'Extender las protecciones para denunciantes a todos los contratos de HUD',
        zh: '将举报人保护扩大到住房和城市发展部的所有合同',
        ru: 'Распространить защиту информаторов на все контракты HUD',
        bn: 'HUD-এর সব চুক্তিতে হুইসেলব্লোয়ার সুরক্ষা সম্প্রসারণ',
        ht: 'Pwolonje pwoteksyon pou moun ki denonse abi yo sou tout kontra HUD',
        ko: '모든 HUD 계약에 내부고발자 보호 확대',
        ar: 'توسيع حماية المبلّغين عن المخالفات لتشمل جميع عقود وزارة الإسكان (HUD)',
        ur: 'HUD کے تمام معاہدوں تک وسل بلوئر کے تحفظ کی توسیع',
        fr: "Étendre la protection des lanceurs d'alerte à tous les contrats du HUD",
        pl: 'Objąć ochroną sygnalistów wszystkie umowy HUD',
      },
    },
  ],
  tariffs: [
    {
      id: 'house-65', chamber: 'house', date: '2026-02-11', outcome: 'passed', yea: 219, nay: 211, members: jeffries('yea'), source: house(65),
      official: 'On Passage: H.J.Res. 72',
      headline: {
        en: 'End emergency behind tariffs on Canadian goods',
        es: 'Poner fin a la emergencia en que se basan los aranceles a productos canadienses',
        zh: '终止对加拿大商品加征关税所依据的紧急状态',
        ru: 'Отменить чрезвычайное положение, на котором основаны пошлины на канадские товары',
        bn: 'কানাডীয় পণ্যে শুল্কের ভিত্তি জরুরি অবস্থার অবসান',
        ht: 'Mete fen ak ijans ki dèyè tarif sou machandiz Kanada yo',
        ko: '캐나다산 제품 관세의 근거인 비상사태 종료',
        ar: 'إنهاء حالة الطوارئ التي تستند إليها الرسوم الجمركية على السلع الكندية',
        ur: 'کینیڈا کی اشیا پر محصولات کی بنیاد بننے والی ہنگامی حالت کا خاتمہ',
        fr: "Mettre fin à l'urgence qui fonde les droits de douane sur les produits canadiens",
        pl: 'Zakończyć stan nadzwyczajny, na którym opierają się cła na towary z Kanady',
      },
    },
    {
      id: 'senate-218', chamber: 'senate', date: '2026-08-03', outcome: 'passed', yea: 89, nay: 4, members: senators('yea', 'yea'), source: senate('00218'),
      official: 'Motion to Invoke Cloture: Motion to Proceed to H.R. 6500',
      headline: {
        en: 'Advance extension of Africa trade deal and customs fees',
        es: 'Avanzar la prórroga del acuerdo comercial con África y de las tasas aduaneras',
        zh: '推进延长对非洲贸易协定和海关收费',
        ru: 'Продвинуть продление торгового соглашения с Африкой и таможенных сборов',
        bn: 'আফ্রিকা বাণিজ্য চুক্তি ও শুল্ক ফি-র মেয়াদ বাড়ানোর প্রস্তাব এগিয়ে নেওয়া',
        ht: 'Fè avanse pwolonjman akò komès ak Afrik ak frè ladwàn yo',
        ko: '아프리카 무역협정 및 관세 수수료 연장안 진행',
        ar: 'المضي في تمديد اتفاقية التجارة مع أفريقيا والرسوم الجمركية',
        ur: 'افریقہ تجارتی معاہدے اور کسٹم فیس میں توسیع کو آگے بڑھانا',
        fr: "Faire avancer la prolongation de l'accord commercial avec l'Afrique et des frais de douane",
        pl: 'Przyspieszyć przedłużenie umowy handlowej z Afryką i opłat celnych',
      },
    },
    {
      id: 'house-15', chamber: 'house', date: '2026-01-13', outcome: 'passed', yea: 345, nay: 45, members: jeffries('yea'), source: house(15),
      official: 'On Motion to Suspend the Rules and Pass, as Amended: H.R. 6504',
      headline: {
        en: 'Extend duty-free trade benefits for Haitian apparel',
        es: 'Prorrogar los beneficios comerciales libres de aranceles para la ropa haitiana',
        zh: '延长海地服装的免关税贸易优惠',
        ru: 'Продлить беспошлинные торговые льготы для одежды из Гаити',
        bn: 'হাইতির পোশাকের শুল্কমুক্ত বাণিজ্য সুবিধার মেয়াদ বৃদ্ধি',
        ht: 'Pwolonje avantaj komès san tarif pou rad ki fèt ann Ayiti',
        ko: '아이티산 의류 무관세 무역 혜택 연장',
        ar: 'تمديد مزايا التجارة المعفاة من الرسوم للملابس الهايتية',
        ur: 'ہیٹی کے ملبوسات کے لیے ڈیوٹی فری تجارتی رعایتوں میں توسیع',
        fr: 'Prolonger les avantages commerciaux en franchise de droits pour les vêtements haïtiens',
        pl: 'Przedłużyć bezcłowe preferencje handlowe dla odzieży z Haiti',
      },
    },
  ],
  health: [
    {
      id: 'senate-101', chamber: 'senate', date: '2026-04-23', outcome: 'rejected', yea: 49, nay: 49, members: senators('yea', 'yea'), source: senate('00101'),
      official: 'Motion to Waive All Applicable Budgetary Discipline Re: Sanders Amdt. No. 5159',
      headline: {
        en: 'Cut prescription drug prices to what Europe and Canada pay',
        es: 'Bajar los precios de los medicamentos recetados a lo que pagan Europa y Canadá',
        zh: '将处方药价格降至欧洲和加拿大的水平',
        ru: 'Снизить цены на рецептурные лекарства до уровня Европы и Канады',
        bn: 'প্রেসক্রিপশন ওষুধের দাম ইউরোপ ও কানাডার সমান পর্যায়ে কমানো',
        ht: 'Bese pri medikaman sou preskripsyon pou yo menm ak sa Ewòp ak Kanada peye',
        ko: '처방약 가격을 유럽·캐나다 수준으로 인하',
        ar: 'خفض أسعار الأدوية الموصوفة إلى ما تدفعه أوروبا وكندا',
        ur: 'نسخے کی دواؤں کی قیمتیں یورپ اور کینیڈا کے برابر لانا',
        fr: "Ramener le prix des médicaments sur ordonnance à ce que paient l'Europe et le Canada",
        pl: 'Obniżyć ceny leków na receptę do poziomu Europy i Kanady',
      },
    },
    {
      id: 'house-327', chamber: 'house', date: '2026-11-19', outcome: 'passed', yea: 401, nay: 0, members: jeffries('yea'), source: house(327),
      official: 'On Motion to Suspend the Rules and Pass: H.R. 4464',
      headline: {
        en: 'Count long-term savings from preventive health in budget estimates',
        es: 'Contar el ahorro a largo plazo de la salud preventiva en las estimaciones presupuestarias',
        zh: '在预算估算中计入预防保健带来的长期节省',
        ru: 'Учитывать долгосрочную экономию от профилактики в бюджетных оценках',
        bn: 'বাজেট হিসাবে প্রতিরোধমূলক স্বাস্থ্যসেবার দীর্ঘমেয়াদি সাশ্রয় গণনা',
        ht: 'Konte ekonomi alontèm swen prevantif yo fè nan estimasyon bidjè yo',
        ko: '예산 추계에 예방 의료의 장기 절감액 반영',
        ar: 'احتساب الوفورات طويلة الأجل من الرعاية الوقائية في تقديرات الميزانية',
        ur: 'بجٹ کے تخمینوں میں احتیاطی صحت سے ہونے والی طویل مدتی بچت کا شمار',
        fr: 'Compter les économies à long terme de la prévention dans les prévisions budgétaires',
        pl: 'Uwzględniać w szacunkach budżetowych długofalowe oszczędności z profilaktyki',
      },
    },
    {
      id: 'house-128', chamber: 'house', date: '2026-04-21', outcome: 'passed', yea: 406, nay: 4, members: jeffries('yea'), source: house(128),
      official: 'On Motion to Suspend the Rules and Pass: H.R. 2493',
      headline: {
        en: 'Renew rural health care grant programs',
        es: 'Renovar los programas de subvenciones para la salud rural',
        zh: '延续农村医疗补助项目',
        ru: 'Продлить программы грантов на здравоохранение в сельской местности',
        bn: 'গ্রামীণ স্বাস্থ্যসেবা অনুদান কর্মসূচির নবায়ন',
        ht: 'Renouvle pwogram sibvansyon pou swen sante nan zòn riral yo',
        ko: '농촌 의료 보조금 프로그램 갱신',
        ar: 'تجديد برامج المنح للرعاية الصحية في المناطق الريفية',
        ur: 'دیہی صحت کی سہولیات کے گرانٹ پروگراموں کی تجدید',
        fr: 'Renouveler les programmes de subventions pour la santé en zone rurale',
        pl: 'Odnowić programy dotacji na opiekę zdrowotną na wsi',
      },
    },
  ],
  immigration: [
    {
      id: 'house-120', chamber: 'house', date: '2026-04-16', outcome: 'passed', yea: 224, nay: 204, members: jeffries('yea'), source: house(120),
      official: 'On Passage: H.R. 1689',
      headline: {
        en: 'Grant temporary protected status to Haitian immigrants',
        es: 'Otorgar el estatus de protección temporal a los inmigrantes haitianos',
        zh: '给予海地移民临时保护身份',
        ru: 'Предоставить временный защищённый статус иммигрантам из Гаити',
        bn: 'হাইতিয়ান অভিবাসীদের অস্থায়ী সুরক্ষিত মর্যাদা প্রদান',
        ht: 'Bay imigran ayisyen yo estati pwoteksyon tanporè (TPS)',
        ko: '아이티 이민자에게 임시보호지위 부여',
        ar: 'منح المهاجرين الهايتيين وضع الحماية المؤقتة',
        ur: 'ہیٹی کے تارکینِ وطن کو عارضی تحفظ کا درجہ دینا',
        fr: 'Accorder le statut de protection temporaire aux immigrés haïtiens',
        pl: 'Przyznać imigrantom z Haiti tymczasowy status ochronny',
      },
    },
    {
      id: 'senate-152', chamber: 'senate', date: '2026-06-05', outcome: 'rejected', yea: 48, nay: 51, members: senators('yea', 'yea'), source: senate('00152'),
      official: 'Motion to Waive All Applicable Budgetary Discipline Re: Durbin Amdt. No. 5806',
      headline: {
        en: 'Protect DACA recipients from deportation and speed up their applications',
        es: 'Proteger de la deportación a los beneficiarios de DACA y agilizar sus solicitudes',
        zh: '保护DACA受益人免遭驱逐并加快其申请处理',
        ru: 'Защитить получателей DACA от депортации и ускорить рассмотрение их заявлений',
        bn: 'DACA প্রাপকদের নির্বাসন থেকে সুরক্ষা ও তাঁদের আবেদন দ্রুত নিষ্পত্তি',
        ht: 'Pwoteje moun ki gen DACA kont depòtasyon epi akselere aplikasyon yo',
        ko: 'DACA 수혜자 추방 방지 및 신청 처리 가속',
        ar: 'حماية المستفيدين من برنامج DACA من الترحيل وتسريع طلباتهم',
        ur: 'DACA کے حامل افراد کو ملک بدری سے تحفظ اور ان کی درخواستوں میں تیزی',
        fr: "Protéger les bénéficiaires du DACA de l'expulsion et accélérer leurs demandes",
        pl: 'Chronić beneficjentów DACA przed deportacją i przyspieszyć ich wnioski',
      },
    },
    {
      id: 'house-214', chamber: 'house', date: '2026-06-09', outcome: 'passed', yea: 214, nay: 212, members: jeffries('nay'), source: house(214),
      official: 'On Passage: S. 2',
      headline: {
        en: 'Pass $70 billion for immigration enforcement and border security',
        es: 'Aprobar 70.000 millones de dólares para el control migratorio y la seguridad fronteriza',
        zh: '通过700亿美元的移民执法和边境安全拨款',
        ru: 'Выделить 70 млрд долларов на иммиграционный контроль и охрану границы',
        bn: 'অভিবাসন আইন প্রয়োগ ও সীমান্ত নিরাপত্তায় ৭,০০০ কোটি ডলার অনুমোদন',
        ht: 'Vote 70 milya dola pou aplikasyon lwa imigrasyon ak sekirite fwontyè',
        ko: '이민 단속·국경 보안에 700억 달러 승인',
        ar: 'إقرار ٧٠ مليار دولار لإنفاذ قوانين الهجرة وأمن الحدود',
        ur: 'امیگریشن قوانین کے نفاذ اور سرحدی سلامتی کے لیے 70 ارب ڈالر کی منظوری',
        fr: "Voter 70 milliards de dollars pour le contrôle de l'immigration et la sécurité des frontières",
        pl: 'Przyjąć 70 mld dolarów na egzekwowanie prawa imigracyjnego i ochronę granic',
      },
    },
  ],
  education: [
    {
      id: 'senate-250', chamber: 'senate', date: '2026-09-29', outcome: 'passed', yea: 77, nay: 22, members: senators('nay', 'nay'), source: senate('00250'),
      official: 'S. 4668, as amended',
      headline: {
        en: 'Pass college athlete pay and protections bill',
        es: 'Aprobar el proyecto de ley de pago y protección para atletas universitarios',
        zh: '通过大学运动员薪酬与保护法案',
        ru: 'Принять законопроект об оплате и защите студентов-спортсменов',
        bn: 'কলেজ ক্রীড়াবিদদের পারিশ্রমিক ও সুরক্ষা বিল পাস',
        ht: 'Vote pwojè lwa sou peman ak pwoteksyon pou atlèt inivèsite yo',
        ko: '대학 운동선수 보수·보호 법안 통과',
        ar: 'إقرار قانون أجور وحماية الرياضيين الجامعيين',
        ur: 'کالج کے کھلاڑیوں کے معاوضے اور تحفظ کا بل منظور',
        fr: 'Adopter la loi sur la rémunération et la protection des athlètes universitaires',
        pl: 'Przyjąć ustawę o wynagrodzeniach i ochronie sportowców akademickich',
      },
    },
    {
      id: 'house-217', chamber: 'house', date: '2026-06-10', outcome: 'passed', yea: 249, nay: 172, members: jeffries('nay'), source: house(217),
      official: 'On Passage: H.R. 7892',
      headline: {
        en: 'Screen student aid applications for identity fraud',
        es: 'Revisar las solicitudes de ayuda estudiantil para detectar robo de identidad',
        zh: '审查学生资助申请以防身份欺诈',
        ru: 'Проверять заявки на студенческую помощь на мошенничество с личными данными',
        bn: 'পরিচয় জালিয়াতি ধরতে শিক্ষার্থী সহায়তার আবেদন যাচাই',
        ht: 'Verifye aplikasyon pou èd etidyan yo pou fwod idantite',
        ko: '학자금 지원 신청의 신원 사기 여부 심사',
        ar: 'فحص طلبات المساعدة الطلابية بحثًا عن انتحال الهوية',
        ur: 'شناختی فراڈ کے لیے طلبہ کی امداد کی درخواستوں کی جانچ',
        fr: "Vérifier les demandes d'aide étudiante pour détecter l'usurpation d'identité",
        pl: 'Sprawdzać wnioski o pomoc dla studentów pod kątem kradzieży tożsamości',
      },
    },
    {
      id: 'house-82', chamber: 'house', date: '2026-03-04', outcome: 'passed', yea: 351, nay: 72, members: jeffries('yea'), source: house(82),
      official: 'On Motion to Suspend the Rules and Pass, as Amended: H.R. 6472',
      headline: {
        en: 'Offer in-state tuition to students from U.S. territories',
        es: 'Ofrecer matrícula estatal a estudiantes de los territorios de EE. UU.',
        zh: '为美国属地学生提供州内学费',
        ru: 'Предоставить льготную плату за обучение студентам с территорий США',
        bn: 'মার্কিন অঞ্চলগুলোর শিক্ষার্থীদের অঙ্গরাজ্যের বাসিন্দাদের হারে টিউশন',
        ht: 'Bay elèv ki soti nan teritwa ameriken yo pri lekòl pou rezidan eta a',
        ko: '미국 속령 출신 학생에게 주민 학비 적용',
        ar: 'منح طلاب الأقاليم الأمريكية رسوم الدراسة المخفّضة للمقيمين',
        ur: 'امریکی علاقوں کے طلبہ کو ریاستی شرح پر ٹیوشن کی پیشکش',
        fr: 'Accorder le tarif résident aux étudiants des territoires américains',
        pl: 'Objąć studentów z terytoriów USA czesnym dla mieszkańców stanu',
      },
    },
  ],
  environment: [
    {
      id: 'house-294', chamber: 'house', date: '2026-09-02', outcome: 'passed', yea: 218, nay: 201, members: jeffries('nay'), source: house(294),
      official: 'On Passage: H.R. 1501',
      headline: {
        en: 'Fast-track environmental reviews for mining projects',
        es: 'Acelerar las evaluaciones ambientales de los proyectos mineros',
        zh: '加快矿业项目的环境审查',
        ru: 'Ускорить экологическую экспертизу горнодобывающих проектов',
        bn: 'খনি প্রকল্পের পরিবেশগত পর্যালোচনা দ্রুততর করা',
        ht: 'Akselere evalyasyon anviwònman pou pwojè min yo',
        ko: '광산 사업 환경 심사 신속 처리',
        ar: 'تسريع المراجعات البيئية لمشاريع التعدين',
        ur: 'کان کنی کے منصوبوں کے ماحولیاتی جائزوں میں تیزی',
        fr: 'Accélérer les études environnementales des projets miniers',
        pl: 'Przyspieszyć oceny środowiskowe projektów górniczych',
      },
    },
    {
      id: 'house-304', chamber: 'house', date: '2026-09-16', outcome: 'passed', yea: 343, nay: 79, members: jeffries('yea'), source: house(304),
      official: 'On Motion to Suspend the Rules and Pass: H.R. 2140',
      headline: {
        en: 'Renew diesel engine emissions reduction grants',
        es: 'Renovar las subvenciones para reducir las emisiones de motores diésel',
        zh: '延续柴油发动机减排补助',
        ru: 'Продлить гранты на снижение выбросов дизельных двигателей',
        bn: 'ডিজেল ইঞ্জিনের নির্গমন কমানোর অনুদান নবায়ন',
        ht: 'Renouvle sibvansyon pou diminye lafimen motè dyezèl',
        ko: '디젤 엔진 배출가스 저감 보조금 갱신',
        ar: 'تجديد منح خفض انبعاثات محركات الديزل',
        ur: 'ڈیزل انجنوں کے اخراج میں کمی کی گرانٹس کی تجدید',
        fr: 'Renouveler les subventions à la réduction des émissions des moteurs diesel',
        pl: 'Odnowić dotacje na ograniczenie emisji z silników diesla',
      },
    },
    {
      id: 'house-136', chamber: 'house', date: '2026-04-22', outcome: 'passed', yea: 220, nay: 198, members: jeffries('nay'), source: house(136),
      official: 'On Passage: H.R. 6387',
      headline: {
        en: 'Discount wildfire smoke in federal air quality rules',
        es: 'No contar el humo de incendios forestales en las normas federales de calidad del aire',
        zh: '在联邦空气质量规则中不计野火烟雾',
        ru: 'Не учитывать дым от лесных пожаров в федеральных нормах качества воздуха',
        bn: 'ফেডারেল বায়ুমান নিয়মে দাবানলের ধোঁয়া হিসাবের বাইরে রাখা',
        ht: 'Pa konte lafimen dife forè nan règ federal sou kalite lè a',
        ko: '연방 대기질 규정에서 산불 연기 제외',
        ar: 'استبعاد دخان حرائق الغابات من قواعد جودة الهواء الفيدرالية',
        ur: 'وفاقی فضائی معیار کے قواعد میں جنگل کی آگ کے دھوئیں کو شمار نہ کرنا',
        fr: "Ne pas compter la fumée des feux de forêt dans les normes fédérales de qualité de l'air",
        pl: 'Pomijać dym z pożarów lasów w federalnych normach jakości powietrza',
      },
    },
  ],
  workers: [
    {
      id: 'house-216', chamber: 'house', date: '2026-06-09', outcome: 'passed', yea: 230, nay: 193, members: jeffries('yea'), source: house(216),
      official: 'On Passage: H.R. 5408',
      headline: {
        en: 'Set deadlines for reaching first union contracts',
        es: 'Fijar plazos para alcanzar los primeros contratos sindicales',
        zh: '为达成首份工会合同设定期限',
        ru: 'Установить сроки заключения первых коллективных договоров',
        bn: 'প্রথম ইউনিয়ন চুক্তিতে পৌঁছানোর সময়সীমা নির্ধারণ',
        ht: 'Fikse dat limit pou rive siyen premye kontra sendika yo',
        ko: '첫 노조 단체협약 체결 시한 설정',
        ar: 'تحديد مهل للتوصل إلى أول عقود نقابية',
        ur: 'یونین کے پہلے معاہدوں تک پہنچنے کی ڈیڈ لائن مقرر کرنا',
        fr: 'Fixer des délais pour conclure les premières conventions collectives',
        pl: 'Wyznaczyć terminy na zawarcie pierwszych układów zbiorowych',
      },
    },
    {
      id: 'house-314', chamber: 'house', date: '2026-09-16', outcome: 'passed', yea: 401, nay: 14, members: jeffries('yea'), source: house(314),
      official: 'On Motion to Suspend the Rules and Pass: S. 2403',
      headline: {
        en: 'Ease valuation rules for employee-owned company stock',
        es: 'Flexibilizar las reglas de valoración de acciones de empresas de propiedad de los empleados',
        zh: '放宽员工持股公司股票的估值规则',
        ru: 'Упростить правила оценки акций компаний, принадлежащих работникам',
        bn: 'কর্মী-মালিকানাধীন কোম্পানির শেয়ার মূল্যায়নের নিয়ম শিথিল',
        ht: 'Fè règ evalyasyon aksyon konpayi travayè yo posede vin pi fasil',
        ko: '종업원 소유 기업 주식의 가치평가 규정 완화',
        ar: 'تخفيف قواعد تقييم أسهم الشركات المملوكة للموظفين',
        ur: 'ملازمین کی ملکیت والی کمپنیوں کے حصص کی قدر کے قواعد میں نرمی',
        fr: "Assouplir l'évaluation des actions des entreprises détenues par leurs salariés",
        pl: 'Złagodzić zasady wyceny akcji spółek pracowniczych',
      },
    },
    {
      id: 'house-19', chamber: 'house', date: '2026-01-13', outcome: 'rejected', yea: 209, nay: 215, members: jeffries('nay'), source: house(19),
      official: 'On Passage: H.R. 2262',
      headline: {
        en: 'Exclude voluntary off-hours training from paid work hours',
        es: 'Excluir la capacitación voluntaria fuera de horario de las horas de trabajo pagadas',
        zh: '将下班后的自愿培训排除在带薪工时之外',
        ru: 'Не засчитывать добровольное обучение в нерабочее время в оплачиваемые часы',
        bn: 'কাজের সময়ের বাইরের স্বেচ্ছামূলক প্রশিক্ষণকে বেতনভুক্ত কর্মঘণ্টা থেকে বাদ দেওয়া',
        ht: 'Pa konte fòmasyon volontè apre lè travay kòm lè travay ki peye',
        ko: '근무시간 외 자발적 교육을 유급 근로시간에서 제외',
        ar: 'استثناء التدريب الطوعي خارج الدوام من ساعات العمل المدفوعة',
        ur: 'ڈیوٹی کے بعد رضاکارانہ تربیت کو تنخواہ والے اوقاتِ کار سے خارج کرنا',
        fr: 'Exclure la formation volontaire hors horaires du temps de travail rémunéré',
        pl: 'Nie wliczać dobrowolnych szkoleń po godzinach do płatnego czasu pracy',
      },
    },
  ],
  taxes: [
    {
      id: 'house-11', chamber: 'house', date: '2026-01-08', outcome: 'passed', yea: 230, nay: 196, members: jeffries('yea'), source: house(11),
      official: 'On Passage: H.R. 1834',
      headline: {
        en: 'Extend enhanced ACA premium tax credits for three years',
        es: 'Prorrogar por tres años los créditos fiscales ampliados para primas de la ACA',
        zh: '将平价医疗法案的加强版保费税收抵免延长三年',
        ru: 'Продлить на три года расширенные налоговые льготы на страховые взносы по ACA',
        bn: 'ACA-র বর্ধিত প্রিমিয়াম ট্যাক্স ক্রেডিট তিন বছরের জন্য বাড়ানো',
        ht: 'Pwolonje kredi taks ranfòse sou prim ACA yo pou twa an',
        ko: 'ACA 보험료 세액공제 확대 3년 연장',
        ar: 'تمديد الإعفاءات الضريبية المعزّزة لأقساط التأمين الصحي لثلاث سنوات',
        ur: 'ACA کے بڑھے ہوئے پریمیم ٹیکس کریڈٹس میں تین سال کی توسیع',
        fr: "Prolonger de trois ans les crédits d'impôt renforcés sur les primes de l'ACA",
        pl: 'Przedłużyć o trzy lata rozszerzone ulgi podatkowe na składki ACA',
      },
    },
    {
      id: 'house-305', chamber: 'house', date: '2026-09-16', outcome: 'passed', yea: 408, nay: 17, members: jeffries('yea'), source: house(305),
      official: 'On Motion to Suspend the Rules and Pass, as Amended: H.R. 9500',
      headline: {
        en: 'Expand tax deductions for fraud and theft victims',
        es: 'Ampliar las deducciones fiscales para víctimas de fraude y robo',
        zh: '扩大对欺诈和盗窃受害者的税收减免',
        ru: 'Расширить налоговые вычеты для жертв мошенничества и краж',
        bn: 'প্রতারণা ও চুরির শিকারদের কর ছাড় বৃদ্ধি',
        ht: 'Ogmante dediksyon taks pou viktim fwod ak vòl',
        ko: '사기·도난 피해자 세금 공제 확대',
        ar: 'توسيع الخصومات الضريبية لضحايا الاحتيال والسرقة',
        ur: 'دھوکا دہی اور چوری کے متاثرین کے لیے ٹیکس کٹوتیوں میں اضافہ',
        fr: 'Élargir les déductions fiscales pour les victimes de fraude et de vol',
        pl: 'Rozszerzyć ulgi podatkowe dla ofiar oszustw i kradzieży',
      },
    },
    {
      id: 'senate-155', chamber: 'senate', date: '2026-06-05', outcome: 'rejected', yea: 46, nay: 53, members: senators('yea', 'yea'), source: senate('00155'),
      official: 'Peters Amdt. No. 5763',
      headline: {
        en: 'Claw back unspent funds from the 2025 tax law',
        es: 'Recuperar los fondos no gastados de la ley fiscal de 2025',
        zh: '收回2025年税法中未动用的资金',
        ru: 'Вернуть неизрасходованные средства по налоговому закону 2025 года',
        bn: '২০২৫ সালের কর আইনের অব্যয়িত অর্থ ফেরত নেওয়া',
        ht: 'Rekipere lajan ki pa t depanse nan lwa taks 2025 la',
        ko: '2025년 세법의 미사용 예산 환수',
        ar: 'استرداد الأموال غير المنفقة من قانون الضرائب لعام ٢٠٢٥',
        ur: '2025 کے ٹیکس قانون کے غیر خرچ شدہ فنڈز کی واپسی',
        fr: 'Récupérer les fonds non dépensés de la loi fiscale de 2025',
        pl: 'Odzyskać niewydane środki z ustawy podatkowej z 2025 roku',
      },
    },
  ],
  veterans: [
    {
      id: 'house-323', chamber: 'house', date: '2026-11-12', outcome: 'passed', yea: 392, nay: 18, members: jeffries('yea'), source: house(323),
      official: 'On Passage: H.R. 2102',
      headline: {
        en: 'Let combat-injured veterans collect full retirement and disability pay',
        es: 'Permitir que los veteranos heridos en combate cobren completas la jubilación y la pensión por discapacidad',
        zh: '允许战斗致伤的退伍军人全额领取退休金和伤残补助',
        ru: 'Разрешить раненным в бою ветеранам получать пенсию и пособие по инвалидности в полном объёме',
        bn: 'যুদ্ধে আহত প্রবীণ সৈনিকদের পূর্ণ অবসর ও প্রতিবন্ধী ভাতা পাওয়ার সুযোগ',
        ht: 'Kite veteran ki blese nan konba yo touche tout pansyon retrèt ak alokasyon andikap yo',
        ko: '전투 부상 재향군인의 퇴직연금·장애수당 전액 수령 허용',
        ar: 'السماح للمحاربين القدامى المصابين في القتال بتقاضي معاش التقاعد وبدل الإعاقة كاملين',
        ur: 'جنگ میں زخمی ہونے والے سابق فوجیوں کو پوری پنشن اور معذوری الاؤنس کی اجازت',
        fr: "Permettre aux anciens combattants blessés au combat de toucher l'intégralité de leur retraite et de leur pension d'invalidité",
        pl: 'Pozwolić weteranom rannym w walce pobierać pełną emeryturę i rentę inwalidzką',
      },
    },
    {
      id: 'house-191', chamber: 'house', date: '2026-05-21', outcome: 'passed', yea: 235, nay: 179, members: jeffries('nay'), source: house(191),
      official: 'On Passage: H.R. 6047',
      headline: {
        en: 'Expand disability and survivor benefits for veterans',
        es: 'Ampliar los beneficios por discapacidad y de sobrevivientes para veteranos',
        zh: '扩大退伍军人的伤残和遗属福利',
        ru: 'Расширить пособия ветеранам по инвалидности и по потере кормильца',
        bn: 'প্রবীণ সৈনিকদের প্রতিবন্ধী ও উত্তরাধিকারী ভাতা সম্প্রসারণ',
        ht: 'Ogmante benefis andikap ak benefis pou fanmi siviv veteran yo',
        ko: '재향군인 장애·유족 급여 확대',
        ar: 'توسيع استحقاقات الإعاقة والورثة للمحاربين القدامى',
        ur: 'سابق فوجیوں کے لیے معذوری اور لواحقین کے فوائد میں توسیع',
        fr: "Étendre les prestations d'invalidité et de survivant des anciens combattants",
        pl: 'Rozszerzyć świadczenia inwalidzkie i rodzinne dla weteranów',
      },
    },
    {
      id: 'house-50', chamber: 'house', date: '2026-02-03', outcome: 'passed', yea: 405, nay: 1, members: jeffries('yea'), source: house(50),
      official: 'On Motion to Suspend the Rules and Pass, as Amended: H.R. 3123',
      headline: {
        en: 'Ensure unpaid pensions reach families of deceased veterans',
        es: 'Garantizar que las pensiones no pagadas lleguen a las familias de veteranos fallecidos',
        zh: '确保已故退伍军人未领取的养老金发放给其家属',
        ru: 'Обеспечить выплату неполученных пенсий семьям умерших ветеранов',
        bn: 'মৃত প্রবীণ সৈনিকদের পরিবারের কাছে বকেয়া পেনশন পৌঁছানো নিশ্চিত করা',
        ht: 'Asire pansyon ki pa t peye yo rive jwenn fanmi veteran ki mouri yo',
        ko: '사망한 재향군인 유족에게 미지급 연금 지급 보장',
        ar: 'ضمان وصول المعاشات غير المدفوعة إلى أسر المحاربين القدامى المتوفين',
        ur: 'وفات پانے والے سابق فوجیوں کے خاندانوں تک بقایا پنشن کی ادائیگی یقینی بنانا',
        fr: 'Garantir que les pensions impayées parviennent aux familles des anciens combattants décédés',
        pl: 'Zapewnić wypłatę zaległych emerytur rodzinom zmarłych weteranów',
      },
    },
  ],
};

export const languageOf = (id: Language) => LANGUAGES.find((language) => language.id === id) ?? LANGUAGES[0];
export const topicOf = (id: Topic) => TOPICS.find((topic) => topic.id === id) ?? TOPICS[0];

// No common date library has Haitian Creole, so its months are spelled out here.
const HAITIAN_MONTHS = ['janvye', 'fevriye', 'mas', 'avril', 'me', 'jen', 'jiyè', 'out', 'septanm', 'oktòb', 'novanm', 'desanm'];

/** The day of a vote, written the way the language writes dates. */
export function formatDate(day: string, language: Language) {
  const date = new Date(`${day}T12:00:00Z`);
  if (language === 'ht') return `${date.getUTCDate()} ${HAITIAN_MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
  return new Intl.DateTimeFormat(languageOf(language).locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(date);
}

/** A vote count, in the language's own digits. */
export function formatCount(count: number, language: Language) {
  return new Intl.NumberFormat(languageOf(language).locale, { useGrouping: false }).format(count);
}

/** Where a vote's record lives, to name the source without a sentence around it. */
export const sourceHost = (url: string) => new URL(url).hostname.replace(/^www\./, '');
