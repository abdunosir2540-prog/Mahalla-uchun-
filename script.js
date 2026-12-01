/**
 * "Mening Mahallam" — Auto-Start Viktorina, Aholi Anketasi,
 * Ko'p tilli interfeys (UZ / RU / EN) va Parol bilan himoyalangan Admin Panel
 */

const CONFIG = {
  ADMIN_PASSWORD: "mahalla2026",
  TELEGRAM_BOT_TOKEN: "",
  TELEGRAM_CHAT_ID: "",
  AUTO_START_DELAY_MS: 280,
  SUBMIT_COOLDOWN_MS: 10000,
  STORAGE_KEY: "mening_mahallam_state_v4",
  TG_CONFIG_KEY: "mening_mahallam_tg_config_v1",
  ADMIN_AUTH_KEY: "mening_mahallam_admin_auth_v1",
  DEFAULT_LANG: "uz"
};

const TRANSLATIONS = {
  uz: {
    pageTitle: "Mening Mahallam — Bandlik va Kasbga Yo'naltirish",
    metaDescription:
      "Mening Mahallam — mahalla aholisi o'rtasida ishsizlikni kamaytirish, kasb-hunar, bo'sh ish o'rinlari va tadbirkorlikka yo'naltirish platformasi.",
    brandName: "Mening Mahallam",
    brandSub: "Bandlik va ko'mak maydoni",
    navProcess: "Jarayon",
    navTracks: "Yo'nalishlar",
    navRoles: "Mas'ullar",
    navFaq: "Savollar",
    openQuizBtn: "Viktorinani ochish",
    heroEyebrow: "Mahalla bandlik dasturi",
    heroTitle: "Har bir mahalladosh uchun aniq kasb, ish yoki daromad yo'li",
    heroLead:
      "Saytga kirishingiz bilan ochiladigan qisqa viktorina orqali holatingiz, qiziqishingiz va tajribangizni aniqlaymiz. Ma'lumotlaringiz mahalla mas'ullariga yuborilib, sizga mos yo'nalish bo'yicha bog'laniladi.",
    heroPrimaryCta: "Viktorinadan o'tish (5 savol)",
    heroSecondaryCta: "To'g'ridan-to'g'ri ma'lumot qoldirish",
    panelEyebrow: "Amaliy tartib",
    panelTitle: "Bir daqiqalik aniqlash, aniq yo'naltirish",
    panelStep1Title: "Holat va maqsadni belgilash",
    panelStep1Desc: "Ish izlash, kasb o'rganish yoki o'z ishini boshlash ehtiyoji aniqlanadi.",
    panelStep2Title: "Aholi ma'lumotlarini qoldirish",
    panelStep2Desc: "Ism, telefon, mahalla manzili va ijtimoiy toifa tartibli kiritiladi.",
    panelStep3Title: "Telegram bot orqali tezkor uzatish",
    panelStep3Desc: "Murojaat mas'ul xodimlarga tushunarli hisobot shaklida yetkaziladi.",
    processEyebrow: "3 qadamda jarayon",
    processTitle: "Ishsizlikni kamaytirishga qaratilgan sodda oqim",
    processDesc:
      "Ortiqcha qog'ozbozliksiz — avval ehtiyoj aniqlanadi, keyin mahalla mas'ullari bilan aniq amaliy qadam belgilanadi.",
    step1Title: "Viktorinadan o'ting",
    step1Desc:
      "5 ta amaliy savolga javob berib, joriy bandlik holatingiz va qaysi sohada ishlash yoki o'qish niyatingiz borligini ko'rsating.",
    step2Title: "Anketani to'ldiring",
    step2Desc:
      "Bog'lanish uchun telefon raqami, mahalla/ko'cha manzili va qisqa izohingizni qoldiring.",
    step3Title: "Yo'nalish bo'yicha bog'laning",
    step3Desc:
      "Ma'lumotlaringiz Telegram bot orqali mas'ullarga tushadi va sizga mos kurs, ish o'rni yoki subsidiya imkoniyati taklif etiladi.",
    tracksEyebrow: "Bandlik yo'nalishlari",
    tracksTitle: "Mahalla aholisi uchun 4 asosiy ko'mak yo'nalishi",
    tracksDesc:
      "Har bir fuqaroning tayyorgarligi va oilaviy sharoitiga qarab mos yechim tanlanadi.",
    track1Tag: "Tezkor ish",
    track1Title: "Bo'sh ish o'rinlariga joylashtirish",
    track1Desc:
      "Mahalla va tuman hududidagi korxonalar, savdo nuqtalari hamda xizmat ko'rsatish obyektlarida mavjud ish o'rinlariga yo'naltirish.",
    track1Cta: "Shu yo'nalish bo'yicha testdan o'tish",
    track2Tag: "Kasb va ko'nikma",
    track2Title: "Kasb-hunar va raqamli kurslar",
    track2Desc:
      "Tajribasi kam yoki yangi sohani o'rganmoqchi bo'lgan yoshlar va fuqarolar uchun amaliy o'quv kurslariga yo'llanma.",
    track2Cta: "Kursga mosligini tekshirish",
    track3Tag: "Tadbirkorlik",
    track3Title: "Subsidiya, mikrokredit va uskuna",
    track3Desc:
      "O'zini-o'zi band qilish, kichik ishlab chiqarish yoki xizmat ko'rsatishni boshlash uchun zarur asbob-uskuna va maslahat yordami.",
    track3Cta: "Imkoniyatni aniqlash",
    track4Tag: "Uyda daromad",
    track4Title: "Kasanachilik va masofaviy ish",
    track4Desc:
      "Uyda turib tikuvchilik, pazandachilik, hunarmandchilik yoki masofaviy xizmatlar orqali barqaror daromad topish yo'llari.",
    track4Cta: "Uyda ishlash yo'lini topish",
    rolesEyebrow: "Mahalla ko'mak tizimi",
    rolesTitle: "Murojaatlar qaysi mas'ullar bilan ishlanadi?",
    rolesDesc:
      "Viktorina natijasi va aholi ma'lumotlari tegishli yo'nalish bo'yicha mahalla darajasida ko'rib chiqiladi.",
    role1Title: "Hokim yordamchisi",
    role1Desc:
      "Tadbirkorlik tashabbuslari, subsidiya, mikrokredit, asbob-uskuna va aholini daromadli mehnatga jalb etish masalalari.",
    role2Title: "Yoshlar yetakchisi",
    role2Desc:
      "Yoshlarni kasb-hunar o'rganish, IT va zamonaviy yo'nalishlar, amaliyot hamda birinchi ish o'rniga yo'naltirish.",
    role3Title: "Xotin-qizlar faoli va bandlik koordinatori",
    role3Desc:
      "Ayollar bandligi, kasanachilik, uyda ishlash imkoniyatlari va bo'sh ish o'rinlari bilan bog'lash jarayonlari.",
    faqEyebrow: "Ko'p beriladigan savollar",
    faqTitle: "Aholini o'ylantiradigan asosiy savollar",
    faq1Q: "Viktorinadan o'tish va ma'lumot qoldirish pullikmi?",
    faq1A:
      "Yo'q, platformadan foydalanish, viktorinadan o'tish va mahalla mas'ullariga murojaat qoldirish mutlaqo bepul.",
    faq2Q: "Oldin ish tajribam yoki maxsus diplomim bo'lmasa-chi?",
    faq2A:
      "Viktorinada tajriba darajangizni ko'rsatasiz. Shunga ko'ra 0 dan o'rgatuvchi kurslar, shogirdlik yoki boshlang'ich ish o'rinlari tavsiya etiladi.",
    faq3Q: "Ma'lumotlarim qayerga va qanday shaklda boradi?",
    faq3A:
      "Siz kiritgan ma'lumotlar va viktorina javoblari mahalla dasturi uchun sozlangan Telegram botga tartibli xabar ko'rinishida yuboriladi.",
    faq4Q: "Viktorinani yopsam, keyin yana qaytadan boshlay olamanmi?",
    faq4A:
      "Ha, sahifadagi istalgan \"Viktorinani ochish\" tugmasi orqali testni qayta ochishingiz va ma'lumotlaringizni yuborishingiz mumkin.",
    bottomCtaTitle: "Bugunoq o'zingizga mos bandlik yo'nalishini aniqlang",
    bottomCtaDesc: "5 ta savolga javob bering va ma'lumotlaringizni mas'ullarga yuboring.",
    bottomCtaBtn: "Viktorinani boshlash",
    footerDesc:
      "Mahalla aholisi o'rtasida ishsizlikni kamaytirish va bandlikka ko'maklashish loyihasi.",
    reopenQuizBtn: "Testni qayta ochish",
    footerNote: "O'zbekiston · Mahalla tizimi",
    adminTriggerBtn: "Admin",
    adminPill: "Admin Panel",
    adminLoginTitle: "Mas'ul xodim (Admin) kirishi",
    adminLoginDesc:
      "Telegram bot tokeni va Chat ID sozlamalarini faqat vakolatli administrator o'zgartira oladi.",
    adminPassLabel: "Admin paroli *",
    adminLoginBtn: "Kirish",
    adminLogoutBtn: "Chiqish",
    adminWrongPass: "Parol noto'g'ri. Qayta urinib ko'ring.",
    tgSectionTitle: "Telegram bot sozlamalari",
    tgSectionDesc:
      "Bot Token va Chat ID ni kiriting, saqlang va sinov xabari yuborib aloqani tekshiring.",
    tgStatusDisconnected: "Ulanmagan",
    tgStatusConnected: "Ulangan",
    tgTokenLabel: "Telegram Bot Token *",
    tgChatIdLabel: "Chat ID (Guruh yoki mas'ul xodim ID raqami) *",
    tgSaveBtn: "Sozlamani saqlash",
    tgTestBtn: "Test xabar yuborish",
    tgClearBtn: "Tozalash",
    tgGuideTitle: "Qisqa yo'riqnoma:",
    tgStep1Desc: "Telegramda @BotFather ga /newbot yuboring va HTTP API tokenni oling.",
    tgStep2Desc: "Mas'ullar guruhiga botni qo'shing va Chat ID raqamini kiriting.",
    tgStep3Desc: "Sozlamani saqlab, \"Test xabar yuborish\" tugmasi bilan tekshiring.",
    tgErrMissingFields: "Iltimos, Bot Token va Chat ID ni kiriting.",
    tgErrInvalidToken: "Bot Token formati noto'g'ri ko'rinadi (masalan: 123456789:ABCdef...).",
    tgSavedMsg: "Telegram sozlamalari saqlandi.",
    tgClearedMsg: "Saqlangan Telegram sozlamalari tozalandi.",
    tgTestingBtn: "Yuborilmoqda...",
    tgTestSuccessMsg: "Test xabar Telegram botga muvaffaqiyatli yuborildi!",
    tgTestFailedMsg: "Test xabar yuborilmadi. Token, Chat ID va bot guruhga qo'shilganini tekshiring.",
    tgTestSampleTitle: "MENING MAHALLAM — TEST ULASH XABARI",
    tgTestSampleBody: "Telegram bot saytga muvaffaqiyatli ulandi. Aholi arizalari va viktorina natijalari shu chatga kelib tushadi.",
    closeQuizAria: "Viktorinani yopish va sahifani ko'rish",
    backBtn: "Orqaga",
    quizTrustNote: "Ma'lumotlar mahalla mas'ullari uchun Telegram botga yuboriladi.",
    stepCounterFmt: "Savol {current} / {total}",
    formStepCounter: "Ma'lumot qoldirish",
    submittedCounter: "Yuborildi",
    recBadge: "Viktorina asosida tavsiya etilgan yo'nalish",
    fullNameLabel: "Ism va familiya *",
    fullNamePlaceholder: "Masalan: Azizbek Karimov",
    phoneLabel: "Telefon raqami *",
    addressLabel: "Mahalla nomi, ko'cha va uy raqami *",
    addressPlaceholder: "Masalan: Bog'ishamol mahallasi, Mustaqillik ko'chasi, 14-uy",
    ageLabel: "Yosh oralig'i *",
    selectPlaceholder: "Tanlang",
    ageOptions: ["16–25 yosh", "26–35 yosh", "36–45 yosh", "46–60 yosh", "60+ yosh"],
    genderLabel: "Jinsi *",
    genderOptions: ["Erkak", "Ayol"],
    socialLabel: "Bandlik yoki ijtimoiy toifa *",
    socialOptions: [
      "Ishsiz fuqaro",
      "Yoshlar daftari",
      "Ayollar daftari",
      "Vaqtincha ishlayman",
      "O'z ishini boshlamoqchi"
    ],
    notesLabel: "Qo'shimcha izoh yoki qaysi ish/kursni xohlashingiz",
    notesPlaceholder: "Masalan: Tikuvchilik kursiga yozilmoqchiman yoki ish vaqti kunduzgi bo'lsin",
    consentText:
      "Ma'lumotlarim mahalla bandlik dasturi doirasida mas'ul xodimlarga Telegram bot orqali yuborilishiga roziman. *",
    submitBtn: "Ma'lumotlarni Telegram botga yuborish",
    submittingBtn: "Telegram botga yuborilmoqda...",
    errFullName: "Ism va familiyani to'liq kiriting (kamida 3 ta belgi).",
    errPhone: "Telefon raqamini to'liq kiriting (masalan: +998 90 123 45 67).",
    errAddress: "Mahalla nomi, ko'cha va uy raqamini kiriting.",
    errAge: "Yosh oralig'ini tanlang.",
    errGender: "Jinsni tanlang.",
    errSocial: "Bandlik yoki ijtimoiy toifani tanlang.",
    errConsent: "Ma'lumotlarni yuborishga rozilik belgisini qo'ying.",
    errCooldown: "Ma'lumot yaqinda yuborildi. Iltimos, biroz kutib yana urinib ko'ring.",
    errBotConfig:
      "Tizim hali Telegram botga ulanmagan. Iltimos, mahalla administratori bilan bog'laning.",
    errSendFailed:
      "Xabar yuborishda xatolik yuz berdi. Internet aloqasini tekshirib, qayta urinib ko'ring.",
    successTitle: "Murojaatingiz muvaffaqiyatli yuborildi",
    successBodyPrefix: "Hurmatli",
    successBodyMid:
      ", sizning viktorina javoblaringiz va aholi anketangiz Telegram bot orqali mahalla mas'ullariga yetkazildi. Tavsiya etilgan yo'nalish:",
    successBodySuffix:
      "Tez orada ko'rsatilgan telefon raqami orqali bog'lanishadi.",
    toLandingBtn: "Landing sahifani ko'rish",
    anotherPersonBtn: "Yana bir mahalladosh uchun to'ldirish",
    notProvided: "Kiritilmagan",
    tgHeader: "MENING MAHALLAM — YANGI MUROJAAT",
    tgResident: "Aholi vakili",
    tgPhone: "Telefon",
    tgAddress: "Manzil",
    tgAge: "Yosh oralig'i",
    tgGender: "Jinsi",
    tgCategory: "Toifa",
    tgQuizSection: "VIKTORINA JAVOBLARI",
    tgQ1: "Joriy holat",
    tgQ2: "Asosiy maqsad",
    tgQ3: "Qiziqish sohasi",
    tgQ4: "Tajriba darajasi",
    tgQ5: "Kerakli yordam",
    tgRecommended: "Tavsiya etilgan yo'nalish",
    tgNotes: "Qo'shimcha izoh",
    tgTime: "Yuborilgan vaqt",
    questions: [
      {
        step: 1,
        key: "employmentStatus",
        question: "Hozirgi bandlik holatingiz qanday?",
        subtitle: "Mahalla ko'magini aniq yo'naltirish uchun joriy holatingizni tanlang.",
        options: [
          { id: "a", label: "Ishsizman — doimiy ish izlayapman", hint: "Hozir rasmiy yoki doimiy daromad manbaiga muhtojman", categoryTag: "job" },
          { id: "b", label: "Vaqtincha yoki mavsumiy ishlayman", hint: "Barqaror ish o'rni yoki qo'shimcha imkoniyat kerak", categoryTag: "job" },
          { id: "c", label: "Talaba, o'quvchi yoki uydaman", hint: "Qulay vaqtda yoki uyda daromad topishni xohlayman", categoryTag: "remote" },
          { id: "d", label: "O'z ishimni yoki kichik biznesimni boshlamoqchiman", hint: "Tadbirkorlik, uskuna yoki maslahat yordami izlayapman", categoryTag: "business" }
        ]
      },
      {
        step: 2,
        key: "primaryGoal",
        question: "Yaqin 1–3 oydagi asosiy maqsadingiz nima?",
        subtitle: "Sizga eng tez va amaliy foyda beradigan yo'nalishni belgilang.",
        options: [
          { id: "a", label: "Tezroq tayyor ish o'rniga joylashish", hint: "Mavjud vakansiya yoki ish beruvchi bilan bog'lanish", categoryTag: "job" },
          { id: "b", label: "Bepul kasb-hunar yoki zamonaviy ko'nikma o'rganish", hint: "O'quv kursida qatnashib yangi hunar egallash", categoryTag: "course" },
          { id: "c", label: "Uyda turib daromad topish", hint: "Kasanachilik, hunarmandchilik yoki masofaviy ish", categoryTag: "remote" },
          { id: "d", label: "Subsidiya yoki kredit olib shaxsiy ish boshlash", hint: "O'zini-o'zi band qilish va kichik biznesni yo'lga qo'yish", categoryTag: "business" }
        ]
      },
      {
        step: 3,
        key: "interestField",
        question: "Qaysi soha sizga yaqinroq va qiziqarliroq?",
        subtitle: "Qobiliyatingiz yoki ishlash istagingizga mos sohani tanlang.",
        options: [
          { id: "a", label: "IT, kompyuter savodxonligi va raqamli xizmatlar", hint: "Kompyuter, dizayn, SMM, ofis dasturlari va onlayn xizmat", categoryTag: "course" },
          { id: "b", label: "Tikuvchilik, pazandachilik va hunarmandchilik", hint: "Uy sharoitida yoki ustaxonada mahsulot tayyorlash", categoryTag: "remote" },
          { id: "c", label: "Qurilish, ishlab chiqarish va texnik xizmat", hint: "Amaliy usta, montaj, ishlab chiqarish va servis ishlari", categoryTag: "job" },
          { id: "d", label: "Savdo, xizmat ko'rsatish yoki qishloq xo'jaligi", hint: "Do'kon, xizmat nuqtasi, tomorqa yoki kichik xo'jalik", categoryTag: "business" }
        ]
      },
      {
        step: 4,
        key: "experienceLevel",
        question: "Tajriba va tayyorgarlik darajangiz qanday?",
        subtitle: "Sizga mos kurs yoki ish darajasini to'g'ri tanlash uchun.",
        options: [
          { id: "a", label: "Tajribam yo'q — 0 dan o'rganishga tayyorman", hint: "Boshlang'ich o'quv kursi yoki ustoz-shogird ma'qul", categoryTag: "course" },
          { id: "b", label: "Boshlang'ich tushuncha yoki biroz tajribam bor", hint: "Ozroq ko'nikma bor, amaliyot va ish o'rni kerak", categoryTag: "job" },
          { id: "c", label: "Malakali mutaxassis yoki ustaman", hint: "Tayyor ish o'rni, buyurtma yoki uskuna yordami kerak", categoryTag: "business" }
        ]
      },
      {
        step: 5,
        key: "supportFormat",
        question: "Mahalla mas'ullaridan qanday amaliy yordam kutasiz?",
        subtitle: "So'nggi savol — shundan keyin tavsiya va ma'lumot formasi ochiladi.",
        options: [
          { id: "a", label: "Mahalla yoki tuman hududidan bo'sh ish o'rni", hint: "Ish beruvchilar bilan bog'lanish va suhbatga kirish", categoryTag: "job" },
          { id: "b", label: "Kasb-hunar yoki o'quv markaziga yo'llanma", hint: "Ro'yxatga olinish va o'qishni boshlash tartibi", categoryTag: "course" },
          { id: "c", label: "Subsidiya, mikrokredit yoki uskuna maslahati", hint: "Hujjatlar, yo'nalishlar va amaliy ko'mak bo'yicha yo'riqnoma", categoryTag: "business" },
          { id: "d", label: "Uyda ishlash va daromad topish bo'yicha yo'nalish", hint: "Kasanachilik yoki masofaviy ish imkoniyatlari", categoryTag: "remote" }
        ]
      }
    ],
    tracks: {
      job: {
        title: "Tezkor bo'sh ish o'rinlariga joylashtirish",
        description: "Javoblaringizga ko'ra sizga mavjud ish o'rinlari va ish beruvchilar bilan tezkor bog'lanish yo'nalishi mos keladi."
      },
      course: {
        title: "Bepul kasb-hunar va zamonaviy ko'nikmalar kursi",
        description: "Yangi kasb yoki kompyuter/raqamli ko'nikmalarni o'rganib, keyin daromadli ishga kirish yo'nalishi sizga eng mos keladi."
      },
      business: {
        title: "Tadbirkorlik, subsidiya va kichik biznes ko'magi",
        description: "O'zini-o'zi band qilish, asbob-uskuna/subsidiya maslahati va tadbirkorlikni boshlash yo'nalishi sizga mos."
      },
      remote: {
        title: "Uyda daromad topish va kasanachilik",
        description: "Uydan turib ishlash, hunarmandchilik, tikuvchilik yoki masofaviy xizmatlar orqali daromad topish yo'nalishi tavsiya etiladi."
      }
    }
  },

  ru: {
    pageTitle: "Мой Махалля — Занятость и Профориентация",
    metaDescription:
      "Мой Махалля — платформа содействия занятости, снижения безработицы, обучения профессиям и поддержки предпринимательства в махалле.",
    brandName: "Мой Махалля",
    brandSub: "Занятость и поддержка",
    navProcess: "Процесс",
    navTracks: "Направления",
    navRoles: "Ответственные",
    navFaq: "Вопросы",
    openQuizBtn: "Открыть тест",
    heroEyebrow: "Программа занятости махалли",
    heroTitle: "Чёткий путь к профессии, работе или доходу для каждого жителя",
    heroLead:
      "Короткий тест запускается сразу при входе на сайт и помогает определить ваш статус, интересы и опыт. Данные передаются ответственным лицам махалли для подбора подходящего решения.",
    heroPrimaryCta: "Пройти тест (5 вопросов)",
    heroSecondaryCta: "Оставить данные напрямую",
    panelEyebrow: "Порядок действий",
    panelTitle: "Одна минута на оценку — точный маршрут",
    panelStep1Title: "Определение статуса и цели",
    panelStep1Desc: "Фиксируется потребность в поиске работы, обучении или запуске своего дела.",
    panelStep2Title: "Заполнение анкеты жителя",
    panelStep2Desc: "Указываются имя, телефон, адрес в махалле и социальная категория.",
    panelStep3Title: "Быстрая передача в Telegram-бот",
    panelStep3Desc: "Обращение поступает ответственным специалистам в структурированном виде.",
    processEyebrow: "Процесс в 3 шага",
    processTitle: "Простой маршрут снижения безработицы",
    processDesc:
      "Без лишней бюрократии: сначала определяем запрос, затем вместе с ответственными махалли подбираем практический шаг.",
    step1Title: "Пройдите тест",
    step1Desc: "Ответьте на 5 практических вопросов о текущем положении и сфере, в которой хотите работать или учиться.",
    step2Title: "Заполните анкету",
    step2Desc: "Оставьте телефон для связи, адрес махалли/улицы и краткий комментарий.",
    step3Title: "Получите обратную связь",
    step3Desc: "Данные уходят в Telegram-бот ответственным лицам, после чего вам предложат курс, вакансию или субсидию.",
    tracksEyebrow: "Направления занятости",
    tracksTitle: "4 основных направления помощи жителям махалли",
    tracksDesc: "Решение подбирается с учётом подготовки и жизненных обстоятельств каждого человека.",
    track1Tag: "Быстрый выход на работу",
    track1Title: "Трудоустройство на вакансии",
    track1Desc: "Подбор открытых рабочих мест на предприятиях, в торговле и сфере услуг махалли и района.",
    track1Cta: "Пройти тест по этому направлению",
    track2Tag: "Профессия и навыки",
    track2Title: "Профессиональные и цифровые курсы",
    track2Desc: "Направление на практическое обучение для тех, кто хочет освоить новую специальность или компьютерные навыки.",
    track2Cta: "Проверить подбор курса",
    track3Tag: "Предпринимательство",
    track3Title: "Субсидии, микрокредиты и оборудование",
    track3Desc: "Консультации и поддержка для самозанятости, запуска мастерской, торговли или небольшого дела.",
    track3Cta: "Оценить возможности",
    track4Tag: "Доход из дома",
    track4Title: "Надомный труд и удалённая работа",
    track4Desc: "Возможности стабильного заработка на дому: шитьё, кулинария, ремёсла или удалённые услуги.",
    track4Cta: "Подобрать формат работы дома",
    rolesEyebrow: "Команда поддержки махалли",
    rolesTitle: "Кто работает с обращениями жителей?",
    rolesDesc: "Результаты теста и анкеты рассматриваются на уровне махалли по профилю запроса.",
    role1Title: "Помощник хокима",
    role1Desc: "Предпринимательские инициативы, субсидии, микрокредиты, оборудование и вовлечение в доходный труд.",
    role2Title: "Лидер молодёжи",
    role2Desc: "Обучение молодёжи профессиям, IT и современным направлениям, стажировки и первая работа.",
    role3Title: "Женский активист и координатор занятости",
    role3Desc: "Занятость женщин, надомный труд, работа на дому и подбор актуальных вакансий.",
    faqEyebrow: "Частые вопросы",
    faqTitle: "Главные вопросы жителей махалли",
    faq1Q: "Участие в тесте и отправка анкеты платные?",
    faq1A: "Нет, прохождение теста и передача обращения ответственным лицам махалли полностью бесплатны.",
    faq2Q: "Что если у меня нет опыта работы или диплома?",
    faq2A: "В тесте вы указываете уровень подготовки. По итогам подбираются курсы с нуля, ученичество или стартовые позиции.",
    faq3Q: "Куда и в каком виде попадают мои данные?",
    faq3A: "Ответы на тест и данные анкеты отправляются в настроенный Telegram-бот программы содействия занятости.",
    faq4Q: "Можно ли снова открыть тест после закрытия?",
    faq4A: "Да, нажмите любую кнопку открытия теста на странице, чтобы пройти его заново или отправить данные.",
    bottomCtaTitle: "Определите подходящее направление занятости уже сегодня",
    bottomCtaDesc: "Ответьте на 5 вопросов и отправьте данные ответственным специалистам.",
    bottomCtaBtn: "Начать тест",
    footerDesc: "Проект содействия занятости и снижения безработицы среди жителей махалли.",
    reopenQuizBtn: "Открыть тест снова",
    footerNote: "Узбекистан · Система махалли",
    adminTriggerBtn: "Админ",
    adminPill: "Админ-панель",
    adminLoginTitle: "Вход для администратора",
    adminLoginDesc: "Настройки Telegram-бота и Chat ID доступны только уполномоченному сотруднику.",
    adminPassLabel: "Пароль администратора *",
    adminLoginBtn: "Войти",
    adminLogoutBtn: "Выйти",
    adminWrongPass: "Неверный пароль. Попробуйте снова.",
    tgSectionTitle: "Настройки Telegram-бота",
    tgSectionDesc: "Укажите Bot Token и Chat ID, сохраните и отправьте тестовое сообщение.",
    tgStatusDisconnected: "Не подключено",
    tgStatusConnected: "Подключено",
    tgTokenLabel: "Telegram Bot Token *",
    tgChatIdLabel: "Chat ID (ID группы или ответственного лица) *",
    tgSaveBtn: "Сохранить настройки",
    tgTestBtn: "Отправить тест-сообщение",
    tgClearBtn: "Очистить",
    tgGuideTitle: "Краткая инструкция:",
    tgStep1Desc: "Отправьте /newbot в @BotFather и скопируйте HTTP API токен.",
    tgStep2Desc: "Добавьте бота в группу ответственных и укажите Chat ID.",
    tgStep3Desc: "Сохраните настройки и проверьте кнопкой «Отправить тест-сообщение».",
    tgErrMissingFields: "Введите Bot Token и Chat ID.",
    tgErrInvalidToken: "Формат Bot Token выглядит некорректным (например: 123456789:ABCdef...).",
    tgSavedMsg: "Настройки Telegram сохранены.",
    tgClearedMsg: "Сохранённые настройки Telegram очищены.",
    tgTestingBtn: "Отправка...",
    tgTestSuccessMsg: "Тестовое сообщение успешно отправлено в Telegram-бот!",
    tgTestFailedMsg: "Не удалось отправить тестовое сообщение. Проверьте Token, Chat ID и права бота.",
    tgTestSampleTitle: "МОЙ МАХАЛЛЯ — ТЕСТ ПОДКЛЮЧЕНИЯ",
    tgTestSampleBody: "Telegram-бот успешно подключён к сайту. Заявки жителей и результаты теста будут поступать в этот чат.",
    closeQuizAria: "Закрыть тест и перейти на страницу",
    backBtn: "Назад",
    quizTrustNote: "Данные отправляются в Telegram-бот ответственным лицам махалли.",
    stepCounterFmt: "Вопрос {current} / {total}",
    formStepCounter: "Анкета жителя",
    submittedCounter: "Отправлено",
    recBadge: "Рекомендуемое направление по итогам теста",
    fullNameLabel: "Имя и фамилия *",
    fullNamePlaceholder: "Например: Азизбек Каримов",
    phoneLabel: "Номер телефона *",
    addressLabel: "Махалля, улица и номер дома *",
    addressPlaceholder: "Например: махалля Богишамол, ул. Мустакиллик, д. 14",
    ageLabel: "Возрастная группа *",
    selectPlaceholder: "Выберите",
    ageOptions: ["16–25 лет", "26–35 лет", "36–45 лет", "46–60 лет", "60+ лет"],
    genderLabel: "Пол *",
    genderOptions: ["Мужской", "Женский"],
    socialLabel: "Статус занятости или категория *",
    socialOptions: ["Незанятый гражданин", "Молодёжная тетрадь", "Женская тетрадь", "Временная занятость", "Хочу начать своё дело"],
    notesLabel: "Дополнительный комментарий или желаемая работа/курс",
    notesPlaceholder: "Например: хочу на курс шитья или нужен дневной график",
    consentText: "Согласен на передачу моих данных ответственным специалистам программы занятости махалли через Telegram-бот. *",
    submitBtn: "Отправить данные в Telegram-бот",
    submittingBtn: "Отправка в Telegram-бот...",
    errFullName: "Введите имя и фамилию (не менее 3 символов).",
    errPhone: "Введите корректный номер телефона (например: +998 90 123 45 67).",
    errAddress: "Укажите махаллю, улицу и номер дома.",
    errAge: "Выберите возрастную группу.",
    errGender: "Выберите пол.",
    errSocial: "Выберите статус занятости или категорию.",
    errConsent: "Подтвердите согласие на отправку данных.",
    errCooldown: "Данные уже были отправлены недавно. Подождите несколько секунд.",
    errBotConfig: "Система ещё не подключена к Telegram-боту. Обратитесь к администратору махалли.",
    errSendFailed: "Не удалось отправить сообщение. Проверьте интернет и попробуйте снова.",
    successTitle: "Обращение успешно отправлено",
    successBodyPrefix: "Уважаемый(ая)",
    successBodyMid: ", ваши ответы на тест и анкета переданы ответственным лицам махалли через Telegram-бот. Рекомендуемое направление:",
    successBodySuffix: "С вами свяжутся по указанному номеру телефона в ближайшее время.",
    toLandingBtn: "Перейти на страницу",
    anotherPersonBtn: "Заполнить для другого жителя",
    notProvided: "Не указано",
    tgHeader: "МОЙ МАХАЛЛЯ — НОВОЕ ОБРАЩЕНИЕ",
    tgResident: "Житель махалли",
    tgPhone: "Телефон",
    tgAddress: "Адрес",
    tgAge: "Возраст",
    tgGender: "Пол",
    tgCategory: "Категория",
    tgQuizSection: "РЕЗУЛЬТАТЫ ТЕСТА",
    tgQ1: "Текущий статус",
    tgQ2: "Главная цель",
    tgQ3: "Сфера интересов",
    tgQ4: "Уровень опыта",
    tgQ5: "Нужная помощь",
    tgRecommended: "Рекомендуемое направление",
    tgNotes: "Комментарий",
    tgTime: "Время отправки",
    questions: [
      {
        step: 1,
        key: "employmentStatus",
        question: "Каков ваш текущий статус занятости?",
        subtitle: "Выберите вариант, который точнее всего описывает вашу ситуацию.",
        options: [
          { id: "a", label: "Безработный — ищу постоянную работу", hint: "Нужен постоянный или официальный источник дохода", categoryTag: "job" },
          { id: "b", label: "Работаю временно или сезонно", hint: "Нужна стабильная занятость или дополнительный вариант", categoryTag: "job" },
          { id: "c", label: "Учусь или нахожусь дома", hint: "Хочу получать доход в удобное время или из дома", categoryTag: "remote" },
          { id: "d", label: "Хочу открыть своё дело или малый бизнес", hint: "Ищу поддержку для старта, оборудование или консультацию", categoryTag: "business" }
        ]
      },
      {
        step: 2,
        key: "primaryGoal",
        question: "Какова ваша главная цель на ближайшие 1–3 месяца?",
        subtitle: "Отметьте решение, которое принесёт наибольшую практическую пользу.",
        options: [
          { id: "a", label: "Быстрее устроиться на готовую вакансию", hint: "Связь с работодателем и выход на подходящее место", categoryTag: "job" },
          { id: "b", label: "Бесплатно освоить профессию или цифровой навык", hint: "Пройти курс обучения и получить новую специальность", categoryTag: "course" },
          { id: "c", label: "Зарабатывать, находясь дома", hint: "Надомный труд, ремесло или дистанционная занятость", categoryTag: "remote" },
          { id: "d", label: "Начать дело с помощью субсидии или кредита", hint: "Самозанятость и запуск небольшого проекта", categoryTag: "business" }
        ]
      },
      {
        step: 3,
        key: "interestField",
        question: "Какая сфера вам ближе и интереснее?",
        subtitle: "Выберите направление, соответствующее вашим способностям или желанию.",
        options: [
          { id: "a", label: "IT, компьютерная грамотность и цифровые услуги", hint: "Компьютер, дизайн, SMM, офисные программы и онлайн-задачи", categoryTag: "course" },
          { id: "b", label: "Шитьё, кулинария и ремесленничество", hint: "Изготовление продукции дома или в мастерской", categoryTag: "remote" },
          { id: "c", label: "Строительство, производство и техобслуживание", hint: "Практические работы, монтаж, производство и сервис", categoryTag: "job" },
          { id: "d", label: "Торговля, услуги или сельское хозяйство", hint: "Торговая точка, сервис, приусадебный участок или хозяйство", categoryTag: "business" }
        ]
      },
      {
        step: 4,
        key: "experienceLevel",
        question: "Каков ваш уровень опыта и подготовки?",
        subtitle: "Это поможет подобрать подходящий курс или уровень вакансий.",
        options: [
          { id: "a", label: "Опыта нет — готов(а) учиться с нуля", hint: "Подходят базовые курсы или наставничество", categoryTag: "course" },
          { id: "b", label: "Есть начальные знания или небольшой опыт", hint: "Нужна практика и помощь с трудоустройством", categoryTag: "job" },
          { id: "c", label: "Я квалифицированный специалист или мастер", hint: "Нужны вакансии, заказы или оснащение", categoryTag: "business" }
        ]
      },
      {
        step: 5,
        key: "supportFormat",
        question: "Какая практическая помощь от ответственных махалли вам нужна?",
        subtitle: "Последний вопрос — далее откроются рекомендация и форма заявки.",
        options: [
          { id: "a", label: "Вакансия в махалле или районе", hint: "Подбор рабочего места и связь с работодателем", categoryTag: "job" },
          { id: "b", label: "Направление в учебный или профессиональный центр", hint: "Запись на обучение и порядок старта занятий", categoryTag: "course" },
          { id: "c", label: "Консультация по субсидии, микрокредиту или оборудованию", hint: "Разбор условий, программ и шагов запуска", categoryTag: "business" },
          { id: "d", label: "Формат заработка и занятости из дома", hint: "Варианты надомной или удалённой работы", categoryTag: "remote" }
        ]
      }
    ],
    tracks: {
      job: { title: "Быстрое трудоустройство на открытые вакансии", description: "По вашим ответам лучше всего подходит подбор актуальных вакансий и прямой контакт с работодателями." },
      course: { title: "Обучение профессии и современным навыкам", description: "Вам подойдёт освоение новой профессии или цифровых навыков с последующим выходом на доход." },
      business: { title: "Предпринимательство, субсидии и малый бизнес", description: "Рекомендуется направление самозанятости, поддержки оборудованием/субсидиями и запуска своего дела." },
      remote: { title: "Доход на дому и надомная занятость", description: "Подходит формат заработка на дому через ремёсла, шитьё, кулинарию или удалённые услуги." }
    }
  },

  en: {
    pageTitle: "My Mahalla — Employment & Career Guidance",
    metaDescription: "My Mahalla — a community platform to reduce unemployment, build skills, connect with jobs, and support local entrepreneurship.",
    brandName: "My Mahalla",
    brandSub: "Jobs & community support",
    navProcess: "How It Works",
    navTracks: "Tracks",
    navRoles: "Coordinators",
    navFaq: "FAQ",
    openQuizBtn: "Open Quiz",
    heroEyebrow: "Mahalla employment program",
    heroTitle: "A clear path to a skill, job, or income for every resident",
    heroLead: "A short quiz opens as soon as you enter the page to identify your status, interests, and experience. Your details are sent to local coordinators so they can follow up with a fitting option.",
    heroPrimaryCta: "Take the Quiz (5 questions)",
    heroSecondaryCta: "Submit details directly",
    panelEyebrow: "Practical flow",
    panelTitle: "One minute to assess, clear direction ahead",
    panelStep1Title: "Identify status and goal",
    panelStep1Desc: "Captures whether you need a job, skill training, or support to start working for yourself.",
    panelStep2Title: "Enter resident details",
    panelStep2Desc: "Collects name, phone number, neighborhood address, and employment category.",
    panelStep3Title: "Instant delivery to Telegram bot",
    panelStep3Desc: "Submissions arrive as a structured report for mahalla coordinators.",
    processEyebrow: "3-step flow",
    processTitle: "A direct workflow focused on reducing unemployment",
    processDesc: "No heavy paperwork upfront—first we clarify your needs, then local coordinators connect you with a practical next step.",
    step1Title: "Answer the quiz",
    step1Desc: "Complete 5 practical questions about your current work status and the field you want to enter or learn.",
    step2Title: "Fill in your contact form",
    step2Desc: "Leave your phone number, mahalla/street address, and a brief note on what you are looking for.",
    step3Title: "Connect with coordinators",
    step3Desc: "Your responses go to the Telegram bot so local leads can reach out with matching jobs, courses, or business support.",
    tracksEyebrow: "Employment tracks",
    tracksTitle: "4 core support tracks for mahalla residents",
    tracksDesc: "Each person's background and household situation shapes the recommended track.",
    track1Tag: "Fast placement",
    track1Title: "Job placement & open roles",
    track1Desc: "Connecting residents with local businesses, retail, and service roles across the mahalla and district.",
    track1Cta: "Check fit for job placement",
    track2Tag: "Skills & training",
    track2Title: "Vocational & digital courses",
    track2Desc: "Practical training pathways for residents and youth starting from scratch or building modern skills.",
    track2Cta: "Check course fit",
    track3Tag: "Enterprise",
    track3Title: "Subsidies, micro-loans & equipment",
    track3Desc: "Guidance and support for self-employment, equipment, or starting small-scale local work.",
    track3Cta: "Explore business support",
    track4Tag: "Home income",
    track4Title: "Home-based & remote work",
    track4Desc: "Ways to earn steady income from home through tailoring, food prep, crafts, or remote services.",
    track4Cta: "Explore home income options",
    rolesEyebrow: "Local support roles",
    rolesTitle: "Who reviews and follows up on submissions?",
    rolesDesc: "Quiz results and resident details are routed at the mahalla level based on the type of support needed.",
    role1Title: "Assistant to the Hokim",
    role1Desc: "Entrepreneurship initiatives, subsidies, micro-loans, equipment, and income-generating activities.",
    role2Title: "Youth Leader",
    role2Desc: "Vocational training, IT and digital skills, practical apprenticeships, and first-job guidance for youth.",
    role3Title: "Women's Activist & Employment Coordinator",
    role3Desc: "Women's employment, home-based work, flexible income options, and local job matching.",
    faqEyebrow: "Frequently asked questions",
    faqTitle: "Common questions from residents",
    faq1Q: "Is taking the quiz or submitting my details paid?",
    faq1A: "No. Using the platform, taking the quiz, and submitting your request to mahalla coordinators is completely free.",
    faq2Q: "What if I have no prior work experience or formal diploma?",
    faq2A: "You indicate your experience level in the quiz, which helps match you with beginner courses, apprenticeships, or entry-level roles.",
    faq3Q: "Where are my details sent and in what format?",
    faq3A: "Your quiz answers and contact details are sent as a structured message to the Telegram bot configured for the mahalla program.",
    faq4Q: "Can I reopen the quiz after closing it?",
    faq4A: "Yes. Click any quiz button on the page to reopen the assessment or submit your information.",
    bottomCtaTitle: "Identify a practical employment track today",
    bottomCtaDesc: "Answer 5 questions and send your details to local coordinators.",
    bottomCtaBtn: "Start the Quiz",
    footerDesc: "Community initiative supporting employment and reducing unemployment among mahalla residents.",
    reopenQuizBtn: "Reopen Quiz",
    footerNote: "Uzbekistan · Mahalla network",
    adminTriggerBtn: "Admin",
    adminPill: "Admin Panel",
    adminLoginTitle: "Administrator Sign In",
    adminLoginDesc: "Only authorized staff can configure the Telegram bot token and Chat ID.",
    adminPassLabel: "Admin password *",
    adminLoginBtn: "Sign In",
    adminLogoutBtn: "Log Out",
    adminWrongPass: "Incorrect password. Please try again.",
    tgSectionTitle: "Telegram Bot Settings",
    tgSectionDesc: "Enter Bot Token and Chat ID, save them, and send a test message to verify connection.",
    tgStatusDisconnected: "Not connected",
    tgStatusConnected: "Connected",
    tgTokenLabel: "Telegram Bot Token *",
    tgChatIdLabel: "Chat ID (Group or coordinator chat ID) *",
    tgSaveBtn: "Save settings",
    tgTestBtn: "Send test message",
    tgClearBtn: "Clear",
    tgGuideTitle: "Quick setup guide:",
    tgStep1Desc: "Send /newbot to @BotFather in Telegram and copy the HTTP API token.",
    tgStep2Desc: "Add the bot to your coordinators' group and enter the Chat ID.",
    tgStep3Desc: "Save settings and click \"Send test message\" to verify.",
    tgErrMissingFields: "Please enter both Bot Token and Chat ID.",
    tgErrInvalidToken: "Bot Token format looks invalid (example: 123456789:ABCdef...).",
    tgSavedMsg: "Telegram settings saved.",
    tgClearedMsg: "Saved Telegram settings cleared.",
    tgTestingBtn: "Sending...",
    tgTestSuccessMsg: "Test message sent to Telegram bot successfully!",
    tgTestFailedMsg: "Could not send test message. Check Bot Token, Chat ID, and bot group permissions.",
    tgTestSampleTitle: "MY MAHALLA — CONNECTION TEST",
    tgTestSampleBody: "Telegram bot is connected to the site. Resident submissions and quiz results will arrive in this chat.",
    closeQuizAria: "Close quiz and view landing page",
    backBtn: "Back",
    quizTrustNote: "Details are sent to mahalla coordinators via Telegram bot.",
    stepCounterFmt: "Question {current} / {total}",
    formStepCounter: "Resident Form",
    submittedCounter: "Submitted",
    recBadge: "Recommended track based on your quiz",
    fullNameLabel: "Full name *",
    fullNamePlaceholder: "Example: Azizbek Karimov",
    phoneLabel: "Phone number *",
    addressLabel: "Mahalla, street, and house number *",
    addressPlaceholder: "Example: Bogishamol mahalla, Mustaqillik st., 14",
    ageLabel: "Age group *",
    selectPlaceholder: "Select",
    ageOptions: ["16–25", "26–35", "36–45", "46–60", "60+"],
    genderLabel: "Gender *",
    genderOptions: ["Male", "Female"],
    socialLabel: "Employment or social category *",
    socialOptions: ["Unemployed resident", "Youth register", "Women's register", "Temporary / seasonal work", "Want to start own business"],
    notesLabel: "Additional note or desired job / course",
    notesPlaceholder: "Example: interested in tailoring training or daytime schedule",
    consentText: "I agree to send my details to mahalla employment coordinators via Telegram bot. *",
    submitBtn: "Send details to Telegram bot",
    submittingBtn: "Sending to Telegram bot...",
    errFullName: "Please enter your full name (at least 3 characters).",
    errPhone: "Please enter a valid phone number (example: +998 90 123 45 67).",
    errAddress: "Please enter your mahalla, street, and house number.",
    errAge: "Please select an age group.",
    errGender: "Please select a gender.",
    errSocial: "Please select an employment or social category.",
    errConsent: "Please check the consent box to submit.",
    errCooldown: "A submission was just sent. Please wait a few seconds and try again.",
    errBotConfig: "The system is not connected to a Telegram bot yet. Please contact the mahalla administrator.",
    errSendFailed: "Could not send the message. Check your internet connection and try again.",
    successTitle: "Submission sent successfully",
    successBodyPrefix: "Thank you,",
    successBodyMid: "your quiz answers and resident details have been sent to mahalla coordinators via Telegram bot. Recommended track:",
    successBodySuffix: "A coordinator will contact you on the phone number provided.",
    toLandingBtn: "View landing page",
    anotherPersonBtn: "Submit for another resident",
    notProvided: "Not provided",
    tgHeader: "MY MAHALLA — NEW SUBMISSION",
    tgResident: "Resident",
    tgPhone: "Phone",
    tgAddress: "Address",
    tgAge: "Age group",
    tgGender: "Gender",
    tgCategory: "Category",
    tgQuizSection: "QUIZ ANSWERS",
    tgQ1: "Current status",
    tgQ2: "Main goal",
    tgQ3: "Interest area",
    tgQ4: "Experience level",
    tgQ5: "Support needed",
    tgRecommended: "Recommended track",
    tgNotes: "Additional note",
    tgTime: "Submitted at",
    questions: [
      {
        step: 1,
        key: "employmentStatus",
        question: "What is your current employment status?",
        subtitle: "Choose the option that best matches your current situation.",
        options: [
          { id: "a", label: "Unemployed — looking for steady work", hint: "Need a regular or formal source of income", categoryTag: "job" },
          { id: "b", label: "Working temporarily or seasonally", hint: "Looking for more stability or additional opportunities", categoryTag: "job" },
          { id: "c", label: "Student or based at home", hint: "Want flexible or home-based ways to earn", categoryTag: "remote" },
          { id: "d", label: "Planning to start my own work or small business", hint: "Looking for startup guidance, equipment, or support", categoryTag: "business" }
        ]
      },
      {
        step: 2,
        key: "primaryGoal",
        question: "What is your main goal over the next 1–3 months?",
        subtitle: "Select the outcome that would help you most right now.",
        options: [
          { id: "a", label: "Get placed into an open job quickly", hint: "Connect with employers and start a suitable role", categoryTag: "job" },
          { id: "b", label: "Learn a trade or digital skill through training", hint: "Join a course and build practical capabilities", categoryTag: "course" },
          { id: "c", label: "Earn income from home", hint: "Home-based crafts, tailoring, or remote tasks", categoryTag: "remote" },
          { id: "d", label: "Start a venture with a subsidy or micro-loan", hint: "Self-employment and launching small-scale work", categoryTag: "business" }
        ]
      },
      {
        step: 3,
        key: "interestField",
        question: "Which field feels closest to your interests?",
        subtitle: "Pick the area that fits your strengths or goals.",
        options: [
          { id: "a", label: "IT, computer literacy & digital services", hint: "Computers, design, SMM, office tools, and online work", categoryTag: "course" },
          { id: "b", label: "Tailoring, food prep & handicrafts", hint: "Making goods at home or in a local workshop", categoryTag: "remote" },
          { id: "c", label: "Construction, production & technical trades", hint: "Hands-on installation, manufacturing, and maintenance", categoryTag: "job" },
          { id: "d", label: "Retail, services or agriculture", hint: "Shop/service roles, household plots, or small farming", categoryTag: "business" }
        ]
      },
      {
        step: 4,
        key: "experienceLevel",
        question: "What is your level of experience?",
        subtitle: "Helps match you with the right training or role level.",
        options: [
          { id: "a", label: "No experience — ready to learn from scratch", hint: "Beginner courses or apprenticeship fit best", categoryTag: "course" },
          { id: "b", label: "Some basic familiarity or early experience", hint: "Need practice and help finding a job", categoryTag: "job" },
          { id: "c", label: "Experienced specialist or skilled craftsperson", hint: "Looking for roles, orders, or equipment support", categoryTag: "business" }
        ]
      },
      {
        step: 5,
        key: "supportFormat",
        question: "What practical support do you need from mahalla leads?",
        subtitle: "Final question—your recommendation and form appear next.",
        options: [
          { id: "a", label: "Open job in the mahalla or district", hint: "Job matching and employer outreach", categoryTag: "job" },
          { id: "b", label: "Referral to a vocational or training center", hint: "Enrollment guidance and course options", categoryTag: "course" },
          { id: "c", label: "Advice on subsidies, micro-loans, or equipment", hint: "Practical steps and program eligibility details", categoryTag: "business" },
          { id: "d", label: "Guidance on earning from home", hint: "Home-based or remote work opportunities", categoryTag: "remote" }
        ]
      }
    ],
    tracks: {
      job: { title: "Fast placement into open jobs", description: "Your answers point toward matching with current vacancies and connecting directly with employers." },
      course: { title: "Vocational & modern skills training", description: "Building practical trade or digital skills before moving into steady work fits your profile best." },
      business: { title: "Entrepreneurship, subsidies & small business", description: "Self-employment, equipment or subsidy guidance, and starting a small enterprise match your answers." },
      remote: { title: "Home-based income & local crafts", description: "Earning from home through crafts, tailoring, food preparation, or remote services fits best." }
    }
  }
};

function loadSavedTgConfig() {
  try {
    const raw = localStorage.getItem(CONFIG.TG_CONFIG_KEY);
    if (!raw) return { botToken: "", chatId: "" };
    const parsed = JSON.parse(raw);
    return {
      botToken: typeof parsed.botToken === "string" ? parsed.botToken.trim() : "",
      chatId: typeof parsed.chatId === "string" ? parsed.chatId.trim() : ""
    };
  } catch (err) {
    return { botToken: "", chatId: "" };
  }
}

let tgConfig = loadSavedTgConfig();

function isAdminAuthenticated() {
  try {
    return sessionStorage.getItem(CONFIG.ADMIN_AUTH_KEY) === "1";
  } catch (err) {
    return false;
  }
}

function setAdminAuthenticated(flag) {
  try {
    if (flag) {
      sessionStorage.setItem(CONFIG.ADMIN_AUTH_KEY, "1");
    } else {
      sessionStorage.removeItem(CONFIG.ADMIN_AUTH_KEY);
    }
  } catch (err) {
    // ignore
  }
}

function getActiveBotCredentials() {
  const token = (tgConfig.botToken || CONFIG.TELEGRAM_BOT_TOKEN || "").trim();
  const chatId = (tgConfig.chatId || CONFIG.TELEGRAM_CHAT_ID || "").trim();
  const isValidToken = /^\d+:[A-Za-z0-9_-]{20,}$/.test(token);
  const isValidChatId = /^-?\d{5,}$/.test(chatId);
  return {
    botToken: token,
    chatId,
    isConfigured: isValidToken && isValidChatId
  };
}

function getPack(lang = state.lang) {
  return TRANSLATIONS[lang] || TRANSLATIONS[CONFIG.DEFAULT_LANG];
}

const initialState = () => ({
  lang: CONFIG.DEFAULT_LANG,
  mode: "quiz",
  currentStepIndex: 0,
  answerIds: {
    employmentStatus: null,
    primaryGoal: null,
    interestField: null,
    experienceLevel: null,
    supportFormat: null
  },
  recommendedKey: "job",
  residentData: {
    fullName: "",
    phone: "+998 ",
    address: "",
    ageGroup: "",
    gender: "",
    socialCategory: "",
    notes: "",
    consent: false
  },
  isSubmitting: false,
  lastSubmittedAt: 0
});

let state = loadState();

function loadState() {
  try {
    const raw = sessionStorage.getItem(CONFIG.STORAGE_KEY);
    if (!raw) return initialState();
    const parsed = JSON.parse(raw);
    const validLang = TRANSLATIONS[parsed.lang] ? parsed.lang : CONFIG.DEFAULT_LANG;
    return {
      ...initialState(),
      ...parsed,
      lang: validLang,
      answerIds: { ...initialState().answerIds, ...(parsed.answerIds || {}) },
      residentData: { ...initialState().residentData, ...(parsed.residentData || {}) },
      isSubmitting: false
    };
  } catch (err) {
    return initialState();
  }
}

function saveState() {
  try {
    const toSave = {
      lang: state.lang,
      mode: state.mode,
      currentStepIndex: state.currentStepIndex,
      answerIds: state.answerIds,
      recommendedKey: state.recommendedKey,
      residentData: state.residentData,
      lastSubmittedAt: state.lastSubmittedAt
    };
    sessionStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(toSave));
  } catch (err) {
    // ignore
  }
}

const quizModal = document.getElementById("quizModal");
const quizDialog = quizModal.querySelector(".quiz-dialog");
const quizBody = document.getElementById("quizBody");
const quizStepCounter = document.getElementById("quizStepCounter");
const progressSegments = document.getElementById("progressSegments");
const backQuizBtn = document.getElementById("backQuizBtn");
const closeQuizBtn = document.getElementById("closeQuizBtn");

// Admin panel elementlari
const openAdminBtn = document.getElementById("openAdminBtn");
const adminModal = document.getElementById("adminModal");
const adminDialog = adminModal.querySelector(".admin-dialog");
const closeAdminBtn = document.getElementById("closeAdminBtn");
const adminLoginView = document.getElementById("adminLoginView");
const adminPanelView = document.getElementById("adminPanelView");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminPasswordInput = document.getElementById("adminPasswordInput");
const adminLoginError = document.getElementById("adminLoginError");
const adminLogoutBtn = document.getElementById("adminLogoutBtn");

const tgConnectForm = document.getElementById("telegramConnectForm");
const tgBotTokenInput = document.getElementById("tgBotTokenInput");
const tgChatIdInput = document.getElementById("tgChatIdInput");
const tgConnectionBadge = document.getElementById("tgConnectionBadge");
const tgConnectFeedback = document.getElementById("tgConnectFeedback");
const testTgSendBtn = document.getElementById("testTgSendBtn");
const clearTgConfigBtn = document.getElementById("clearTgConfigBtn");

function updateTelegramConnectionBadge() {
  const pack = getPack();
  const creds = getActiveBotCredentials();
  tgConnectionBadge.classList.toggle("is-connected", creds.isConfigured);
  tgConnectionBadge.textContent = creds.isConfigured ? pack.tgStatusConnected : pack.tgStatusDisconnected;
}

function showTgFeedback(message, type = "success") {
  tgConnectFeedback.textContent = message;
  tgConnectFeedback.className = `tg-feedback is-${type}`;
  tgConnectFeedback.hidden = false;
}

function hideTgFeedback() {
  tgConnectFeedback.hidden = true;
  tgConnectFeedback.textContent = "";
}

function syncAdminModalViews() {
  const loggedIn = isAdminAuthenticated();
  adminLoginView.hidden = loggedIn;
  adminPanelView.hidden = !loggedIn;
  adminLoginError.hidden = true;
  hideTgFeedback();
  updateTelegramConnectionBadge();

  if (loggedIn) {
    tgBotTokenInput.value = tgConfig.botToken;
    tgChatIdInput.value = tgConfig.chatId;
  } else {
    adminPasswordInput.value = "";
  }
}

function openAdminModal() {
  closeQuizModal();
  syncAdminModalViews();
  adminModal.classList.add("is-active");
  adminModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  if (isAdminAuthenticated()) {
    adminDialog.focus();
  } else {
    adminPasswordInput.focus();
  }
}

function closeAdminModal() {
  adminModal.classList.remove("is-active");
  adminModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function applyLanguage(newLang) {
  if (!TRANSLATIONS[newLang]) return;
  state.lang = newLang;
  saveState();

  const pack = getPack(newLang);
  document.documentElement.lang = newLang;
  document.title = pack.pageTitle;

  const metaDesc = document.getElementById("metaDescription");
  if (metaDesc) {
    metaDesc.setAttribute("content", pack.metaDescription);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (typeof pack[key] === "string") {
      el.textContent = pack[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (typeof pack[key] === "string") {
      el.setAttribute("aria-label", pack[key]);
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === newLang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  updateTelegramConnectionBadge();
  calculateRecommendation();
  renderQuizView();
}

function initProgressSegments() {
  const total = getPack().questions.length;
  progressSegments.innerHTML = "";
  for (let i = 0; i < total; i += 1) {
    const seg = document.createElement("span");
    seg.className = "progress-seg";
    progressSegments.appendChild(seg);
  }
}

function updateProgressSegments() {
  const segs = progressSegments.querySelectorAll(".progress-seg");
  segs.forEach((seg, idx) => {
    seg.classList.remove("is-done", "is-current");
    if (state.mode === "form" || state.mode === "success") {
      seg.classList.add("is-done");
    } else if (idx < state.currentStepIndex) {
      seg.classList.add("is-done");
    } else if (idx === state.currentStepIndex) {
      seg.classList.add("is-current");
    }
  });
}

function calculateRecommendation() {
  const pack = getPack();
  const scores = { job: 0, course: 0, business: 0, remote: 0 };

  pack.questions.forEach((q) => {
    const chosenId = state.answerIds[q.key];
    if (!chosenId) return;
    const foundOpt = q.options.find((opt) => opt.id === chosenId);
    if (foundOpt && scores[foundOpt.categoryTag] !== undefined) {
      scores[foundOpt.categoryTag] += 1;
    }
  });

  const fifthQuestion = pack.questions[pack.questions.length - 1];
  const fifthOpt = fifthQuestion
    ? fifthQuestion.options.find((opt) => opt.id === state.answerIds.supportFormat)
    : null;
  if (fifthOpt) {
    scores[fifthOpt.categoryTag] += 0.25;
  }

  let bestKey = "job";
  let bestScore = -1;
  Object.entries(scores).forEach(([key, val]) => {
    if (val > bestScore) {
      bestScore = val;
      bestKey = key;
    }
  });

  state.recommendedKey = bestKey;
  saveState();
}

function openQuizModal(targetMode = null) {
  closeAdminModal();

  if (targetMode === "quiz") {
    state.mode = "quiz";
    state.currentStepIndex = 0;
  } else if (targetMode === "form") {
    calculateRecommendation();
    state.mode = "form";
  } else if (state.mode === "success") {
    state.mode = "quiz";
    state.currentStepIndex = 0;
  }

  saveState();
  renderQuizView();
  quizModal.classList.add("is-active");
  quizModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  quizDialog.focus();
}

function closeQuizModal() {
  quizModal.classList.remove("is-active");
  quizModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function renderQuizView() {
  updateProgressSegments();

  if (state.mode === "quiz") {
    renderQuestionStep();
  } else if (state.mode === "form") {
    renderResidentFormStep();
  } else if (state.mode === "success") {
    renderSuccessStep();
  }
}

function renderQuestionStep() {
  const pack = getPack();
  const q = pack.questions[state.currentStepIndex];
  quizStepCounter.textContent = pack.stepCounterFmt
    .replace("{current}", String(q.step))
    .replace("{total}", String(pack.questions.length));
  backQuizBtn.hidden = state.currentStepIndex === 0;

  const selectedId = state.answerIds[q.key];

  quizBody.innerHTML = `
    <h2 id="quizModalTitle" class="question-title">${escapeHTML(q.question)}</h2>
    <p class="question-subtitle">${escapeHTML(q.subtitle)}</p>
    <div class="options-stack" role="radiogroup" aria-label="${escapeHTML(q.question)}">
      ${q.options
        .map((opt) => {
          const isSelected = selectedId === opt.id;
          return `
            <button
              type="button"
              class="option-card ${isSelected ? "is-selected" : ""}"
              data-option-id="${escapeHTML(opt.id)}"
              aria-pressed="${isSelected}"
            >
              <span>
                <span class="option-label">${escapeHTML(opt.label)}</span>
                <span class="option-hint">${escapeHTML(opt.hint)}</span>
              </span>
              <span class="option-radio" aria-hidden="true"></span>
            </button>
          `;
        })
        .join("")}
    </div>
  `;

  quizBody.querySelectorAll(".option-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenId = btn.getAttribute("data-option-id");
      state.answerIds[q.key] = chosenId;
      saveState();

      quizBody.querySelectorAll(".option-card").forEach((el) => el.classList.remove("is-selected"));
      btn.classList.add("is-selected");

      window.setTimeout(() => {
        if (state.currentStepIndex < pack.questions.length - 1) {
          state.currentStepIndex += 1;
          saveState();
          renderQuizView();
        } else {
          calculateRecommendation();
          state.mode = "form";
          saveState();
          renderQuizView();
        }
      }, 200);
    });
  });
}

function renderResidentFormStep() {
  const pack = getPack();
  quizStepCounter.textContent = pack.formStepCounter;
  backQuizBtn.hidden = false;

  const rec = pack.tracks[state.recommendedKey] || pack.tracks.job;
  const d = state.residentData;

  quizBody.innerHTML = `
    <div class="recommendation-box">
      <div class="recommendation-label">${escapeHTML(pack.recBadge)}</div>
      <h2 id="quizModalTitle" class="recommendation-title">${escapeHTML(rec.title)}</h2>
      <p class="recommendation-desc">${escapeHTML(rec.description)}</p>
    </div>

    <form id="residentForm" class="resident-form" novalidate>
      <div class="form-row-2">
        <div class="form-field">
          <label for="fullName">${escapeHTML(pack.fullNameLabel)}</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            minlength="3"
            placeholder="${escapeHTML(pack.fullNamePlaceholder)}"
            value="${escapeHTML(d.fullName)}"
          />
        </div>

        <div class="form-field">
          <label for="phone">${escapeHTML(pack.phoneLabel)}</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+998 90 123 45 67"
            value="${escapeHTML(d.phone || "+998 ")}"
          />
        </div>
      </div>

      <div class="form-field">
        <label for="address">${escapeHTML(pack.addressLabel)}</label>
        <input
          id="address"
          name="address"
          type="text"
          required
          placeholder="${escapeHTML(pack.addressPlaceholder)}"
          value="${escapeHTML(d.address)}"
        />
      </div>

      <div class="form-row-2">
        <div class="form-field">
          <label for="ageGroup">${escapeHTML(pack.ageLabel)}</label>
          <select id="ageGroup" name="ageGroup" required>
            <option value="">${escapeHTML(pack.selectPlaceholder)}</option>
            ${pack.ageOptions
              .map(
                (age, idx) =>
                  `<option value="${idx}" ${d.ageGroup === String(idx) ? "selected" : ""}>${escapeHTML(age)}</option>`
              )
              .join("")}
          </select>
        </div>

        <div class="form-field">
          <label for="gender">${escapeHTML(pack.genderLabel)}</label>
          <select id="gender" name="gender" required>
            <option value="">${escapeHTML(pack.selectPlaceholder)}</option>
            ${pack.genderOptions
              .map(
                (g, idx) =>
                  `<option value="${idx}" ${d.gender === String(idx) ? "selected" : ""}>${escapeHTML(g)}</option>`
              )
              .join("")}
          </select>
        </div>
      </div>

      <div class="form-field">
        <label for="socialCategory">${escapeHTML(pack.socialLabel)}</label>
        <select id="socialCategory" name="socialCategory" required>
          <option value="">${escapeHTML(pack.selectPlaceholder)}</option>
          ${pack.socialOptions
            .map(
              (cat, idx) =>
                `<option value="${idx}" ${d.socialCategory === String(idx) ? "selected" : ""}>${escapeHTML(cat)}</option>`
            )
            .join("")}
        </select>
      </div>

      <div class="form-field">
        <label for="notes">${escapeHTML(pack.notesLabel)}</label>
        <textarea
          id="notes"
          name="notes"
          maxlength="300"
          placeholder="${escapeHTML(pack.notesPlaceholder)}"
        >${escapeHTML(d.notes)}</textarea>
      </div>

      <label class="consent-row" for="consent">
        <input id="consent" name="consent" type="checkbox" ${d.consent ? "checked" : ""} required />
        <span>${escapeHTML(pack.consentText)}</span>
      </label>

      <div id="formErrorBox" class="form-error" role="alert" hidden></div>

      <div class="submit-actions">
        <button type="submit" id="submitResidentBtn" class="btn btn-primary">
          ${escapeHTML(pack.submitBtn)}
        </button>
      </div>
    </form>
  `;

  const form = document.getElementById("residentForm");
  const phoneInput = document.getElementById("phone");
  const errorBox = document.getElementById("formErrorBox");
  const submitBtn = document.getElementById("submitResidentBtn");

  phoneInput.addEventListener("input", () => {
    phoneInput.value = formatUzPhone(phoneInput.value);
    state.residentData.phone = phoneInput.value;
    saveState();
  });

  ["fullName", "address", "ageGroup", "gender", "socialCategory", "notes"].forEach((fieldId) => {
    const el = document.getElementById(fieldId);
    el.addEventListener("input", () => {
      state.residentData[fieldId] = el.value;
      saveState();
    });
    el.addEventListener("change", () => {
      state.residentData[fieldId] = el.value;
      saveState();
    });
  });

  const consentEl = document.getElementById("consent");
  consentEl.addEventListener("change", () => {
    state.residentData.consent = consentEl.checked;
    saveState();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBox.hidden = true;
    errorBox.textContent = "";

    const payload = {
      fullName: document.getElementById("fullName").value.trim(),
      phone: formatUzPhone(phoneInput.value.trim()),
      address: document.getElementById("address").value.trim(),
      ageGroup: document.getElementById("ageGroup").value,
      gender: document.getElementById("gender").value,
      socialCategory: document.getElementById("socialCategory").value,
      notes: document.getElementById("notes").value.trim(),
      consent: consentEl.checked
    };

    state.residentData = payload;
    saveState();

    const validationError = validateResidentPayload(payload);
    if (validationError) {
      errorBox.textContent = validationError;
      errorBox.hidden = false;
      return;
    }

    const now = Date.now();
    if (now - state.lastSubmittedAt < CONFIG.SUBMIT_COOLDOWN_MS) {
      errorBox.textContent = pack.errCooldown;
      errorBox.hidden = false;
      return;
    }

    const creds = getActiveBotCredentials();
    if (!creds.isConfigured) {
      errorBox.textContent = pack.errBotConfig;
      errorBox.hidden = false;
      return;
    }

    state.isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = pack.submittingBtn;

    try {
      const messageText = buildTelegramMessage(payload);
      await sendToTelegramBot(messageText, creds.botToken, creds.chatId);

      state.isSubmitting = false;
      state.lastSubmittedAt = Date.now();
      state.mode = "success";
      saveState();
      renderQuizView();
    } catch (err) {
      console.error("Telegram yuborish xatosi:", err);
      state.isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = pack.submitBtn;
      errorBox.textContent = pack.errSendFailed;
      errorBox.hidden = false;
    }
  });
}

function renderSuccessStep() {
  const pack = getPack();
  quizStepCounter.textContent = pack.submittedCounter;
  backQuizBtn.hidden = true;

  const rec = pack.tracks[state.recommendedKey] || pack.tracks.job;

  quizBody.innerHTML = `
    <div class="success-box">
      <h2 id="quizModalTitle">${escapeHTML(pack.successTitle)}</h2>
      <p>
        ${escapeHTML(pack.successBodyPrefix)}
        <strong>${escapeHTML(state.residentData.fullName)}</strong>${escapeHTML(pack.successBodyMid)}
        <strong>${escapeHTML(rec.title)}</strong>.
        ${escapeHTML(pack.successBodySuffix)}
      </p>

      <div class="success-actions">
        <button type="button" id="finishToPageBtn" class="btn btn-primary">
          ${escapeHTML(pack.toLandingBtn)}
        </button>
        <button type="button" id="addAnotherPersonBtn" class="btn btn-secondary">
          ${escapeHTML(pack.anotherPersonBtn)}
        </button>
      </div>
    </div>
  `;

  document.getElementById("finishToPageBtn").addEventListener("click", () => {
    closeQuizModal();
  });

  document.getElementById("addAnotherPersonBtn").addEventListener("click", () => {
    const currentLang = state.lang;
    state = initialState();
    state.lang = currentLang;
    state.mode = "quiz";
    saveState();
    renderQuizView();
  });
}

function validateResidentPayload(p) {
  const pack = getPack();
  if (p.fullName.length < 3) return pack.errFullName;
  const uzPhoneRegex = /^\+998\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/;
  if (!uzPhoneRegex.test(p.phone)) return pack.errPhone;
  if (p.address.length < 4) return pack.errAddress;
  if (p.ageGroup === "") return pack.errAge;
  if (p.gender === "") return pack.errGender;
  if (p.socialCategory === "") return pack.errSocial;
  if (!p.consent) return pack.errConsent;
  return "";
}

function formatUzPhone(raw) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("998")) {
    digits = digits.slice(3);
  }
  digits = digits.slice(0, 9);

  let formatted = "+998";
  if (digits.length > 0) formatted += ` ${digits.slice(0, 2)}`;
  if (digits.length > 2) formatted += ` ${digits.slice(2, 5)}`;
  if (digits.length > 5) formatted += ` ${digits.slice(5, 7)}`;
  if (digits.length > 7) formatted += ` ${digits.slice(7, 9)}`;
  return formatted;
}

function getAnswerLabelById(questionKey, optionId) {
  const pack = getPack();
  if (!optionId) return pack.notProvided;
  const q = pack.questions.find((item) => item.key === questionKey);
  if (!q) return pack.notProvided;
  const opt = q.options.find((item) => item.id === optionId);
  return opt ? opt.label : pack.notProvided;
}

function buildTelegramMessage(resident) {
  const pack = getPack();
  const rec = pack.tracks[state.recommendedKey] || pack.tracks.job;

  const ageText = pack.ageOptions[Number(resident.ageGroup)] || pack.notProvided;
  const genderText = pack.genderOptions[Number(resident.gender)] || pack.notProvided;
  const socialText = pack.socialOptions[Number(resident.socialCategory)] || pack.notProvided;

  const q1 = getAnswerLabelById("employmentStatus", state.answerIds.employmentStatus);
  const q2 = getAnswerLabelById("primaryGoal", state.answerIds.primaryGoal);
  const q3 = getAnswerLabelById("interestField", state.answerIds.interestField);
  const q4 = getAnswerLabelById("experienceLevel", state.answerIds.experienceLevel);
  const q5 = getAnswerLabelById("supportFormat", state.answerIds.supportFormat);

  const localeMap = { uz: "uz-UZ", ru: "ru-RU", en: "en-US" };
  const nowStr = new Date().toLocaleString(localeMap[state.lang] || "uz-UZ", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });

  return [
    `🏘 <b>${escapeHTML(pack.tgHeader)}</b> [${state.lang.toUpperCase()}]`,
    "",
    `👤 <b>${escapeHTML(pack.tgResident)}:</b> ${escapeHTML(resident.fullName)}`,
    `📞 <b>${escapeHTML(pack.tgPhone)}:</b> <code>${escapeHTML(resident.phone)}</code>`,
    `📍 <b>${escapeHTML(pack.tgAddress)}:</b> ${escapeHTML(resident.address)}`,
    `🎂 <b>${escapeHTML(pack.tgAge)}:</b> ${escapeHTML(ageText)} | <b>${escapeHTML(pack.tgGender)}:</b> ${escapeHTML(genderText)}`,
    `📌 <b>${escapeHTML(pack.tgCategory)}:</b> ${escapeHTML(socialText)}`,
    "",
    `📊 <b>${escapeHTML(pack.tgQuizSection)}:</b>`,
    `1. <b>${escapeHTML(pack.tgQ1)}:</b> ${escapeHTML(q1)}`,
    `2. <b>${escapeHTML(pack.tgQ2)}:</b> ${escapeHTML(q2)}`,
    `3. <b>${escapeHTML(pack.tgQ3)}:</b> ${escapeHTML(q3)}`,
    `4. <b>${escapeHTML(pack.tgQ4)}:</b> ${escapeHTML(q4)}`,
    `5. <b>${escapeHTML(pack.tgQ5)}:</b> ${escapeHTML(q5)}`,
    "",
    `🎯 <b>${escapeHTML(pack.tgRecommended)}:</b> <u>${escapeHTML(rec.title)}</u>`,
    `💬 <b>${escapeHTML(pack.tgNotes)}:</b> ${escapeHTML(resident.notes || pack.notProvided)}`,
    `🕒 <b>${escapeHTML(pack.tgTime)}:</b> ${escapeHTML(nowStr)}`
  ].join("\n");
}

async function sendToTelegramBot(text, botToken, chatId) {
  const endpoint = `https://api.telegram.org/bot${botToken}/sendMessage`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      disable_web_page_preview: true
    })
  });

  if (!response.ok) {
    throw new Error(`Telegram HTTP ${response.status}`);
  }

  const data = await response.json();
  if (!data.ok) {
    throw new Error(data.description || "Telegram API javobi xato");
  }
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Admin Panel kirish / chiqish va Telegram sozlamalari
openAdminBtn.addEventListener("click", openAdminModal);
closeAdminBtn.addEventListener("click", closeAdminModal);

adminModal.addEventListener("click", (e) => {
  if (e.target === adminModal) {
    closeAdminModal();
  }
});

adminLoginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  adminLoginError.hidden = true;

  const enteredPass = adminPasswordInput.value;
  if (enteredPass === CONFIG.ADMIN_PASSWORD) {
    setAdminAuthenticated(true);
    syncAdminModalViews();
  } else {
    adminLoginError.textContent = getPack().adminWrongPass;
    adminLoginError.hidden = false;
    adminPasswordInput.focus();
  }
});

adminLogoutBtn.addEventListener("click", () => {
  setAdminAuthenticated(false);
  syncAdminModalViews();
});

tgConnectForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!isAdminAuthenticated()) return;
  hideTgFeedback();

  const pack = getPack();
  const token = tgBotTokenInput.value.trim();
  const chatId = tgChatIdInput.value.trim();

  if (!token || !chatId) {
    showTgFeedback(pack.tgErrMissingFields, "error");
    return;
  }

  if (!/^\d+:[A-Za-z0-9_-]{20,}$/.test(token)) {
    showTgFeedback(pack.tgErrInvalidToken, "error");
    return;
  }

  tgConfig = { botToken: token, chatId };
  try {
    localStorage.setItem(CONFIG.TG_CONFIG_KEY, JSON.stringify(tgConfig));
  } catch (err) {
    // ignore
  }

  updateTelegramConnectionBadge();
  showTgFeedback(pack.tgSavedMsg, "success");
});

testTgSendBtn.addEventListener("click", async () => {
  if (!isAdminAuthenticated()) return;
  hideTgFeedback();
  const pack = getPack();

  const candidateToken = tgBotTokenInput.value.trim() || tgConfig.botToken;
  const candidateChatId = tgChatIdInput.value.trim() || tgConfig.chatId;

  if (!candidateToken || !candidateChatId) {
    showTgFeedback(pack.tgErrMissingFields, "error");
    return;
  }

  if (!/^\d+:[A-Za-z0-9_-]{20,}$/.test(candidateToken)) {
    showTgFeedback(pack.tgErrInvalidToken, "error");
    return;
  }

  const originalBtnText = testTgSendBtn.textContent;
  testTgSendBtn.disabled = true;
  testTgSendBtn.textContent = pack.tgTestingBtn;

  const sampleMessage = [
    `✅ <b>${escapeHTML(pack.tgTestSampleTitle)}</b>`,
    "",
    escapeHTML(pack.tgTestSampleBody)
  ].join("\n");

  try {
    await sendToTelegramBot(sampleMessage, candidateToken, candidateChatId);
    tgConfig = { botToken: candidateToken, chatId: candidateChatId };
    try {
      localStorage.setItem(CONFIG.TG_CONFIG_KEY, JSON.stringify(tgConfig));
    } catch (err) {
      // ignore
    }
    updateTelegramConnectionBadge();
    showTgFeedback(pack.tgTestSuccessMsg, "success");
  } catch (err) {
    console.error("Test xabar xatosi:", err);
    showTgFeedback(pack.tgTestFailedMsg, "error");
  } finally {
    testTgSendBtn.disabled = false;
    testTgSendBtn.textContent = originalBtnText;
  }
});

clearTgConfigBtn.addEventListener("click", () => {
  if (!isAdminAuthenticated()) return;
  hideTgFeedback();
  tgConfig = { botToken: "", chatId: "" };
  tgBotTokenInput.value = "";
  tgChatIdInput.value = "";
  try {
    localStorage.removeItem(CONFIG.TG_CONFIG_KEY);
  } catch (err) {
    // ignore
  }
  updateTelegramConnectionBadge();
  showTgFeedback(getPack().tgClearedMsg, "success");
});

// Til tugmalari hodisasi
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedLang = btn.getAttribute("data-lang");
    applyLanguage(selectedLang);
  });
});

// Viktorina modal boshqaruvi
backQuizBtn.addEventListener("click", () => {
  const total = getPack().questions.length;
  if (state.mode === "form") {
    state.mode = "quiz";
    state.currentStepIndex = total - 1;
    saveState();
    renderQuizView();
  } else if (state.mode === "quiz" && state.currentStepIndex > 0) {
    state.currentStepIndex -= 1;
    saveState();
    renderQuizView();
  }
});

closeQuizBtn.addEventListener("click", closeQuizModal);

quizModal.addEventListener("click", (e) => {
  if (e.target === quizModal) {
    closeQuizModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (adminModal.classList.contains("is-active")) {
      closeAdminModal();
    } else if (quizModal.classList.contains("is-active")) {
      closeQuizModal();
    }
  }
  if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
    e.preventDefault();
    openAdminModal();
  }
});

document.querySelectorAll("[data-open-quiz]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.getAttribute("data-open-quiz");
    openQuizModal(mode);
  });
});

// Boshlang'ich ishga tushirish
document.addEventListener("DOMContentLoaded", () => {
  initProgressSegments();
  applyLanguage(state.lang);

  window.setTimeout(() => {
    openQuizModal(state.mode === "success" ? "quiz" : null);
  }, CONFIG.AUTO_START_DELAY_MS);
});