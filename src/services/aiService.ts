import { Question, Language } from '../types';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface KBEntry {
  keywords: string[];
  answers: Record<Language, string>;
}

const KNOWLEDGE_BASE: KBEntry[] = [
  {
    keywords: ['tezlik', 'km', 'soat', 'speed', 'skorost', 'скорость', 'тезлик', '60', '70', '100', '30'],
    answers: {
      'uz-lat':
        "🚗 **Tezlik cheklovlari (O'zbekiston YHQ):**\n" +
        "• Aholi punktlarida: **60 km/soat** (maktab va bog'chalar oldida **30 km/soat**).\n" +
        "• Aholi punktlaridan tashqarida yengil avtomobillar uchun: **100 km/soat**.\n" +
        "• Avtomagistrallarda: **110 km/soat**.\n" +
        "• Turar-joy zonalarida: **20 km/soat**.\n" +
        "• Tirkamali yengil avtomobillar va yuk mashinalari (3.5t dan ortiq): **70-80 km/soat**.",
      'uz-cyr':
        "🚗 **Тезлик чекловлари (Ўзбекистон ЙҲҚ):**\n" +
        "• Аҳоли пунктларида: **60 км/соат** (мактаб ва боғчалар олдида **30 км/соат**).\n" +
        "• Аҳоли пунктларидан ташқарида енгил автомобиллар учун: **100 км/соат**.\n" +
        "• Автомагистралларда: **110 км/соат**.\n" +
        "• Турар-жой зоналарида: **20 км/соат**.\n" +
        "• Тиркамали енгил автомобиллар ва юк машиналари (3.5т дан ортиқ): **70-80 км/соат**.",
      ru:
        "🚗 **Ограничения скорости (ПДД Узбекистана):**\n" +
        "• В населенных пунктах: **60 км/ч** (возле школ и детсадов — **30 км/ч**).\n" +
        "• Вне населенных пунктов (легковые авто): **100 км/ч**.\n" +
        "• На автомагистралях: **110 км/ч**.\n" +
        "• В жилых зонах: **20 км/ч**.\n" +
        "• С прицепом и грузовики (>3.5 т): **70-80 км/ч**.",
    },
  },
  {
    keywords: ['tormoz', 'masofa', 'toxtash', 'to\'xtash', 'тормоз', 'дистанция', 'остановка', 'масофа'],
    answers: {
      'uz-lat':
        "🛑 **Tormoz masofasi va xavfsiz oraliq:**\n" +
        "• **To'xtash yo'li** = Reaksiya vaqtida bosib o'tilgan yo'l + Tormoz yo'li.\n" +
        "• Tezlik **2 baravar** oshsa, tormoz yo'li **4 baravar** ortadi!\n" +
        "• Ho'l yoki muzlagan yo'lda tormoz yo'li **2-4 baravar** uzayadi.\n" +
        "• Quruq asfaltda xavfsiz oraliq: tezlikning yarmiga teng metr (masalan, 60 km/soatda kamida **30 metr**).",
      'uz-cyr':
        "🛑 **Тормоз масофаси ва хавфсиз оралиқ:**\n" +
        "• **Тўхташ йўли** = Реакция вақтида босиб ўтилган йўл + Тормоз йўли.\n" +
        "• Тезлик **2 баравар** ошса, тормоз йўли **4 баравар** ортади!\n" +
        "• Ҳўл ёки музлаган йўлда тормоз йўли **2-4 баравар** узаяди.\n" +
        "• Қуруқ асфальтда хавфсиз оралиқ: тезликнинг ярмига тенг метр (масалан, 60 км/соатда камида **30 метр**).",
      ru:
        "🛑 **Тормозной путь и дистанция:**\n" +
        "• **Остановочный путь** = Путь за время реакции + Тормозной путь.\n" +
        "• При увеличении скорости в **2 раза** тормозной путь растет в **4 раза**!\n" +
        "• На мокрой или скользкой дороге тормозной путь увеличивается в **2-4 раза**.\n" +
        "• Безопасная дистанция на сухом асфальте: половина скорости в метрах (при 60 км/ч — минимум **30 м**).",
    },
  },
  {
    keywords: ['chorraha', 'svetofor', 'o\'ng', 'chap', 'burilish', 'чорраҳа', 'светофор', 'перекресток', 'поворот', 'устунлик'],
    answers: {
      'uz-lat':
        "🚦 **Chorrahalardan o'tish qoidalari:**\n" +
        "1. **Teng ahamiyatli chorrahada** — o'ng tomondan kelayotgan transportga yo'l bering («O'ng qo'l qoidasi»).\n" +
        "2. **Chapga burilishda** — qarshidan to'g'riga yoki o'ngga harakatlanayotgan transportga yo'l bering.\n" +
        "3. **Asosiy va ikkinchi darajali yo'l** — «Asosiy yo'l» belgisi bo'lmasa, qattiq qoplamali yo'l tuproqli yo'lga nisbatan asosiy hisoblanadi.\n" +
        "4. **Tirbandlikda** chorraha ichida to'xtab qolish mumkin bo'lsa, chorrahaga kirish taqiqlanadi.",
      'uz-cyr':
        "🚦 **Чорраҳалардан ўтиш қоидалари:**\n" +
        "1. **Тенг аҳамиятли чорраҳада** — ўнг томондан келаётган транспортга йўл беринг («Ўнг қўл қоидаси»).\n" +
        "2. **Чапга бурилишда** — қаршидан тўғрига ёки ўнгга ҳаракатланаётган транспортга йўл беринг.\n" +
        "3. **Асосий ва иккинчи даражали йўл** — «Асосий йўл» белгиси бўлмаса, қаттиқ қопламали йўл тупроқли йўлга нисбатан асосий ҳисобланади.\n" +
        "4. **Тирбандликда** чорраҳа ичида тўхтаб қолиш мумкин бўлса, чорраҳага кириш тақиқланади.",
      ru:
        "🚦 **Правила проезда перекрестков:**\n" +
        "1. На **равнозначном перекрестке** уступите дорогу транспорту справа («помеха справа»).\n" +
        "2. При **повороте налево** уступите встречному транспорту, движущемуся прямо или направо.\n" +
        "3. Дорога с твердым покрытием считается **главной** по отношению к грунтовой.\n" +
        "4. Запрещается выезжать на перекресток, если впереди затор и вы вынудите себя остановиться на нем.",
    },
  },
  {
    keywords: ['belgi', 'belgilar', 'znaki', 'знаки', 'белги', 'taqiqlovchi', 'ogohlantiruvchi', 'buyuruvchi'],
    answers: {
      'uz-lat':
        "⚠️ **Yo'l belgilarining 7 ta asosiy guruhi:**\n" +
        "1. **Ogohlantiruvchi** (uchburchak, qizil hoshiyali) — xavf haqida ogohlantiradi.\n" +
        "2. **Imtiyoz belgilari** — chorraha va tor joylarda o'tish ustunligini belgilaydi.\n" +
        "3. **Taqiqlovchi** (doira, qizil hoshiyali) — harakatga cheklov kiritadi.\n" +
        "4. **Buyuruvchi** (ko'k doira) — faqat ko'rsatilgan yo'nalishda harakatlanishni buyuradi.\n" +
        "5. **Axborot-ishora** (to'rtburchak) — yo'nalish, tezlik, joylashuv haqida xabar beradi.\n" +
        "6. **Servis belgilari** — shifoxona, YoXQ, oshxona kabi xizmatlar.\n" +
        "7. **Qo'shimcha axborot (tablichkalar)** — asosiy belgini aniqlashtiradi.",
      'uz-cyr':
        "⚠️ **Йўл белгиларининг 7 та асосий гуруҳи:**\n" +
        "1. **Огоҳлантирувчи** (учбурчак, қизил ҳошияли) — хавф ҳақида огоҳлантиради.\n" +
        "2. **Имтиёз белгилари** — чорраҳа ва тор жойларда ўтиш устунлигини белгилайди.\n" +
        "3. **Тақиқловчи** (доира, қизил ҳошияли) — ҳаракатга чеклов киритади.\n" +
        "4. **Буюрувчи** (кўк доира) — фақат кўрсатилган йўналишда ҳаракатланишни буюради.\n" +
        "5. **Ахборот-ишора** (тўртбурчак) — йўналиш, тезлик, жойлашув ҳақида хабар беради.\n" +
        "6. **Сервис белгилари** — шифохона, ЙХҚ, ошхона каби хизматлар.\n" +
        "7. **Қўшимча ахборот (табличкалар)** — асосий белгини аниқлаштиради.",
      ru:
        "⚠️ **7 основных групп дорожных знаков:**\n" +
        "1. **Предупреждающие** (треугольник с красной каймой).\n" +
        "2. **Приоритета** — определяют очередность проезда.\n" +
        "3. **Запрещающие** (круг с красной каймой).\n" +
        "4. **Предписывающие** (синий круг).\n" +
        "5. **Информационно-указательные** (прямоугольные).\n" +
        "6. **Знаки сервиса** — АЗС, больница, питание.\n" +
        "7. **Таблички** — уточняют действие основных знаков.",
    },
  },
  {
    keywords: ['jarima', 'shtraf', 'bhm', 'штраф', 'жарима', 'бҳм', 'kamera', 'radar', 'камера'],
    answers: {
      'uz-lat':
        "💸 **Asosiy jarimalar (BHM hisobida):**\n" +
        "• Xavfsizlik kamari taqmaslik — **0.5 BHM**.\n" +
        "• Tezlikni +20 km/soatgacha oshirish — **1 BHM**.\n" +
        "• Tezlikni +20 dan +40 km/soatgacha oshirish — **5 BHM**.\n" +
        "• Tezlikni +40 km/soatdan ortiq oshirish — **9 BHM**.\n" +
        "• Qizil chiroqdan o'tish — **2 BHM** (qayta sodir etilsa **5 BHM**).\n" +
        "• Telefondan foydalanish — **3 BHM**.\n" +
        "• Mast holda haydash — **25 BHM** va **1.5–3 yilga** haydovchilik guvohnomasidan mahrum qilish.",
      'uz-cyr':
        "💸 **Асосий жарималар (БҲМ ҳисобида):**\n" +
        "• Хавфсизлик камари тақмаслик — **0.5 БҲМ**.\n" +
        "• Тезликни +20 км/соатгача ошириш — **1 БҲМ**.\n" +
        "• Тезликни +20 дан +40 км/соатгача ошириш — **5 БҲМ**.\n" +
        "• Тезликни +40 км/соатдан ортиқ ошириш — **9 БҲМ**.\n" +
        "• Қизил чироқдан ўтиш — **2 БҲМ** (қайта содир этилса **5 БҲМ**).\n" +
        "• Телефондан фойдаланиш — **3 БҲМ**.\n" +
        "• Маст ҳолда ҳайдаш — **25 БҲМ** ва **1.5–3 йилга** ҳайдовчилик гувоҳномасидан маҳрум қилиш.",
      ru:
        "💸 **Основные штрафы (в БРВ):**\n" +
        "• Непристегнутый ремень — **0.5 БРВ**.\n" +
        "• Превышение скорости до +20 км/ч — **1 БРВ**.\n" +
        "• Превышение от +20 до +40 км/ч — **5 БРВ**.\n" +
        "• Превышение более чем на +40 км/ч — **9 БРВ**.\n" +
        "• Проезд на красный — **2 БРВ** (повторно — **5 БРВ**).\n" +
        "• Разговор по телефону — **3 БРВ**.\n" +
        "• Вождение в нетрезвом виде — **25 БРВ** и лишение прав на **1.5–3 года**.",
    },
  },
  {
    keywords: ['mast', 'alkogol', 'ichish', 'алкоголь', 'пьяный', 'маст', 'ичиш'],
    answers: {
      'uz-lat':
        "🚫 **Mast holda boshqarish:**\n" +
        "• Haydovchiga spirtli ichimlik, giyohvand modda yoki reaksiya vaqtini susaytiruvchi dorilar ta'sirida avtomobil boshqarish **qat'iyan taqiqlanadi**.\n" +
        "• Avtomobilni mast shaxsga boshqarishga berish ham xuddi shunday jazoga tortiladi.\n" +
        "• Tibbiy ko'rikdan bosh tortish ham huquqbuzarlik hisoblanadi va guvohnomadan mahrum qilishga olib keladi.",
      'uz-cyr':
        "🚫 **Маст ҳолда бошқариш:**\n" +
        "• Ҳайдовчига спиртли ичимлик, гиёҳванд модда ёки реакция вақтини сусайтирувчи дорилар таъсирида автомобиль бошқариш **қатъиян тақиқланади**.\n" +
        "• Автомобилни маст шахсга бошқаришга бериш ҳам худди шундай жазога тортилади.\n" +
        "• Тиббий кўрикдан бош тортиш ҳам ҳуқуқбузарлик ҳисобланади ва гувоҳномадан маҳрум қилишга олиб келади.",
      ru:
        "🚫 **Вождение в состоянии опьянения:**\n" +
        "• Категорически запрещено управлять авто в состоянии алкогольного, наркотического опьянения или под действием препаратов, снижающих реакцию.\n" +
        "• Передача управления нетрезвому лицу наказывается так же строго.\n" +
        "• Отказ от медосвидетельствования влечет лишение водительских прав.",
    },
  },
  {
    keywords: ['kamar', 'remen', 'камар', 'ремень', 'bola', 'bolalar', 'kreslo', 'кресло'],
    answers: {
      'uz-lat':
        "🔒 **Xavfsizlik kamari va bolalarni tashish:**\n" +
        "• Haydovchi va old o'rindiqdagi yo'lovchi harakatlanishdan oldin xavfsizlik kamarini taqishi **shart**.\n" +
        "• 12 yoshgacha bo'lgan bolalarni old o'rindiqda maxsus bolalar o'rindig'isiz tashish **taqiqlanadi**.\n" +
        "• Istisno: homilador ayollar (tibbiy ma'lumotnoma bilan) va orqaga harakatlanayotgan haydovchi.",
      'uz-cyr':
        "🔒 **Хавфсизлик камари ва болаларни ташиш:**\n" +
        "• Ҳайдовчи ва олд ўриндиқдаги йўловчи ҳаракатланишдан олдин хавфсизлик камарини тақиши **шарт**.\n" +
        "• 12 ёшгача бўлган болаларни олд ўриндиқда махсус болалар ўриндиғисиз ташиш **тақиқланади**.\n" +
        "• Истисно: ҳомиладор аёллар (тиббий маълумотнома билан) ва орқага ҳаракатланаётган ҳайдовчи.",
      ru:
        "🔒 **Ремень безопасности и перевозка детей:**\n" +
        "• Водитель и пассажир на переднем сиденье обязаны пристегиваться перед началом движения.\n" +
        "• Перевозка детей до 12 лет на переднем сиденье без специального удерживающего кресла запрещена.\n" +
        "• Исключение: беременные женщины (со справкой) и водитель при движении задним ходом.",
    },
  },
  {
    keywords: ['quvib', 'obgon', 'обгон', 'қувиб', 'vstrechka', 'qarama'],
    answers: {
      'uz-lat':
        "⚡ **Quvib o'tish (Obgon) taqiqlangan joylar:**\n" +
        "1. Tartibga solinadigan chorrahalarda va asosiy yo'l bo'lmagan tartibga solinmaydigan chorrahalarda.\n" +
        "2. Piyodalar o'tish joylarida.\n" +
        "3. Temir yo'l kesishmalarida va ulargacha **100 metrdan** kam masofada.\n" +
        "4. Ko'priklar, estakadalar, tunnellar ichida va ostida.\n" +
        "5. Ko'rinish cheklangan tepaliklar oxirida va xavfli burilishlarda.",
      'uz-cyr':
        "⚡ **Қувиб ўтиш (Обгон) тақиқланган жойлар:**\n" +
        "1. Тартибга солинадиган чорраҳаларда ва асосий йўл бўлмаган тартибга солинмайдиган чорраҳаларда.\n" +
        "2. Пиёдалар ўтиш жойларида.\n" +
        "3. Темир йўл кесишмаларида ва уларгача **100 метрдан** кам масофада.\n" +
        "4. Кўприклар, эстакадалар, туннеллар ичида ва остида.\n" +
        "5. Кўриниш чекланган тепаликлар охирида ва хавфли бурилишларда.",
      ru:
        "⚡ **Где запрещен обгон:**\n" +
        "1. На регулируемых перекрестках и на нерегулируемых при движении не по главной дороге.\n" +
        "2. На пешеходных переходах.\n" +
        "3. На ж/д переездах и ближе **100 метров** перед ними.\n" +
        "4. На мостах, путепроводах, эстакадах и в тоннелях.\n" +
        "5. В конце подъема и на участках с ограниченной видимостью.",
    },
  },
  {
    keywords: ['piyoda', 'peshehod', 'пиёда', 'пешеход', 'zebra', 'зебра'],
    answers: {
      'uz-lat':
        "🚶 **Piyodalar bilan bog'liq qoidalar:**\n" +
        "• Tartibga solinmaydigan piyodalar o'tish joyiga yaqinlashganda tezlikni pasaytirish va o'tayotgan piyodalarga yo'l berish **shart**.\n" +
        "• Piyodalar o'tish joyida to'xtash, turish va orqaga yurish **taqiqlanadi**.\n" +
        "• Oq tayoq ko'targan ko'zi ojiz piyodaga yo'lning istalgan joyida yo'l berish shart!",
      'uz-cyr':
        "🚶 **Пиёдалар билан боғлиқ қоидалар:**\n" +
        "• Тартибга солинмайдиган пиёдалар ўтиш жойига яқинлашганда тезликни пасайтириш ва ўтаётган пиёдаларга йўл бериш **шарт**.\n" +
        "• Пиёдалар ўтиш жойида тўхташ, туриш ва орқага юриш **тақиқланади**.\n" +
        "• Оқ таёқ кўтарган кўзи ожиз пиёдага йўлнинг исталган жойида йўл бериш шарт!",
      ru:
        "🚶 **Правила в отношении пешеходов:**\n" +
        "• При приближении к нерегулируемому пешеходному переходу водитель обязан снизить скорость и уступить дорогу пешеходам.\n" +
        "• На переходе запрещены остановка, стоянка и движение задним ходом.\n" +
        "• Слепому пешеходу с белой тростью нужно уступать дорогу везде!",
    },
  },
  {
    keywords: ['regulyirovshik', 'tartibga', 'регулировщик', 'тартибга', 'tayoq', 'qo\'l'],
    answers: {
      'uz-lat':
        "👮 **Tartibga soluvchi (Regulyirovshik) ishoralari:**\n" +
        "• **Qo'l yuqoriga ko'tarilgan** — barcha transport va piyodalar to'xtashi shart.\n" +
        "• **Qo'llar yon tomonga yoki tushirilgan** — ko'krak va orqa tomondan harakat taqiqlanadi; yon tomonlardan to'g'riga va o'ngga ruxsat.\n" +
        "• **O'ng qo'l oldinga uzatilgan** — chap yon tomondan barcha yo'nalishlarga, ko'krak tomondan esa faqat o'ngga ruxsat.",
      'uz-cyr':
        "👮 **Тартибга солувчи (Регулировщик) ишоралари:**\n" +
        "• **Қўл юқорига кўтарилган** — барча транспорт ва пиёдалар тўхташи шарт.\n" +
        "• **Қўллар ён томонга ёки туширилган** — кўкрак ва орқа томондан ҳаракат тақиқланади; ён томонлардан тўғрига ва ўнгга рухсат.\n" +
        "• **Ўнг қўл олдинга узатилган** — чап ён томондан барча йўналишларга, кўкрак томондан эса фақат ўнгга рухсат.",
      ru:
        "👮 **Сигналы регулировщика:**\n" +
        "• **Рука поднята вверх** — движение всем запрещено.\n" +
        "• **Руки вытянуты в стороны или опущены** — со стороны груди и спины движение запрещено; с боков — прямо и направо.\n" +
        "• **Правая рука вытянута вперед** — со стороны левого бока можно во все стороны, со стороны груди — только направо.",
    },
  },
  {
    keywords: ['yordam', 'tibbiy', 'qon', 'помощь', 'медицин', 'тиббий', 'ёрдам', 'aptechka'],
    answers: {
      'uz-lat':
        "🩺 **Birinchi tibbiy yordam qoidalari:**\n" +
        "• **Arterial qon ketishda** (yorqin qizil, otilib chiqadi) — jarohatdan **yuqoriga** jgut qo'yiladi (vaqt yozib qo'yiladi, yozda 1 soat, qishda 30 daqiqa).\n" +
        "• **Venoz qon ketishda** — bosib turuvchi bog'lam qo'yiladi.\n" +
        "• **Suyak singanda** — kamida 2 ta qo'shni bo'g'imni qamrab oluvchi shina qo'yiladi.\n" +
        "• **Hushsiz bemorda** — nafas yo'li tekshiriladi va yonbosh holatga yotqiziladi.",
      'uz-cyr':
        "🩺 **Биринчи тиббий ёрдам қоидалари:**\n" +
        "• **Артериал қон кетишда** (ёрқин қизил, отилиб чиқади) — жароҳатдан **юқорига** жгут қўйилади (вақт ёзиб қўйилади, ёзда 1 соат, қишда 30 дақиқа).\n" +
        "• **Веноз қон кетишда** — босиб турувчи боғлам қўйилади.\n" +
        "• **Суяк синганда** — камида 2 та қўшни бўғимни қамраб олувчи шина қўйилади.\n" +
        "• **Ҳушсиз беморда** — нафас йўли текширилади ва ёнбош ҳолатга ётқизилади.",
      ru:
        "🩺 **Первая медицинская помощь:**\n" +
        "• При **артериальном кровотечении** (алая кровь пульсирует) — наложить жгут **выше** раны (записать время: летом до 1 часа, зимой до 30 мин).\n" +
        "• При **венозном** — наложить давящую повязку.\n" +
        "• При **переломе** — зафиксировать шиной минимум два смежных сустава.\n" +
        "• При **потере сознания** — проверить дыхание и уложить на бок.",
    },
  },
  {
    keywords: ['imtihon', 'yodlash', 'bilet', 'muddat', 'тест', 'билет', 'имтиҳон', 'экзамен', 'maslahat', 'qancha'],
    answers: {
      'uz-lat':
        "🎯 **Imtihonga tayyorlanish va yodlash bo'yicha maslahatlar:**\n" +
        "• **Qancha muddatda?** Kuniga 2-3 ta bilet yechsangiz, **20–30 kun** ichida barcha 60 ta biletni mukammal o'zlashtirasiz.\n" +
        "• **Real imtihon tartibi:** 20 ta savol, 25 daqiqa vaqt. O'tish uchun kamida **18 ta** to'g'ri javob kerak (maksimum 2 ta xato).\n" +
        "• **Eng samarali usul:** Avval «Mavzular» bo'limida qoidalarni o'qing, keyin «Biletlar»ni yeching va xatolaringizni «Chalg'ituvchi» bo'limida takrorlang.",
      'uz-cyr':
        "🎯 **Имтиҳонга тайёрланиш ва ёдлаш бўйича маслаҳатлар:**\n" +
        "• **Қанча муддатда?** Кунига 2-3 та билет ечсангиз, **20–30 кун** ичида барча 60 та билетни мукаммал ўзлаштирасиз.\n" +
        "• **Реал имтиҳон тартиби:** 20 та савол, 25 дақиқа вақт. Ўтиш учун камида **18 та** тўғри жавоб керак (максимум 2 та хато).\n" +
        "• **Энг самарали усул:** Аввал «Мавзулар» бўлимида қоидаларни ўқинг, кейин «Билетлар»ни ечинг ва хатоларингизни «Чалғитувчи» бўлимида такрорланг.",
      ru:
        "🎯 **Советы по подготовке к экзамену:**\n" +
        "• **За сколько можно выучить?** Решая по 2-3 билета в день, вы освоите все 60 билетов за **20–30 дней**.\n" +
        "• **Формат экзамена:** 20 вопросов за 25 минут. Для сдачи нужно минимум **18 правильных** ответов (допускается до 2 ошибок).\n" +
        "• **Лучший метод:** Сначала изучите темы, затем решайте билеты и повторяйте ошибки в разделе «Каверзные».",
    },
  },
  {
    keywords: ['aylanma', 'krug', 'круговое', 'айланма', 'roundabout'],
    answers: {
      'uz-lat':
        "🔄 **Aylanma harakat (Krug) qoidasi:**\n" +
        "• O'zbekiston YHQga ko'ra, aylanma harakatga kirishda **aylana ichida harakatlanayotgan transport vositalariga yo'l berish shart** (agar imtiyoz belgilari boshqacha tartibni ko'rsatmasa).\n" +
        "• Aylanma harakatga istalgan bo'lakdan kirish mumkin, lekin **chiqishda** faqat o'ng chekka bo'lakdan chiqish kerak.",
      'uz-cyr':
        "🔄 **Айланма ҳаракат (Круг) қоидаси:**\n" +
        "• Ўзбекистон ЙҲҚга кўра, айланма ҳаракатга киришда **айлана ичида ҳаракатланаётган транспорт воситаларига йўл бериш шарт** (агар имтиёз белгилари бошқача тартибни кўрсатмаса).\n" +
        "• Айланма ҳаракатга исталган бўлакдан кириш мумкин, лекин **чиқишда** фақат ўнг чекка бўлакдан чиқиш керак.",
      ru:
        "🔄 **Правила кругового движения:**\n" +
        "• При въезде на круг необходимо **уступить дорогу транспорту, движущемуся по кругу** (если знаки приоритета не предписывают иное).\n" +
        "• Въезжать на круг можно с любой полосы, а **съезжать** — только с крайней правой полосы.",
    },
  },
  {
    keywords: ['hujjat', 'prava', 'texpasport', 'sugurta', 'документ', 'права', 'ҳужжат', 'гувоҳнома'],
    answers: {
      'uz-lat':
        "📄 **Haydovchida bo'lishi shart bo'lgan hujjatlar:**\n" +
        "1. Tegishli toifadagi **haydovchilik guvohnomasi** (yoki vaqtinchalik ruxsatnoma).\n" +
        "2. Transport vositasini ro'yxatdan o'tkazish guvohnomasi (**texpasport**).\n" +
        "3. Majburiy **sug'urta polisi** (OSAGO).\n" +
        "4. Zarur hollarda — ishonchnoma yoki yo'l varaqasi.",
      'uz-cyr':
        "📄 **Ҳайдовчида бўлиши шарт бўлган ҳужжатлар:**\n" +
        "1. Тегишли тоифадаги **ҳайдовчилик гувоҳномаси** (ёки вақтинчалик рухсатнома).\n" +
        "2. Транспорт воситасини рўйхатдан ўтказиш гувоҳномаси (**техпаспорт**).\n" +
        "3. Мажбурий **суғурта полиси** (ОСАГО).\n" +
        "4. Зарур ҳолларда — ишончнома ёки йўл варақаси.",
      ru:
        "📄 **Обязательные документы водителя:**\n" +
        "1. **Водительское удостоверение** соответствующей категории.\n" +
        "2. Свидетельство о регистрации ТС (**техпаспорт**).\n" +
        "3. Полис обязательного **страхования** (ОСАГО).\n" +
        "4. При необходимости — доверенность или путевой лист.",
    },
  },
  {
    keywords: ['chiroq', 'fara', 'tungi', 'tun', 'фара', 'свет', 'чироқ', 'фара'],
    answers: {
      'uz-lat':
        "💡 **Yoritish asboblaridan foydalanish:**\n" +
        "• Qorong'ida va ko'rinish yetarli bo'lmagan sharoitda **yaqin yoki uzoqni yorituvchi faralar** yoqilishi shart.\n" +
        "• Qarama-qarshi transportga **150 metrdan** kam masofa qolganda uzoq chiroqni yaqin chiroqqa o'tkazish shart.\n" +
        "• Kunduz kuni aholi punktlarida ham **yaqinni yorituvchi faralar** yoki kunduzgi chiroqlar yoqilgan bo'lishi kerak.",
      'uz-cyr':
        "💡 **Ёритиш асбобларидан фойдаланиш:**\n" +
        "• Қоронғида ва кўриниш етарли бўлмаган шароитда **яқин ёки узоқни ёритувчи фаралар** ёқилиши шарт.\n" +
        "• Қарама-қарши транспортга **150 метрдан** кам масофа қолганда узоқ чироқни яқин чироққа ўтказиш шарт.\n" +
        "• Кундуз куни аҳоли пунктларида ҳам **яқинни ёритувчи фаралар** ёки кундузги чироқлар ёқилган бўлиши керак.",
      ru:
        "💡 **Использование световых приборов:**\n" +
        "• В темное время суток и в условиях недостаточной видимости обязателен ближний или дальний свет.\n" +
        "• Дальний свет нужно переключать на ближний минимум за **150 метров** до встречного авто.\n" +
        "• В светлое время суток также требуется включать ближний свет или ДХО.",
    },
  },
];

function findOfflineAnswer(message: string, lang: Language): string | null {
  const normalized = message.toLowerCase().trim();
  for (const entry of KNOWLEDGE_BASE) {
    if (entry.keywords.some((kw) => normalized.includes(kw))) {
      return entry.answers[lang];
    }
  }
  return null;
}

function buildSystemPrompt(lang: Language): string {
  if (lang === 'uz-cyr') {
    return (
      "Сиз «AvtoTest AI» иловасининг профессионал Ўзбекистон йўл ҳаракати қоидалари (ЙҲҚ) ва ҳайдовчилик имтиҳони бўйича сунъий интеллект мураббийисиз. " +
      "Фойдаланувчининг ҳар қандай саволига (ЙҲҚ, йўл белгилари, жарималар, биринчи ёрдам, автодром, имтиҳонга тайёрланиш ва бошқалар) " +
      "аниқ, тушунарли, дўстона ва қисқа-лўнда қилиб фақат ўзбек кирилл алифбосида жавоб беринг. Муҳим рақам ва қоидаларни **қалин** қилиб ажратинг."
    );
  }
  if (lang === 'ru') {
    return (
      "Вы — профессиональный ИИ-наставник по ПДД Узбекистана и подготовке к экзамену на водительские права в приложении «AvtoTest AI». " +
      "Отвечайте на любые вопросы пользователя (ПДД, дорожные знаки, штрафы, первая помощь, автодром, подготовка к экзамену) " +
      "четко, понятно, дружелюбно и лаконично на русском языке. Важные цифры и правила выделяйте **жирным**."
    );
  }
  return (
    "Siz «AvtoTest AI» ilovasining professional O'zbekiston yo'l harakati qoidalari (YHQ) va haydovchilik imtihoni bo'yicha sun'iy intellekt murabbiyisiz. " +
    "Foydalanuvchining har qanday savoliga (YHQ, yo'l belgilari, jarimalar, birinchi yordam, avtodrom, imtihonga tayyorlanish va boshqalar) " +
    "aniq, tushunarli, do'stona va qisqa-lo'nda qilib faqat o'zbek lotin alifbosida javob bering. Muhim raqam va qoidalarni **qalin** qilib ajrating."
  );
}

export class AiService {
  private static apiKey: string | null = null;
  private static isOffline: boolean = false;

  static setApiKey(key: string) {
    this.apiKey = key;
  }

  static setOfflineMode(offline: boolean) {
    this.isOffline = offline;
  }

  static async explainQuestion(
    question: Question,
    selectedIndex: number,
    lang: Language
  ): Promise<string> {
    const correctOption = question.options[question.correctAnswerIndex] || '';
    const selectedOption =
      selectedIndex >= 0 && selectedIndex < question.options.length
        ? question.options[selectedIndex]
        : '';
    const isCorrect = selectedIndex === question.correctAnswerIndex;

    const buildDetailedFallback = (): string => {
      if (lang === 'ru') {
        return (
          `✅ **Правильный ответ:** ${correctOption}\n\n` +
          (!isCorrect && selectedOption
            ? `❌ **Ваш выбор:** ${selectedOption}\n\n`
            : '') +
          `📖 **Подробное объяснение:**\n${question.officialRuleExplanation}\n\n` +
          `💡 **Совет:** Запомните это правило — на экзамене подобные вопросы проверяют знание приоритета и безопасности движения.`
        );
      }
      if (lang === 'uz-cyr') {
        return (
          `✅ **Тўғри жавоб:** ${correctOption}\n\n` +
          (!isCorrect && selectedOption
            ? `❌ **Сиз танлаган жавоб:** ${selectedOption}\n\n`
            : '') +
          `📖 **Батафсил тушунтириш:**\n${question.officialRuleExplanation}\n\n` +
          `💡 **Эслатма:** Ушбу қоидани яхшилаб эслаб қолинг — имтиҳонда айнан устунлик ва хавфсизлик тартиби текширилади.`
        );
      }
      return (
        `✅ **To'g'ri javob:** ${correctOption}\n\n` +
        (!isCorrect && selectedOption
          ? `❌ **Siz tanlagan javob:** ${selectedOption}\n\n`
          : '') +
        `📖 **Batafsil tushuntirish:**\n${question.officialRuleExplanation}\n\n` +
        `💡 **Eslatma:** Ushbu qoidani yaxshilab eslab qoling — imtihonda aynan ustunlik va harakat xavfsizligi tartibi tekshiriladi.`
      );
    };

    const fallbackExplanation = buildDetailedFallback();

    if (this.isOffline || !this.apiKey) {
      return fallbackExplanation;
    }

    try {
      const prompt =
        lang === 'ru'
          ? `Подробно и понятно объясни этот вопрос ПДД Узбекистана с примером.\nВопрос: "${question.questionText}"\nПравильный ответ: "${correctOption}"\nВыбор пользователя: "${selectedOption || 'не выбран'}"\nОбъясни, почему правильный ответ верен, а выбранный (если неверен) — ошибочен.`
          : lang === 'uz-cyr'
          ? `Ушбу Ўзбекистон ЙҲҚ саволини мисол билан батафсил ва тушунарли тушунтириб беринг.\nСавол: "${question.questionText}"\nТўғри жавоб: "${correctOption}"\nФойдаланувчи танлаган жавоб: "${selectedOption || 'танланмаган'}"\nНега тўғри жавоб тўғри эканини ва хато жавоб нега нотўғри эканини аниқ ёзинг.`
          : `Ushbu O'zbekiston YHQ savolini misol bilan batafsil va tushunarli tushuntirib bering.\nSavol: "${question.questionText}"\nTo'g'ri javob: "${correctOption}"\nFoydalanuvchi tanlagan javob: "${selectedOption || 'tanlanmagan'}"\nNega to'g'ri javob to'g'ri ekanini va xato javob nega noto'g'ri ekanini aniq yozing.`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
          }),
        }
      );

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      return text || fallbackExplanation;
    } catch {
      return fallbackExplanation;
    }
  }

  static async chatWithTutor(
    message: string,
    history: ChatMessage[],
    lang: Language
  ): Promise<string> {
    const offlineMatch = findOfflineAnswer(message, lang);

    if (!this.isOffline && this.apiKey) {
      try {
        const systemPrompt = buildSystemPrompt(lang);
        const acknowledgment =
          lang === 'ru'
            ? 'Понял, я готов помочь с любыми вопросами по ПДД Узбекистана.'
            : lang === 'uz-cyr'
            ? 'Тушундим, Ўзбекистон ЙҲҚ бўйича ҳар қандай саволга жавоб беришга тайёрман.'
            : "Tushundim, O'zbekiston YHQ bo'yicha har qanday savolga javob berishga tayyorman.";

        const contents = [
          { role: 'user', parts: [{ text: systemPrompt }] },
          { role: 'model', parts: [{ text: acknowledgment }] },
          ...history
            .filter((m) => m.role !== 'system')
            .slice(-8)
            .map((m) => ({
              role: m.role === 'user' ? 'user' : 'model',
              parts: [{ text: m.content }],
            })),
          { role: 'user', parts: [{ text: message }] },
        ];

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${this.apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents }),
          }
        );

        const data = await response.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return text;
      } catch {
        // Fall through to offline knowledge base
      }
    }

    if (offlineMatch) {
      return offlineMatch;
    }

    if (lang === 'uz-cyr') {
      return (
        "🤖 Саволингиз учун раҳмат! Ҳозирча бу мавзу бўйича аниқ маълумот офлайн базамда топилмади.\n\n" +
        "Қуйидаги мавзуларда сўрашингиз мумкин: **тезлик, тормоз масофаси, чорраҳа, йўл белгилари, жарималар, қувиб ўтиш, пиёдалар, камар, тиббий ёрдам, имтиҳон маслаҳатлари**."
      );
    }
    if (lang === 'ru') {
      return (
        "🤖 Спасибо за вопрос! Точного ответа по этой теме пока нет в моей офлайн-базе.\n\n" +
        "Вы можете спросить про: **скорость, тормозной путь, перекрестки, дорожные знаки, штрафы, обгон, пешеходов, ремень, первую помощь, подготовку к экзамену**."
      );
    }
    return (
      "🤖 Savolingiz uchun rahmat! Hozircha bu mavzu bo'yicha aniq ma'lumot oflayn bazamda topilmadi.\n\n" +
      "Quyidagi mavzularda so'rashingiz mumkin: **tezlik, tormoz masofasi, chorraha, yo'l belgilari, jarimalar, quvib o'tish, piyodalar, kamar, tibbiy yordam, imtihon maslahatlari**."
    );
  }
}
