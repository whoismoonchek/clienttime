// Time zone list and helpers
const CURATED_ZONES = [
  // USA
  { tz: 'America/New_York', city: 'Нью-Йорк / Майами / Бостон', region: 'США (Восточное)', tags: 'new york miami boston washington atlanta florida georgia ohio virginia pennsylvania est edt eastern us usa америка сша' },
  { tz: 'America/Chicago', city: 'Чикаго / Даллас / Хьюстон', region: 'США (Центральное)', tags: 'chicago dallas houston austin texas illinois minneapolis nashville cst cdt central us usa техас сша' },
  { tz: 'America/Denver', city: 'Денвер / Солт-Лейк-Сити', region: 'США (Горное)', tags: 'denver colorado utah salt lake city albuquerque mst mdt mountain us usa сша' },
  { tz: 'America/Phoenix', city: 'Финикс (Аризона)', region: 'США (без летнего)', tags: 'phoenix arizona tucson mst no dst us usa аризона сша' },
  { tz: 'America/Los_Angeles', city: 'Лос-Анджелес / Сан-Франциско / Сиэтл', region: 'США (Тихоокеанское)', tags: 'los angeles san francisco seattle las vegas san diego california oregon washington nevada pst pdt pacific la sf калифорния сша' },
  { tz: 'America/Anchorage', city: 'Анкоридж (Аляска)', region: 'США (Аляска)', tags: 'anchorage alaska akst akdt us usa аляска сша' },
  { tz: 'Pacific/Honolulu', city: 'Гонолулу (Гавайи)', region: 'США (Гавайи)', tags: 'honolulu hawaii hst us usa гавайи сша' },

  // Canada
  { tz: 'America/Toronto', city: 'Торонто / Монреаль / Оттава', region: 'Канада (Восточное)', tags: 'toronto montreal ottawa ontario quebec est edt canada канада' },
  { tz: 'America/Vancouver', city: 'Ванкувер', region: 'Канада (Тихоокеанское)', tags: 'vancouver british columbia victoria pst pdt canada канада' },
  { tz: 'America/Edmonton', city: 'Калгари / Эдмонтон', region: 'Канада (Горное)', tags: 'calgary edmonton alberta mst mdt canada канада' },
  { tz: 'America/Winnipeg', city: 'Виннипег', region: 'Канада (Центральное)', tags: 'winnipeg manitoba cst cdt canada канада' },
  { tz: 'America/Halifax', city: 'Галифакс', region: 'Канада (Атлантическое)', tags: 'halifax nova scotia ast adt atlantic canada канада' },
  { tz: 'America/St_Johns', city: 'Сент-Джонс', region: 'Канада (Ньюфаундленд)', tags: 'st johns newfoundland nst ndt canada канада' },

  // Europe
  { tz: 'Europe/London', city: 'Лондон / Манчестер', region: 'Великобритания', tags: 'london manchester uk united kingdom britain gmt bst england великобритания англия' },
  { tz: 'Europe/Dublin', city: 'Дублин', region: 'Ирландия', tags: 'dublin ireland gmt ist ирландия' },
  { tz: 'Europe/Lisbon', city: 'Лиссабон', region: 'Португалия', tags: 'lisbon portugal wet west португалия' },
  { tz: 'Europe/Warsaw', city: 'Варшава / Вроцлав / Краков', region: 'Польша', tags: 'warsaw wroclaw krakow gdansk poland cet cest польша вроцлав варшава' },
  { tz: 'Europe/Berlin', city: 'Берлин / Мюнхен / Франкфурт', region: 'Германия', tags: 'berlin munich frankfurt hamburg germany cet cest германия мюнхен' },
  { tz: 'Europe/Paris', city: 'Париж', region: 'Франция', tags: 'paris france cet cest франция' },
  { tz: 'Europe/Madrid', city: 'Мадрид / Барселона', region: 'Испания', tags: 'madrid barcelona spain cet cest испания' },
  { tz: 'Europe/Rome', city: 'Рим / Милан', region: 'Италия', tags: 'rome milan italy cet cest италия' },
  { tz: 'Europe/Amsterdam', city: 'Амстердам', region: 'Нидерланды', tags: 'amsterdam netherlands holland cet cest нидерланды голландия' },
  { tz: 'Europe/Prague', city: 'Прага', region: 'Чехия', tags: 'prague czechia czech republic cet cest чехия' },
  { tz: 'Europe/Vienna', city: 'Вена', region: 'Австрия', tags: 'vienna austria cet cest австрия' },
  { tz: 'Europe/Zurich', city: 'Цюрих / Женева', region: 'Швейцария', tags: 'zurich geneva switzerland cet cest швейцария' },
  { tz: 'Europe/Stockholm', city: 'Стокгольм', region: 'Швеция', tags: 'stockholm sweden cet cest швеция' },
  { tz: 'Europe/Kyiv', city: 'Киев / Львов / Одесса', region: 'Украина', tags: 'kyiv kiev lviv odesa kharkiv ukraine eet eest украина киев' },
  { tz: 'Europe/Bucharest', city: 'Бухарест', region: 'Румыния', tags: 'bucharest romania eet eest румыния' },
  { tz: 'Europe/Athens', city: 'Афины', region: 'Греция', tags: 'athens greece eet eest греция' },
  { tz: 'Europe/Helsinki', city: 'Хельсинки', region: 'Финляндия', tags: 'helsinki finland eet eest финляндия' },
  { tz: 'Europe/Istanbul', city: 'Стамбул', region: 'Турция', tags: 'istanbul turkey trt турция' },
  { tz: 'Europe/Moscow', city: 'Москва', region: 'Россия', tags: 'moscow msk russia россия' },
  { tz: 'Asia/Tbilisi', city: 'Тбилиси', region: 'Грузия', tags: 'tbilisi georgia get грузия' },
  { tz: 'Asia/Yerevan', city: 'Ереван', region: 'Армения', tags: 'yerevan armenia amt армения' },
  { tz: 'Asia/Almaty', city: 'Алматы / Астана', region: 'Казахстан', tags: 'almaty astana kazakhstan казахстан' },

  // Asia, Middle East, Oceania
  { tz: 'Asia/Dubai', city: 'Дубай / Абу-Даби', region: 'ОАЭ', tags: 'dubai abu dhabi uae gst оаэ дубай' },
  { tz: 'Asia/Jerusalem', city: 'Тель-Авив / Иерусалим', region: 'Израиль', tags: 'tel aviv jerusalem israel израиль' },
  { tz: 'Asia/Kolkata', city: 'Дели / Мумбаи / Бангалор', region: 'Индия', tags: 'delhi mumbai bangalore india ist индия' },
  { tz: 'Asia/Bangkok', city: 'Бангкок', region: 'Таиланд', tags: 'bangkok thailand ict таиланд' },
  { tz: 'Asia/Makassar', city: 'Бали (Денпасар)', region: 'Индонезия', tags: 'bali denpasar indonesia wita бали индонезия' },
  { tz: 'Asia/Singapore', city: 'Сингапур', region: 'Сингапур', tags: 'singapore sgt сингапур' },
  { tz: 'Asia/Hong_Kong', city: 'Гонконг', region: 'Гонконг', tags: 'hong kong hkt гонконг' },
  { tz: 'Asia/Shanghai', city: 'Шанхай / Пекин', region: 'Китай', tags: 'shanghai beijing china cst китай' },
  { tz: 'Asia/Seoul', city: 'Сеул', region: 'Южная Корея', tags: 'seoul korea kst корея' },
  { tz: 'Asia/Tokyo', city: 'Токио', region: 'Япония', tags: 'tokyo osaka japan jst япония' },
  { tz: 'Australia/Sydney', city: 'Сидней / Мельбурн', region: 'Австралия (Восток)', tags: 'sydney melbourne australia aest aedt австралия' },
  { tz: 'Australia/Brisbane', city: 'Брисбен', region: 'Австралия (Квинсленд)', tags: 'brisbane australia aest австралия' },
  { tz: 'Australia/Perth', city: 'Перт', region: 'Австралия (Запад)', tags: 'perth australia awst австралия' },
  { tz: 'Pacific/Auckland', city: 'Окленд', region: 'Новая Зеландия', tags: 'auckland new zealand nzst nzdt новая зеландия' },

  // Latin America & Africa
  { tz: 'America/Mexico_City', city: 'Мехико', region: 'Мексика', tags: 'mexico city mexico cst мексика' },
  { tz: 'America/Bogota', city: 'Богота', region: 'Колумбия', tags: 'bogota colombia cot колумбия' },
  { tz: 'America/Sao_Paulo', city: 'Сан-Паулу / Рио', region: 'Бразилия', tags: 'sao paulo rio de janeiro brazil brt бразилия' },
  { tz: 'America/Argentina/Buenos_Aires', city: 'Буэнос-Айрес', region: 'Аргентина', tags: 'buenos aires argentina art аргентина' },
  { tz: 'Africa/Johannesburg', city: 'Йоханнесбург / Кейптаун', region: 'ЮАР', tags: 'johannesburg cape town south africa sast юар' },
  { tz: 'UTC', city: 'UTC / GMT', region: 'Всемирное время', tags: 'utc gmt greenwich universal' }
];

const curatedSet = new Set(CURATED_ZONES.map(z => z.tz));
const ALL_ZONES = [...CURATED_ZONES];
try {
  if (typeof Intl.supportedValuesOf === 'function') {
    for (const tz of Intl.supportedValuesOf('timeZone')) {
      if (!curatedSet.has(tz)) {
        const parts = tz.split('/');
        const city = parts[parts.length - 1].replace(/_/g, ' ');
        const region = parts.slice(0, -1).join(' / ').replace(/_/g, ' ');
        ALL_ZONES.push({ tz, city, region: region || 'Мир', tags: (tz + ' ' + city + ' ' + region).toLowerCase() });
      }
    }
  }
} catch (e) {}

const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Warsaw';


// Timezone helpers
const partsFormats = new Map();
const abbrFormats = new Map();
function cachedFormat(cache, timeZone, options) {
  let f = cache.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', { timeZone, ...options });
    cache.set(timeZone, f);
  }
  return f;
}

function getParts(date, timeZone) {
  const dtf = cachedFormat(partsFormats, timeZone, {
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  const out = {};
  for (const p of dtf.formatToParts(date)) out[p.type] = p.value;
  let h = Number(out.hour);
  if (h === 24) h = 0;
  return {
    year: Number(out.year),
    month: Number(out.month),
    day: Number(out.day),
    hour: h,
    minute: Number(out.minute),
    second: Number(out.second)
  };
}

function getTzOffsetMinutes(date, timeZone) {
  const p = getParts(date, timeZone);
  const asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  const utcSec = Math.floor(date.getTime() / 1000) * 1000;
  return Math.round((asUTC - utcSec) / 60000);
}

function getDayNumber(date, timeZone) {
  const p = getParts(date, timeZone);
  return Math.floor(Date.UTC(p.year, p.month - 1, p.day) / 86400000);
}

function getTzAbbr(date, timeZone) {
  try {
    const parts = cachedFormat(abbrFormats, timeZone, { timeZoneName: 'short' }).formatToParts(date);
    const tzPart = parts.find(p => p.type === 'timeZoneName');
    return tzPart ? tzPart.value : '';
  } catch {
    return '';
  }
}

function formatUtcOffset(offsetMin) {
  const sign = offsetMin >= 0 ? '+' : '−';
  const abs = Math.abs(offsetMin);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m === 0 ? `UTC${sign}${h}` : `UTC${sign}${h}:${String(m).padStart(2, '0')}`;
}

function formatDiffFromLocal(diffMin) {
  if (diffMin === 0) return '0 ч';
  const sign = diffMin > 0 ? '+' : '−';
  const abs = Math.abs(diffMin);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m === 0 ? `${sign}${h} ч` : `${sign}${h}ч ${m}м`;
}

function getZoneInfo(tz) {
  const found = ALL_ZONES.find(z => z.tz === tz);
  if (found) return found;
  const city = tz.split('/').pop().replace(/_/g, ' ');
  return { tz, city, region: tz };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Static dial ticks SVG

export { CURATED_ZONES, curatedSet, ALL_ZONES, localTz, getParts, getTzOffsetMinutes, getDayNumber, getTzAbbr, formatUtcOffset, formatDiffFromLocal, getZoneInfo, escapeHtml };
