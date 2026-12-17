import type { DependenceKind, Language, LocalizedText } from '../types.ts'

export interface UiDictionary {
  readonly appTitle: string
  readonly appSubtitle: string
  readonly brandShort: string
  readonly skipToContent: string
  readonly openMenu: string
  readonly closeMenu: string
  readonly navigation: string
  readonly searchPlaceholder: string
  readonly searchButton: string
  readonly searchModalTitle: string
  readonly searchInputLabel: string
  readonly searchEmptyPrompt: string
  readonly searchNoResults: string
  readonly searchNoResultsHint: string
  readonly searchResultsCount: (count: number) => string
  readonly searchClear: string
  readonly themeToLight: string
  readonly themeToDark: string
  readonly langLabel: string
  readonly favorites: string
  readonly reference: string
  readonly flashcards: string
  readonly printSheet: string
  readonly totalProgress: string
  readonly learnedOf: (learned: number, total: number) => string
  readonly formulasCount: (count: number) => string
  readonly filterAll: string
  readonly filterBase: string
  readonly filterProfile: string
  readonly filterUnlearned: string
  readonly levelBase: string
  readonly levelProfile: string
  readonly derivedLabel: string
  readonly variablesLabel: string
  readonly conditionsLabel: string
  readonly dependenceLabel: string
  readonly vectorShort: string
  readonly scalarShort: string
  readonly vectorTitle: string
  readonly scalarTitle: string
  readonly addFavorite: string
  readonly removeFavorite: string
  readonly markLearned: string
  readonly unmarkLearned: string
  readonly copyLatex: string
  readonly copyPlain: string
  readonly copiedLatex: string
  readonly copiedPlain: string
  readonly copyFailed: string
  readonly whatIf: string
  readonly whatIfTitle: string
  readonly whatIfReset: string
  readonly whatIfCustom: string
  readonly whatIfUnchanged: string
  readonly whatIfIncrease: string
  readonly whatIfDecrease: string
  readonly whatIfInvalid: string
  readonly whatIfQualitativeTitle: string
  readonly favoritesEmptyTitle: string
  readonly favoritesEmptyBody: string
  readonly filterEmptyTitle: string
  readonly filterEmptyBody: string
  readonly resetFilters: string
  readonly goToMechanics: string
  readonly refConstants: string
  readonly refSi: string
  readonly refGraphs: string
  readonly refConstantsLead: string
  readonly refDimCol: string
  readonly refExactCol: string
  readonly refNameCol: string
  readonly refSymbolCol: string
  readonly refPrefixTitle: string
  readonly refPrefixCol: string
  readonly refFactorCol: string
  readonly refExampleCol: string
  readonly refConvTitle: string
  readonly refCategoryCol: string
  readonly refToSiCol: string
  readonly refReverseCol: string
  readonly refAreaTitle: string
  readonly refSlopeTitle: string
  readonly refAreaLead: string
  readonly refSlopeLead: string
  readonly flashTitle: string
  readonly flashDeckLabel: string
  readonly flashDeckAll: string
  readonly flashDeckFavorites: string
  readonly flashDeckUnlearned: string
  readonly flashCardOf: (current: number, total: number) => string
  readonly flashFlipHint: string
  readonly flashReveal: string
  readonly flashHide: string
  readonly flashKnow: string
  readonly flashRepeat: string
  readonly flashPrev: string
  readonly flashNext: string
  readonly flashShuffle: string
  readonly flashUnitLabel: string
  readonly flashEmptyTitle: string
  readonly flashEmptyBody: string
  readonly flashShortcuts: string
  readonly printModalTitle: string
  readonly printScopeLabel: string
  readonly printScopeCurrent: string
  readonly printScopeFavorites: string
  readonly printScopeAll: string
  readonly printColumnsLabel: string
  readonly printCols2: string
  readonly printCols3: string
  readonly printAction: string
  readonly cancel: string
  readonly close: string
  readonly loading: string
  readonly formulaError: string
  readonly printHeaderTitle: string
  readonly subsectionsLabel: string
  readonly quickSearches: readonly string[]
  readonly sectionsGroupLabel: string
  readonly toolsGroupLabel: string
}

const RU: UiDictionary = {
  appTitle: 'Физика ГЭЦ (DİM) — Справочник формул',
  appSubtitle: '7–11 классы · I и IV группы',
  brandShort: 'Физика DİM',
  skipToContent: 'Перейти к содержанию',
  openMenu: 'Открыть навигацию',
  closeMenu: 'Закрыть навигацию',
  navigation: 'Разделы справочника',
  searchPlaceholder: 'Поиск формул, тем, символов…',
  searchButton: 'Поиск формул',
  searchModalTitle: 'Быстрый поиск по формулам',
  searchInputLabel: 'Введите название закона, тему или символ',
  searchEmptyPrompt: 'Попробуйте запрос на русском, азербайджанском или символами:',
  searchNoResults: 'Ничего не найдено',
  searchNoResultsHint: 'Проверьте написание, попробуйте синоним или короткий символ вроде pv, ЭДС, F.',
  searchResultsCount: (n) => `Найдено: ${n}`,
  searchClear: 'Очистить запрос',
  themeToLight: 'Включить светлую тему',
  themeToDark: 'Включить тёмную тему',
  langLabel: 'Язык интерфейса',
  favorites: 'Избранное',
  reference: 'Справочник',
  flashcards: 'Карточки',
  printSheet: 'Печать шпаргалки',
  totalProgress: 'Общий прогресс',
  learnedOf: (learned, total) => `${learned} из ${total} выучено`,
  formulasCount: (n) => `${n} форм.`,
  filterAll: 'Все',
  filterBase: 'База',
  filterProfile: 'I / IV профиль',
  filterUnlearned: 'Невыученные',
  levelBase: 'База',
  levelProfile: 'I / IV',
  derivedLabel: 'Выведенные',
  variablesLabel: 'Величины',
  conditionsLabel: 'Условия и ловушки ГЭЦ',
  dependenceLabel: 'Зависимость',
  vectorShort: 'вект.',
  scalarShort: 'скал.',
  vectorTitle: 'Векторная величина',
  scalarTitle: 'Скалярная величина',
  addFavorite: 'Добавить в избранное',
  removeFavorite: 'Убрать из избранного',
  markLearned: 'Отметить как выученную',
  unmarkLearned: 'Снять отметку о выучивании',
  copyLatex: 'Копировать LaTeX',
  copyPlain: 'Копировать текст',
  copiedLatex: 'LaTeX скопирован',
  copiedPlain: 'Текст формулы скопирован',
  copyFailed: 'Не удалось скопировать в буфер обмена',
  whatIf: 'Что если?',
  whatIfTitle: 'Калькулятор пропорций',
  whatIfReset: 'Сбросить',
  whatIfCustom: 'Свой множитель',
  whatIfUnchanged: 'Не изменится',
  whatIfIncrease: 'Увеличится',
  whatIfDecrease: 'Уменьшится',
  whatIfInvalid: 'Введите число больше 0',
  whatIfQualitativeTitle: 'Качественная зависимость',
  favoritesEmptyTitle: 'Список избранного пуст',
  favoritesEmptyBody: 'Нажмите на значок закладки на любой карточке, чтобы собрать формулы для повторения или печати.',
  filterEmptyTitle: 'По текущему фильтру формул нет',
  filterEmptyBody: 'Сбросьте ограничения по уровню или статусу изучения, чтобы увидеть весь раздел.',
  resetFilters: 'Сбросить фильтры',
  goToMechanics: 'Перейти к механике',
  refConstants: 'Константы',
  refSi: 'Приставки и СИ',
  refGraphs: 'Графики',
  refConstantsLead: 'В тестах ГЭЦ (DİM) применяются округлённые значения из колонки «Значение ГЭЦ (DİM)». Приближение π ≈ 3 используйте только тогда, когда это прямо указано в условии задания.',
  refDimCol: 'Значение ГЭЦ (DİM)',
  refExactCol: 'Точное справочное',
  refNameCol: 'Величина',
  refSymbolCol: 'Символ',
  refPrefixTitle: 'Приставки СИ',
  refPrefixCol: 'Приставка',
  refFactorCol: 'Множитель',
  refExampleCol: 'Пример',
  refConvTitle: 'Перевод единиц в СИ',
  refCategoryCol: 'Величина',
  refToSiCol: 'В СИ',
  refReverseCol: 'Обратно / ориентир',
  refAreaTitle: 'Площадь под графиком',
  refSlopeTitle: 'Тангенс угла наклона (tg α)',
  refAreaLead: 'Площадь фигуры между линией графика и осью времени/координаты равна изменению или значению указанной величины (с учётом знака).',
  refSlopeLead: 'Отношение приращения вертикальной величины к горизонтальной (в масштабе осей, а не в сантиметрах на бумаге).',
  flashTitle: 'Тренажёр карточек',
  flashDeckLabel: 'Набор карточек',
  flashDeckAll: 'Все формулы',
  flashDeckFavorites: 'Избранное',
  flashDeckUnlearned: 'Только невыученные',
  flashCardOf: (cur, total) => `${cur} / ${total}`,
  flashFlipHint: 'Нажмите на карточку или Space, чтобы увидеть формулу',
  flashReveal: 'Показать формулу',
  flashHide: 'Скрыть формулу',
  flashKnow: 'Знаю',
  flashRepeat: 'Повторить',
  flashPrev: 'Предыдущая карточка',
  flashNext: 'Следующая карточка',
  flashShuffle: 'Перемешать',
  flashUnitLabel: 'Единица СИ',
  flashEmptyTitle: 'В этом наборе нет карточек',
  flashEmptyBody: 'Выберите другой раздел, добавьте формулы в избранное или снимите фильтр невыученных.',
  flashShortcuts: 'Space — перевернуть, ← и → — переключить карточку',
  printModalTitle: 'Печать шпаргалки (PDF)',
  printScopeLabel: 'Что включить',
  printScopeCurrent: 'Текущий раздел',
  printScopeFavorites: 'Только избранное',
  printScopeAll: 'Все формулы справочника',
  printColumnsLabel: 'Макет страницы',
  printCols2: '2 колонки',
  printCols3: '3 колонки (плотнее)',
  printAction: 'Открыть печать',
  cancel: 'Отмена',
  close: 'Закрыть',
  loading: 'Загрузка…',
  formulaError: 'Ошибка отображения формулы',
  printHeaderTitle: 'Шпаргалка по физике — ГЭЦ (DİM)',
  subsectionsLabel: 'Темы раздела',
  quickSearches: ['pv', 'ЭДС', 'импульс', 'линза', 'маятник', 'Карно', 'Фарадей', 'impuls'],
  sectionsGroupLabel: 'Разделы курса',
  toolsGroupLabel: 'Подготовка',
}

const AZ: UiDictionary = {
  appTitle: 'Fizika DİM — Düstur məlumat kitabçası',
  appSubtitle: '7–11-ci siniflər · I və IV qruplar',
  brandShort: 'Fizika DİM',
  skipToContent: 'Əsas məzmuna keç',
  openMenu: 'Menyunu aç',
  closeMenu: 'Menyunu bağla',
  navigation: 'Məlumat kitabçasının bölmələri',
  searchPlaceholder: 'Düstur, mövzu, işarə axtar…',
  searchButton: 'Düstur axtarışı',
  searchModalTitle: 'Düsturlar üzrə sürətli axtarış',
  searchInputLabel: 'Qanunun adını, mövzunu və ya işarəni daxil edin',
  searchEmptyPrompt: 'Azərbaycan, rus dilində və ya işarələrlə yoxlayın:',
  searchNoResults: 'Heç nə tapılmadı',
  searchNoResultsHint: 'Yazılışı yoxlayın, sinonim və ya pv, EHQ, F kimi qısa işarə daxil edin.',
  searchResultsCount: (n) => `Tapıldı: ${n}`,
  searchClear: 'Sorğunu təmizlə',
  themeToLight: 'Açıq mövzuya keç',
  themeToDark: 'Tünd mövzuya keç',
  langLabel: 'İnterfeys dili',
  favorites: 'Seçilmişlər',
  reference: 'Məlumat cədvəlləri',
  flashcards: 'Kartlar',
  printSheet: 'Şparqalka çapı',
  totalProgress: 'Ümumi irəliləyiş',
  learnedOf: (learned, total) => `${total} düsturdan ${learned} öyrənilib`,
  formulasCount: (n) => `${n} düst.`,
  filterAll: 'Hamısı',
  filterBase: 'Baza',
  filterProfile: 'I / IV profil',
  filterUnlearned: 'Öyrənilməyənlər',
  levelBase: 'Baza',
  levelProfile: 'I / IV',
  derivedLabel: 'Çıxarılan düsturlar',
  variablesLabel: 'Kəmiyyətlər',
  conditionsLabel: 'Tətbiq şərtləri və DİM tələləri',
  dependenceLabel: 'Asılılıq',
  vectorShort: 'vekt.',
  scalarShort: 'skal.',
  vectorTitle: 'Vektorial kəmiyyət',
  scalarTitle: 'Skalyar kəmiyyət',
  addFavorite: 'Seçilmişlərə əlavə et',
  removeFavorite: 'Seçilmişlərdən sil',
  markLearned: 'Öyrənilib kimi işarələ',
  unmarkLearned: 'Öyrənilib işarəsini götür',
  copyLatex: 'LaTeX köçür',
  copyPlain: 'Mətn köçür',
  copiedLatex: 'LaTeX köçürüldü',
  copiedPlain: 'Düstur mətni köçürüldü',
  copyFailed: 'Buferə köçürmək mümkün olmadı',
  whatIf: 'Bəs əgər?',
  whatIfTitle: 'Mütənasiblik kalkulyatoru',
  whatIfReset: 'Sıfırla',
  whatIfCustom: 'Öz vuruğun',
  whatIfUnchanged: 'Dəyişməz',
  whatIfIncrease: 'Artar',
  whatIfDecrease: 'Azalar',
  whatIfInvalid: '0-dan böyük ədəd daxil edin',
  whatIfQualitativeTitle: 'Keyfiyyət asılılığı',
  favoritesEmptyTitle: 'Seçilmişlər siyahısı boşdur',
  favoritesEmptyBody: 'Təkrar və ya çap üçün düsturları toplamaq məqsədilə kartdakı əlfəcin işarəsinə klikləyin.',
  filterEmptyTitle: 'Seçilmiş filtrə uyğun düstur yoxdur',
  filterEmptyBody: 'Bütün bölməni görmək üçün səviyyə və ya öyrənmə filtrini sıfırlayın.',
  resetFilters: 'Filtrləri sıfırla',
  goToMechanics: 'Mexanikaya keç',
  refConstants: 'Sabitlər',
  refSi: 'Önşəkilçilər və BS',
  refGraphs: 'Qrafiklər',
  refConstantsLead: 'DİM testlərində «DİM qiyməti» sütunundakı yuvarlaqlaşdırılmış qiymətlərdən istifadə olunur. π ≈ 3 yaxınlaşmasını yalnız testin şərtində açıq göstərildikdə tətbiq edin.',
  refDimCol: 'DİM qiyməti',
  refExactCol: 'Dəqiq məlumat qiyməti',
  refNameCol: 'Kəmiyyət',
  refSymbolCol: 'İşarə',
  refPrefixTitle: 'BS önşəkilçiləri',
  refPrefixCol: 'Önşəkilçi',
  refFactorCol: 'Vuruq',
  refExampleCol: 'Nümunə',
  refConvTitle: 'Vahidlərin BS-ə çevrilməsi',
  refCategoryCol: 'Kəmiyyət',
  refToSiCol: 'BS-ə çevirmə',
  refReverseCol: 'Əksi / istinad',
  refAreaTitle: 'Qrafikin altındakı sahə',
  refSlopeTitle: 'Meyl bucağının tangensi (tg α)',
  refAreaLead: 'Qrafik xətti ilə zaman/koordinat oxu arasındakı fiqurun sahəsi göstərilən kəmiyyətə və ya onun dəyişməsinə bərabərdir (işarə nəzərə alınmaqla).',
  refSlopeLead: 'Şaquli kəmiyyətin artımının üfüqi kəmiyyətin artımına nisbəti (oxların miqyasında).',
  flashTitle: 'Kart trenajoru',
  flashDeckLabel: 'Kart dəsti',
  flashDeckAll: 'Bütün düsturlar',
  flashDeckFavorites: 'Seçilmişlər',
  flashDeckUnlearned: 'Yalnız öyrənilməyənlər',
  flashCardOf: (cur, total) => `${cur} / ${total}`,
  flashFlipHint: 'Düsturu görmək üçün karta klikləyin və ya Space basın',
  flashReveal: 'Düsturu göstər',
  flashHide: 'Düsturu gizlət',
  flashKnow: 'Bilirəm',
  flashRepeat: 'Təkrarla',
  flashPrev: 'Əvvəlki kart',
  flashNext: 'Növbəti kart',
  flashShuffle: 'Qarışdır',
  flashUnitLabel: 'BS vahidi',
  flashEmptyTitle: 'Bu dəstdə kart yoxdur',
  flashEmptyBody: 'Başqa bölmə seçin, seçilmişlərə düstur əlavə edin və ya öyrənilməyənlər filtrini söndürün.',
  flashShortcuts: 'Space — çevir, ← və → — kartı dəyiş',
  printModalTitle: 'Şparqalka çapı (PDF)',
  printScopeLabel: 'Nə daxil edilsin',
  printScopeCurrent: 'Cari bölmə',
  printScopeFavorites: 'Yalnız seçilmişlər',
  printScopeAll: 'Bütün düsturlar',
  printColumnsLabel: 'Səhifə düzümü',
  printCols2: '2 sütun',
  printCols3: '3 sütun (daha sıx)',
  printAction: 'Çapı aç',
  cancel: 'Ləğv et',
  close: 'Bağla',
  loading: 'Yüklənir…',
  formulaError: 'Düstur göstərilə bilmədi',
  printHeaderTitle: 'Fizika şparqalkası — DİM',
  subsectionsLabel: 'Bölmə mövzuları',
  quickSearches: ['pv', 'EHQ', 'impuls', 'linza', 'rəqqas', 'Karno', 'Faradey', 'ЭДС'],
  sectionsGroupLabel: 'Kurs bölmələri',
  toolsGroupLabel: 'Hazırlıq',
}

export const UI_TEXT: Readonly<Record<Language, UiDictionary>> = {
  ru: RU,
  az: AZ,
}

export const DEPENDENCE_LABELS: Readonly<Record<DependenceKind, LocalizedText>> = {
  direct: { ru: 'Прямая', az: 'Düz mütənasib' },
  inverse: { ru: 'Обратная', az: 'Tərs mütənasib' },
  quadratic: { ru: 'Квадратичная', az: 'Kvadratik' },
  'inverse-square': { ru: 'Обратно квадрату', az: 'Kvadratla tərs' },
  sqrt: { ru: 'Корневая', az: 'Kökaltı' },
  'linear-offset': { ru: 'Линейная со смещением', az: 'Xətti (başlanğıclı)' },
  combined: { ru: 'Комбинированная', az: 'Qarışıq' },
  conservation: { ru: 'Закон сохранения', az: 'Saxlanma qanunu' },
}
