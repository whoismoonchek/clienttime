// Popular time zones: [city, region] in every language, plus extra words for the search
export const ZONE_NAMES = [
  // USA
  {
    tz: 'America/New_York',
    en: ['New York / Miami / Boston', 'USA (Eastern)'],
    pl: ['Nowy Jork / Miami / Boston', 'USA (wschodni)'],
    uk: ['Нью-Йорк / Маямі / Бостон', 'США (Східний)'],
    ru: ['Нью-Йорк / Майами / Бостон', 'США (Восточное)'],
    tags: 'new york miami boston washington atlanta florida georgia ohio virginia pennsylvania est edt eastern us usa америка сша'
  },
  {
    tz: 'America/Chicago',
    en: ['Chicago / Dallas / Houston', 'USA (Central)'],
    pl: ['Chicago / Dallas / Houston', 'USA (centralny)'],
    uk: ["Чикаго / Даллас / Х'юстон", 'США (Центральний)'],
    ru: ['Чикаго / Даллас / Хьюстон', 'США (Центральное)'],
    tags: 'chicago dallas houston austin texas illinois minneapolis nashville cst cdt central us usa техас сша'
  },
  {
    tz: 'America/Denver',
    en: ['Denver / Salt Lake City', 'USA (Mountain)'],
    pl: ['Denver / Salt Lake City', 'USA (górski)'],
    uk: ['Денвер / Солт-Лейк-Сіті', 'США (Гірський)'],
    ru: ['Денвер / Солт-Лейк-Сити', 'США (Горное)'],
    tags: 'denver colorado utah salt lake city albuquerque mst mdt mountain us usa сша'
  },
  {
    tz: 'America/Phoenix',
    en: ['Phoenix (Arizona)', 'USA (no daylight saving)'],
    pl: ['Phoenix (Arizona)', 'USA (bez czasu letniego)'],
    uk: ['Фінікс (Аризона)', 'США (без літнього часу)'],
    ru: ['Финикс (Аризона)', 'США (без летнего)'],
    tags: 'phoenix arizona tucson mst no dst us usa аризона сша'
  },
  {
    tz: 'America/Los_Angeles',
    en: ['Los Angeles / San Francisco / Seattle', 'USA (Pacific)'],
    pl: ['Los Angeles / San Francisco / Seattle', 'USA (pacyficzny)'],
    uk: ['Лос-Анджелес / Сан-Франциско / Сіетл', 'США (Тихоокеанський)'],
    ru: ['Лос-Анджелес / Сан-Франциско / Сиэтл', 'США (Тихоокеанское)'],
    tags: 'los angeles san francisco seattle las vegas san diego california oregon washington nevada pst pdt pacific la sf калифорния сша'
  },
  {
    tz: 'America/Anchorage',
    en: ['Anchorage (Alaska)', 'USA (Alaska)'],
    pl: ['Anchorage (Alaska)', 'USA (Alaska)'],
    uk: ['Анкоридж (Аляска)', 'США (Аляска)'],
    ru: ['Анкоридж (Аляска)', 'США (Аляска)'],
    tags: 'anchorage alaska akst akdt us usa аляска сша'
  },
  {
    tz: 'Pacific/Honolulu',
    en: ['Honolulu (Hawaii)', 'USA (Hawaii)'],
    pl: ['Honolulu (Hawaje)', 'USA (Hawaje)'],
    uk: ['Гонолулу (Гаваї)', 'США (Гаваї)'],
    ru: ['Гонолулу (Гавайи)', 'США (Гавайи)'],
    tags: 'honolulu hawaii hst us usa гавайи сша'
  },
  // Canada
  {
    tz: 'America/Toronto',
    en: ['Toronto / Montreal / Ottawa', 'Canada (Eastern)'],
    pl: ['Toronto / Montreal / Ottawa', 'Kanada (wschodni)'],
    uk: ['Торонто / Монреаль / Оттава', 'Канада (Східний)'],
    ru: ['Торонто / Монреаль / Оттава', 'Канада (Восточное)'],
    tags: 'toronto montreal ottawa ontario quebec est edt canada канада'
  },
  {
    tz: 'America/Vancouver',
    en: ['Vancouver', 'Canada (Pacific)'],
    pl: ['Vancouver', 'Kanada (pacyficzny)'],
    uk: ['Ванкувер', 'Канада (Тихоокеанський)'],
    ru: ['Ванкувер', 'Канада (Тихоокеанское)'],
    tags: 'vancouver british columbia victoria pst pdt canada канада'
  },
  {
    tz: 'America/Edmonton',
    en: ['Calgary / Edmonton', 'Canada (Mountain)'],
    pl: ['Calgary / Edmonton', 'Kanada (górski)'],
    uk: ['Калгарі / Едмонтон', 'Канада (Гірський)'],
    ru: ['Калгари / Эдмонтон', 'Канада (Горное)'],
    tags: 'calgary edmonton alberta mst mdt canada канада'
  },
  {
    tz: 'America/Winnipeg',
    en: ['Winnipeg', 'Canada (Central)'],
    pl: ['Winnipeg', 'Kanada (centralny)'],
    uk: ['Вінніпег', 'Канада (Центральний)'],
    ru: ['Виннипег', 'Канада (Центральное)'],
    tags: 'winnipeg manitoba cst cdt canada канада'
  },
  {
    tz: 'America/Halifax',
    en: ['Halifax', 'Canada (Atlantic)'],
    pl: ['Halifax', 'Kanada (atlantycki)'],
    uk: ['Галіфакс', 'Канада (Атлантичний)'],
    ru: ['Галифакс', 'Канада (Атлантическое)'],
    tags: 'halifax nova scotia ast adt atlantic canada канада'
  },
  {
    tz: 'America/St_Johns',
    en: ["St. John's", 'Canada (Newfoundland)'],
    pl: ["St. John's", 'Kanada (Nowa Fundlandia)'],
    uk: ['Сент-Джонс', 'Канада (Ньюфаундленд)'],
    ru: ['Сент-Джонс', 'Канада (Ньюфаундленд)'],
    tags: 'st johns newfoundland nst ndt canada канада'
  },
  // Europe
  {
    tz: 'Europe/London',
    en: ['London / Manchester', 'United Kingdom'],
    pl: ['Londyn / Manchester', 'Wielka Brytania'],
    uk: ['Лондон / Манчестер', 'Велика Британія'],
    ru: ['Лондон / Манчестер', 'Великобритания'],
    tags: 'london manchester uk united kingdom britain gmt bst england великобритания англия'
  },
  {
    tz: 'Europe/Dublin',
    en: ['Dublin', 'Ireland'],
    pl: ['Dublin', 'Irlandia'],
    uk: ['Дублін', 'Ірландія'],
    ru: ['Дублин', 'Ирландия'],
    tags: 'dublin ireland gmt ist ирландия'
  },
  {
    tz: 'Europe/Lisbon',
    en: ['Lisbon', 'Portugal'],
    pl: ['Lizbona', 'Portugalia'],
    uk: ['Лісабон', 'Португалія'],
    ru: ['Лиссабон', 'Португалия'],
    tags: 'lisbon portugal wet west португалия'
  },
  {
    tz: 'Europe/Warsaw',
    en: ['Warsaw / Wrocław / Kraków', 'Poland'],
    pl: ['Warszawa / Wrocław / Kraków', 'Polska'],
    uk: ['Варшава / Вроцлав / Краків', 'Польща'],
    ru: ['Варшава / Вроцлав / Краков', 'Польша'],
    tags: 'warsaw wroclaw krakow gdansk poland cet cest польша вроцлав варшава'
  },
  {
    tz: 'Europe/Berlin',
    en: ['Berlin / Munich / Frankfurt', 'Germany'],
    pl: ['Berlin / Monachium / Frankfurt', 'Niemcy'],
    uk: ['Берлін / Мюнхен / Франкфурт', 'Німеччина'],
    ru: ['Берлин / Мюнхен / Франкфурт', 'Германия'],
    tags: 'berlin munich frankfurt hamburg germany cet cest германия мюнхен'
  },
  {
    tz: 'Europe/Paris',
    en: ['Paris', 'France'],
    pl: ['Paryż', 'Francja'],
    uk: ['Париж', 'Франція'],
    ru: ['Париж', 'Франция'],
    tags: 'paris france cet cest франция'
  },
  {
    tz: 'Europe/Madrid',
    en: ['Madrid / Barcelona', 'Spain'],
    pl: ['Madryt / Barcelona', 'Hiszpania'],
    uk: ['Мадрид / Барселона', 'Іспанія'],
    ru: ['Мадрид / Барселона', 'Испания'],
    tags: 'madrid barcelona spain cet cest испания'
  },
  {
    tz: 'Europe/Rome',
    en: ['Rome / Milan', 'Italy'],
    pl: ['Rzym / Mediolan', 'Włochy'],
    uk: ['Рим / Мілан', 'Італія'],
    ru: ['Рим / Милан', 'Италия'],
    tags: 'rome milan italy cet cest италия'
  },
  {
    tz: 'Europe/Amsterdam',
    en: ['Amsterdam', 'Netherlands'],
    pl: ['Amsterdam', 'Holandia'],
    uk: ['Амстердам', 'Нідерланди'],
    ru: ['Амстердам', 'Нидерланды'],
    tags: 'amsterdam netherlands holland cet cest нидерланды голландия'
  },
  {
    tz: 'Europe/Prague',
    en: ['Prague', 'Czechia'],
    pl: ['Praga', 'Czechy'],
    uk: ['Прага', 'Чехія'],
    ru: ['Прага', 'Чехия'],
    tags: 'prague czechia czech republic cet cest чехия'
  },
  {
    tz: 'Europe/Vienna',
    en: ['Vienna', 'Austria'],
    pl: ['Wiedeń', 'Austria'],
    uk: ['Відень', 'Австрія'],
    ru: ['Вена', 'Австрия'],
    tags: 'vienna austria cet cest австрия'
  },
  {
    tz: 'Europe/Zurich',
    en: ['Zurich / Geneva', 'Switzerland'],
    pl: ['Zurych / Genewa', 'Szwajcaria'],
    uk: ['Цюрих / Женева', 'Швейцарія'],
    ru: ['Цюрих / Женева', 'Швейцария'],
    tags: 'zurich geneva switzerland cet cest швейцария'
  },
  {
    tz: 'Europe/Stockholm',
    en: ['Stockholm', 'Sweden'],
    pl: ['Sztokholm', 'Szwecja'],
    uk: ['Стокгольм', 'Швеція'],
    ru: ['Стокгольм', 'Швеция'],
    tags: 'stockholm sweden cet cest швеция'
  },
  {
    tz: 'Europe/Kyiv',
    en: ['Kyiv / Lviv / Odesa', 'Ukraine'],
    pl: ['Kijów / Lwów / Odessa', 'Ukraina'],
    uk: ['Київ / Львів / Одеса', 'Україна'],
    ru: ['Киев / Львов / Одесса', 'Украина'],
    tags: 'kyiv kiev lviv odesa kharkiv ukraine eet eest украина киев'
  },
  {
    tz: 'Europe/Bucharest',
    en: ['Bucharest', 'Romania'],
    pl: ['Bukareszt', 'Rumunia'],
    uk: ['Бухарест', 'Румунія'],
    ru: ['Бухарест', 'Румыния'],
    tags: 'bucharest romania eet eest румыния'
  },
  {
    tz: 'Europe/Athens',
    en: ['Athens', 'Greece'],
    pl: ['Ateny', 'Grecja'],
    uk: ['Афіни', 'Греція'],
    ru: ['Афины', 'Греция'],
    tags: 'athens greece eet eest греция'
  },
  {
    tz: 'Europe/Helsinki',
    en: ['Helsinki', 'Finland'],
    pl: ['Helsinki', 'Finlandia'],
    uk: ['Гельсінкі', 'Фінляндія'],
    ru: ['Хельсинки', 'Финляндия'],
    tags: 'helsinki finland eet eest финляндия'
  },
  {
    tz: 'Europe/Istanbul',
    en: ['Istanbul', 'Türkiye'],
    pl: ['Stambuł', 'Turcja'],
    uk: ['Стамбул', 'Туреччина'],
    ru: ['Стамбул', 'Турция'],
    tags: 'istanbul turkey trt турция'
  },
  {
    tz: 'Europe/Moscow',
    en: ['Moscow', 'Russia'],
    pl: ['Moskwa', 'Rosja'],
    uk: ['Москва', 'Росія'],
    ru: ['Москва', 'Россия'],
    tags: 'moscow msk russia россия'
  },
  {
    tz: 'Asia/Tbilisi',
    en: ['Tbilisi', 'Georgia'],
    pl: ['Tbilisi', 'Gruzja'],
    uk: ['Тбілісі', 'Грузія'],
    ru: ['Тбилиси', 'Грузия'],
    tags: 'tbilisi georgia get грузия'
  },
  {
    tz: 'Asia/Yerevan',
    en: ['Yerevan', 'Armenia'],
    pl: ['Erywań', 'Armenia'],
    uk: ['Єреван', 'Вірменія'],
    ru: ['Ереван', 'Армения'],
    tags: 'yerevan armenia amt армения'
  },
  {
    tz: 'Asia/Almaty',
    en: ['Almaty / Astana', 'Kazakhstan'],
    pl: ['Ałmaty / Astana', 'Kazachstan'],
    uk: ['Алмати / Астана', 'Казахстан'],
    ru: ['Алматы / Астана', 'Казахстан'],
    tags: 'almaty astana kazakhstan казахстан'
  },
  // Asia, Middle East, Oceania
  {
    tz: 'Asia/Dubai',
    en: ['Dubai / Abu Dhabi', 'UAE'],
    pl: ['Dubaj / Abu Zabi', 'ZEA'],
    uk: ['Дубай / Абу-Дабі', 'ОАЕ'],
    ru: ['Дубай / Абу-Даби', 'ОАЭ'],
    tags: 'dubai abu dhabi uae gst оаэ дубай'
  },
  {
    tz: 'Asia/Jerusalem',
    en: ['Tel Aviv / Jerusalem', 'Israel'],
    pl: ['Tel Awiw / Jerozolima', 'Izrael'],
    uk: ['Тель-Авів / Єрусалим', 'Ізраїль'],
    ru: ['Тель-Авив / Иерусалим', 'Израиль'],
    tags: 'tel aviv jerusalem israel израиль'
  },
  {
    tz: 'Asia/Kolkata',
    en: ['Delhi / Mumbai / Bangalore', 'India'],
    pl: ['Delhi / Mumbaj / Bangalur', 'Indie'],
    uk: ['Делі / Мумбаї / Бангалор', 'Індія'],
    ru: ['Дели / Мумбаи / Бангалор', 'Индия'],
    tags: 'delhi mumbai bangalore india ist индия'
  },
  {
    tz: 'Asia/Bangkok',
    en: ['Bangkok', 'Thailand'],
    pl: ['Bangkok', 'Tajlandia'],
    uk: ['Бангкок', 'Таїланд'],
    ru: ['Бангкок', 'Таиланд'],
    tags: 'bangkok thailand ict таиланд'
  },
  {
    tz: 'Asia/Makassar',
    en: ['Bali (Denpasar)', 'Indonesia'],
    pl: ['Bali (Denpasar)', 'Indonezja'],
    uk: ['Балі (Денпасар)', 'Індонезія'],
    ru: ['Бали (Денпасар)', 'Индонезия'],
    tags: 'bali denpasar indonesia wita бали индонезия'
  },
  {
    tz: 'Asia/Singapore',
    en: ['Singapore', 'Singapore'],
    pl: ['Singapur', 'Singapur'],
    uk: ['Сінгапур', 'Сінгапур'],
    ru: ['Сингапур', 'Сингапур'],
    tags: 'singapore sgt сингапур'
  },
  {
    tz: 'Asia/Hong_Kong',
    en: ['Hong Kong', 'Hong Kong'],
    pl: ['Hongkong', 'Hongkong'],
    uk: ['Гонконг', 'Гонконг'],
    ru: ['Гонконг', 'Гонконг'],
    tags: 'hong kong hkt гонконг'
  },
  {
    tz: 'Asia/Shanghai',
    en: ['Shanghai / Beijing', 'China'],
    pl: ['Szanghaj / Pekin', 'Chiny'],
    uk: ['Шанхай / Пекін', 'Китай'],
    ru: ['Шанхай / Пекин', 'Китай'],
    tags: 'shanghai beijing china cst китай'
  },
  {
    tz: 'Asia/Seoul',
    en: ['Seoul', 'South Korea'],
    pl: ['Seul', 'Korea Południowa'],
    uk: ['Сеул', 'Південна Корея'],
    ru: ['Сеул', 'Южная Корея'],
    tags: 'seoul korea kst корея'
  },
  {
    tz: 'Asia/Tokyo',
    en: ['Tokyo', 'Japan'],
    pl: ['Tokio', 'Japonia'],
    uk: ['Токіо', 'Японія'],
    ru: ['Токио', 'Япония'],
    tags: 'tokyo osaka japan jst япония'
  },
  {
    tz: 'Australia/Sydney',
    en: ['Sydney / Melbourne', 'Australia (East)'],
    pl: ['Sydney / Melbourne', 'Australia (wschód)'],
    uk: ['Сідней / Мельбурн', 'Австралія (Схід)'],
    ru: ['Сидней / Мельбурн', 'Австралия (Восток)'],
    tags: 'sydney melbourne australia aest aedt австралия'
  },
  {
    tz: 'Australia/Brisbane',
    en: ['Brisbane', 'Australia (Queensland)'],
    pl: ['Brisbane', 'Australia (Queensland)'],
    uk: ['Брисбен', 'Австралія (Квінсленд)'],
    ru: ['Брисбен', 'Австралия (Квинсленд)'],
    tags: 'brisbane australia aest австралия'
  },
  {
    tz: 'Australia/Perth',
    en: ['Perth', 'Australia (West)'],
    pl: ['Perth', 'Australia (zachód)'],
    uk: ['Перт', 'Австралія (Захід)'],
    ru: ['Перт', 'Австралия (Запад)'],
    tags: 'perth australia awst австралия'
  },
  {
    tz: 'Pacific/Auckland',
    en: ['Auckland', 'New Zealand'],
    pl: ['Auckland', 'Nowa Zelandia'],
    uk: ['Окленд', 'Нова Зеландія'],
    ru: ['Окленд', 'Новая Зеландия'],
    tags: 'auckland new zealand nzst nzdt новая зеландия'
  },
  // Latin America & Africa
  {
    tz: 'America/Mexico_City',
    en: ['Mexico City', 'Mexico'],
    pl: ['Meksyk', 'Meksyk'],
    uk: ['Мехіко', 'Мексика'],
    ru: ['Мехико', 'Мексика'],
    tags: 'mexico city mexico cst мексика'
  },
  {
    tz: 'America/Bogota',
    en: ['Bogotá', 'Colombia'],
    pl: ['Bogota', 'Kolumbia'],
    uk: ['Богота', 'Колумбія'],
    ru: ['Богота', 'Колумбия'],
    tags: 'bogota colombia cot колумбия'
  },
  {
    tz: 'America/Sao_Paulo',
    en: ['São Paulo / Rio', 'Brazil'],
    pl: ['São Paulo / Rio', 'Brazylia'],
    uk: ['Сан-Паулу / Ріо', 'Бразилія'],
    ru: ['Сан-Паулу / Рио', 'Бразилия'],
    tags: 'sao paulo rio de janeiro brazil brt бразилия'
  },
  {
    tz: 'America/Argentina/Buenos_Aires',
    en: ['Buenos Aires', 'Argentina'],
    pl: ['Buenos Aires', 'Argentyna'],
    uk: ['Буенос-Айрес', 'Аргентина'],
    ru: ['Буэнос-Айрес', 'Аргентина'],
    tags: 'buenos aires argentina art аргентина'
  },
  {
    tz: 'Africa/Johannesburg',
    en: ['Johannesburg / Cape Town', 'South Africa'],
    pl: ['Johannesburg / Kapsztad', 'RPA'],
    uk: ['Йоганнесбург / Кейптаун', 'ПАР'],
    ru: ['Йоханнесбург / Кейптаун', 'ЮАР'],
    tags: 'johannesburg cape town south africa sast юар'
  },
  {
    tz: 'UTC',
    en: ['UTC / GMT', 'World time'],
    pl: ['UTC / GMT', 'Czas uniwersalny'],
    uk: ['UTC / GMT', 'Всесвітній час'],
    ru: ['UTC / GMT', 'Всемирное время'],
    tags: 'utc gmt greenwich universal'
  }
];
