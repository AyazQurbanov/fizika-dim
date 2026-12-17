import type { FormulaItem } from '../../types.ts'
import { U } from './units.ts'

export const OPTICS_FORMULAS: readonly FormulaItem[] = [
  // ─── ГЕОМЕТРИЧЕСКАЯ ОПТИКА ────────────────────────────────────
  {
    id: 'opt-geo-reflection',
    section: 'optics',
    subsection: 'opt-geometric',
    title: { ru: 'Закон отражения света и плоское зеркало', az: 'İşığın qayıtma qanunu və müstəvi güzgü' },
    latex: '\\alpha = \\beta',
    plainText: 'α = β (угол падения равен углу отражения)',
    plainTextAz: 'α = β (düşmə bucağı qayıtma bucağına bərabərdir)',
    derived: [
      { latex: '\\theta = \\alpha + \\beta = 2\\alpha', label: { ru: 'угол между падающим и отраж.', az: 'düşən və qayıdan arası bucaq' } },
      { latex: '\\Delta\\beta = 2\\varphi', label: { ru: 'поворот отраж. луча при повороте зеркала на φ', az: 'güzgü φ döndükdə qayıdan şüa 2φ dönür' } },
      { latex: 'h_{\\text{зерк}} = \\dfrac{H}{2}', latexAz: 'h_g = \\dfrac{H}{2}', label: { ru: 'мин. высота зеркала для роста H', az: 'H boyu üçün min. güzgü hündürlüyü' } },
    ],
    variables: [
      { symbol: '\\alpha', name: { ru: 'угол падения (к ПЕРПЕНДИКУЛЯРУ!)', az: 'düşmə bucağı (PERPENDİKULYARA!)' }, unit: U.deg, kind: 'scalar' },
      { symbol: '\\beta', name: { ru: 'угол отражения (к перпендикуляру)', az: 'qayıtma bucağı (perpendikulyara)' }, unit: U.deg, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Главная ловушка ГЭЦ: углы α и β отсчитываются от НОРМАЛИ (перпендикуляра) к зеркалу, а НЕ от его поверхности! Если луч падает под углом 30° к зеркалу, то α = 90° − 30° = 60°. Изображение в плоском зеркале всегда мнимое, прямое, равное по размеру и симметричное (d = f). При сближении с зеркалом со скоростью v к изображению вы приближаетесь со скоростью 2v.',
      az: 'Əsas DİM tələsi: α və β bucaqları güzgü səthindən yox, PERPENDİKULYARDAN ölçülür! Müstəvi güzgüdə xəyal həmişə mövhumi, düzünə və bərabər ölçülüdür (d = f).',
    },
    dependence: {
      kind: 'direct',
      summary: { ru: 'β = α; угол между лучами 2α; при повороте зеркала на φ луч поворачивается на 2φ', az: 'β = α; şüalar arası bucaq 2α; güzgü φ döndükdə şüa 2φ dönür' },
    },
    level: 'base',
    tags: ['отражение', 'зеркало', 'угол падения', 'qayitma', 'guzgu', 'mustevi guzgu'],
    proportion: {
      kind: 'qualitative',
      note: {
        ru: 'Угол отражения всегда равен углу падения. Если угол падения увеличить на 10°, угол между падающим и отражённым лучами вырастет на 20°.',
        az: 'Qayıtma bucağı həmişə düşmə bucağına bərabərdir. Düşmə bucağı 10° artsa, düşən və qayıdan şüalar arası bucaq 20° artar.',
      },
    },
    siUnitResult: U.deg,
  },
  {
    id: 'opt-geo-refraction',
    section: 'optics',
    subsection: 'opt-geometric',
    title: { ru: 'Закон преломления (Снеллиуса) и показатель преломления', az: 'İşığın sınma qanunu (Snellius) və sındırma əmsalı' },
    latex: '\\dfrac{\\sin\\alpha}{\\sin\\gamma} = n_{21} = \\dfrac{n_2}{n_1} = \\dfrac{v_1}{v_2} = \\dfrac{\\lambda_1}{\\lambda_2}',
    plainText: 'sin(α) / sin(γ) = n21 = n2 / n1 = v1 / v2 = λ1 / λ2; n = c / v',
    derived: [
      { latex: 'n = \\dfrac{c}{v} = \\dfrac{\\lambda_0}{\\lambda}', label: { ru: 'абсолютный показатель преломления', az: 'mütləq sındırma əmsalı' } },
      { latex: 'n_1 \\sin\\alpha = n_2 \\sin\\gamma' },
      { latex: 'n_{12} = \\dfrac{1}{n_{21}}' },
    ],
    variables: [
      { symbol: '\\alpha, \\gamma', name: { ru: 'углы падения и преломления (к нормали)', az: 'düşmə və sınma bucaqları (normala)' }, unit: U.deg, kind: 'scalar' },
      { symbol: 'n', name: { ru: 'абсолютный показатель преломления (n ≥ 1)', az: 'mütləq sındırma əmsalı (n ≥ 1)' }, unit: U.none, kind: 'scalar' },
      { symbol: 'n_{21}', name: { ru: 'относит. показатель 2-й среды отн. 1-й', az: '2-ci mühitin 1-ciyə nəzərən sındırma əmsalı' }, unit: U.none, kind: 'scalar' },
      { symbol: 'v_1, v_2', name: { ru: 'скорости света в средах', az: 'mühitlərdə işığın sürətləri' }, unit: U.ms, kind: 'scalar' },
      { symbol: '\\lambda_1, \\lambda_2', name: { ru: 'длины волн в средах', az: 'mühitlərdə dalğa uzunluqları' }, unit: U.m, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Ловушка ГЭЦ: при переходе света из одной среды в другую частота ν и период T НЕ МЕНЯЮТСЯ! Меняются v и λ (v₂ = v₁·n₁/n₂). При переходе из менее плотной в более плотную среду (n₂ > n₁) луч прижимается к нормали (γ < α). Показатель n не зависит от угла падения α!',
      az: 'DİM tələsi: işıq bir mühitdən digərinə keçdikdə tezlik ν və period T DƏYİŞMİR! Sındırma əmsalı n düşmə bucağından α ASILI DEYİL!',
    },
    dependence: {
      kind: 'inverse',
      summary: { ru: 'n ~ 1/v ~ 1/λ (n_вак = 1; n_воды ≈ 1,33; n_стекла ≈ 1,5)', az: 'n ~ 1/v ~ 1/λ (n_vak = 1; n_su ≈ 1,33; n_şüşə ≈ 1,5)' },
    },
    level: 'base',
    tags: ['преломление', 'Снеллиус', 'показатель преломления', 'sin', 'sinma', 'sindirma emsali', 'snellius'],
    proportion: {
      kind: 'power',
      targetSymbol: 'v',
      targetName: { ru: 'скорость света в среде', az: 'mühitdə işıq sürəti' },
      factors: [
        { id: 'n', symbol: 'n', name: { ru: 'показатель преломления n', az: 'sındırma əmsalı n' }, exponent: -1 },
      ],
    },
    siUnitResult: U.none,
  },
  {
    id: 'opt-geo-tir',
    section: 'optics',
    subsection: 'opt-geometric',
    title: { ru: 'Полное внутреннее отражение', az: 'Tam daxili qayıtma' },
    latex: '\\sin\\alpha_0 = \\dfrac{n_2}{n_1}, \\qquad \\sin\\alpha_0 = \\dfrac{1}{n} \\ (n_2 = 1)',
    plainText: 'sin(α0) = n2 / n1 = 1 / n (в воздух)',
    plainTextAz: 'sin(α0) = n2 / n1 = 1 / n (havaya)',
    derived: [
      { latex: 'n = \\dfrac{1}{\\sin\\alpha_0}' },
      { latex: 'v = c \\sin\\alpha_0', label: { ru: 'скорость света в среде', az: 'mühitdə işıq sürəti' } },
    ],
    variables: [
      { symbol: '\\alpha_0', name: { ru: 'предельный угол полного отражения', az: 'tam qayıtmanın limit bucağı' }, unit: U.deg, kind: 'scalar' },
      { symbol: 'n_1 > n_2', name: { ru: 'показатели более и менее плотной сред', az: 'daha sıx və az sıx mühitlərin sındırma əmsalları' }, unit: U.none, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Возможно ТОЛЬКО при переходе из оптически более плотной среды в менее плотную (n₁ > n₂, например вода → воздух или стекло → воздух) и при α ≥ α₀! Из воздуха в стекло полного внутреннего отражения НЕ бывает.',
      az: 'YALNIZ optik sıxlığı böyük mühitdən kiçik mühitə keçdikdə (n₁ > n₂) və α ≥ α₀ olduqda baş verir! Havadan şüşəyə keçid zamanı baş vermir.',
    },
    dependence: {
      kind: 'inverse',
      summary: { ru: 'sin α₀ ~ 1/n (чем больше n, тем меньше предельный угол α₀)', az: 'sin α₀ ~ 1/n (n böyüdükcə α₀ kiçilir)' },
    },
    level: 'base',
    tags: ['полное внутреннее отражение', 'предельный угол', 'оптоволокно', 'tam daxili qayitma'],
    proportion: {
      kind: 'power',
      targetSymbol: '\\sin\\alpha_0',
      targetName: { ru: 'синус предельного угла', az: 'limit bucağının sinusu' },
      factors: [
        { id: 'n', symbol: 'n', name: { ru: 'показатель преломления n', az: 'sındırma əmsalı n' }, exponent: -1 },
      ],
    },
    siUnitResult: U.none,
  },
  {
    id: 'opt-geo-lens',
    section: 'optics',
    subsection: 'opt-geometric',
    title: { ru: 'Формула тонкой линзы', az: 'Nazik linza düsturu' },
    latex: '\\pm \\dfrac{1}{F} = \\dfrac{1}{d} \\pm \\dfrac{1}{f}',
    plainText: '±1/F = 1/d ± 1/f',
    derived: [
      { latex: 'f = \\dfrac{d F}{d - F}', label: { ru: 'собирающая (d > F, действ.)', az: 'toplayıcı (d > F, həqiqi)' } },
      { latex: 'F = \\dfrac{d f}{d + f}', label: { ru: 'собирающая, действ. образ', az: 'toplayıcı, həqiqi xəyal' } },
      { latex: '\\dfrac{1}{F} = \\dfrac{1}{d} - \\dfrac{1}{f}', label: { ru: 'собирающая, мнимое (d < F)', az: 'toplayıcı, mövhumi (d < F)' } },
      { latex: '-\\dfrac{1}{F} = \\dfrac{1}{d} - \\dfrac{1}{f}', label: { ru: 'рассеивающая линза', az: 'səpici linza' } },
    ],
    variables: [
      { symbol: 'F', name: { ru: 'фокусное расстояние линзы', az: 'linzanın fokus məsafəsi' }, unit: U.m, kind: 'scalar' },
      { symbol: 'd', name: { ru: 'расстояние от предмета до линзы', az: 'cisimdən linzaya qədər məsafə' }, unit: U.m, kind: 'scalar' },
      { symbol: 'f', name: { ru: 'расстояние от линзы до изображения', az: 'linzadan xəyala qədər məsafə' }, unit: U.m, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Правило знаков: «+F» — собирающая линза, «−F» — рассеивающая; «+f» — действительное изображение (перевёрнутое, за линзой), «−f» — мнимое (прямое, по ту же сторону). Рассеивающая линза ВСЕГДА даёт мнимое, прямое и уменьшенное изображение! Собирающая: d > 2F (действ., уменьш.), d = 2F (равное, f = 2F), F < d < 2F (увелич.), d = F (нет изобр.), d < F (мнимое, прямое, увелич.).',
      az: 'İşarələr qaydası: «+F» — toplayıcı linza, «−F» — səpici linza; «+f» — həqiqi xəyal, «−f» — mövhumi xəyal. Səpici linza HƏMİŞƏ mövhumi, düzünə və kiçildilmiş xəyal verir!',
    },
    dependence: {
      kind: 'combined',
      summary: { ru: 'Аддитивная по обратным величинам; F не зависит от d и f', az: 'Tərs kəmiyyətlərə görə cəm; F d və f-dən asılı deyil' },
    },
    level: 'base',
    tags: ['линза', 'тонкая линза', 'фокус', 'собирающая', 'рассеивающая', '1/F', 'linza', 'toplayici', 'sepici', 'fokus'],
    proportion: {
      kind: 'qualitative',
      note: {
        ru: 'Формула аддитивна: при приближении предмета к фокусу (d → F) в собирающей линзе расстояние f быстро растёт и изображение увеличивается.',
        az: 'Düstur cəm şəklindədir: toplayıcı linzada cisim fokusa (d → F) yaxınlaşdıqca f və xəyalın ölçüsü artır.',
      },
    },
    diagramId: 'thin-lens',
    siUnitResult: U.m,
  },
  {
    id: 'opt-geo-power',
    section: 'optics',
    subsection: 'opt-geometric',
    title: { ru: 'Оптическая сила и система линз', az: 'Linzanın optik qüvvəsi və linzalar sistemi' },
    latex: 'D = \\pm \\dfrac{1}{F}, \\qquad D = D_1 + D_2 + \\dots',
    plainText: 'D = ±1 / F; D = D1 + D2',
    derived: [
      { latex: 'F = \\dfrac{1}{|D|}' },
      { latex: 'D = \\left(\\dfrac{n_{\\text{л}}}{n_{\\text{с}}} - 1\\right)\\left(\\dfrac{1}{R_1} + \\dfrac{1}{R_2}\\right)', latexAz: 'D = \\left(\\dfrac{n_l}{n_m} - 1\\right)\\left(\\dfrac{1}{R_1} + \\dfrac{1}{R_2}\\right)', label: { ru: 'линза в среде n_с', az: 'n_m mühitində linza' } },
    ],
    variables: [
      { symbol: 'D', name: { ru: 'оптическая сила линзы (+ собир., − рассеив.)', az: 'optik qüvvə (+ toplayıcı, − səpici)' }, unit: U.dptr, kind: 'scalar' },
      { symbol: 'F', name: { ru: 'фокусное расстояние (обязательно в м!)', az: 'fokus məsafəsi (mütləq m!)' }, unit: U.m, kind: 'scalar' },
      { symbol: 'n_{\\text{л}}, n_{\\text{с}}', symbolAz: 'n_l, n_m', name: { ru: 'показатели преломления линзы и среды', az: 'linzanın və mühitin sındırma əmsalları' }, unit: U.none, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Ловушка ГЭЦ: переводите F из сантиметров в МЕТРЫ! Например, F = 25 см = 0,25 м → D = 4 дптр. При сложении вплотную сложенных линз (D = D₁ + D₂) складывайте СО ЗНАКАМИ. Если стеклянную собирающую линзу (n = 1,5) поместить в более плотную жидкость (n > 1,5), она станет РАССЕИВАЮЩЕЙ!',
      az: 'DİM tələsi: F-i santimetrdən METRƏ çevirin! F = 25 sm = 0,25 m → D = 4 dptr. D = D₁ + D₂ cəmini işarələrlə hesablayın. Linza özündən daha sıx mühitə salındıqda xassəsini əksinə dəyişir!',
    },
    dependence: {
      kind: 'inverse',
      summary: { ru: 'D ~ 1/F (при переносе из воздуха в воду |D| уменьшается, F растёт)', az: 'D ~ 1/F (havadan suya saldıqda |D| azalır, F artır)' },
    },
    level: 'base',
    tags: ['оптическая сила', 'диоптрия', 'система линз', 'optik quvve', 'dioptriya'],
    proportion: {
      kind: 'power',
      targetSymbol: '|D|',
      targetName: { ru: 'оптическая сила', az: 'optik qüvvə' },
      factors: [
        { id: 'F', symbol: 'F', name: { ru: 'фокусное расстояние F', az: 'fokus məsafəsi F' }, exponent: -1 },
      ],
    },
    siUnitResult: U.dptr,
  },
  {
    id: 'opt-geo-mag',
    section: 'optics',
    subsection: 'opt-geometric',
    title: { ru: 'Линейное увеличение линзы', az: 'Linzanın xətti böyütməsi' },
    latex: '\\Gamma = \\dfrac{H}{h} = \\dfrac{|f|}{d}',
    plainText: 'Γ = H / h = |f| / d',
    derived: [
      { latex: 'H = \\Gamma h, \\qquad |f| = \\Gamma d' },
      { latex: '\\Gamma = \\dfrac{F}{|d - F|}', label: { ru: 'собирающая линза', az: 'toplayıcı linza' } },
      { latex: '\\Gamma = \\dfrac{|f| - F}{F}', label: { ru: 'собир., действ. (f > F)', az: 'toplayıcı, həqiqi' } },
    ],
    variables: [
      { symbol: '\\Gamma', name: { ru: 'линейное увеличение', az: 'xətti böyütmə' }, unit: U.none, kind: 'scalar' },
      { symbol: 'H, h', name: { ru: 'высота изображения и предмета', az: 'xəyalın və cismin hündürlükləri' }, unit: U.m, kind: 'scalar' },
      { symbol: '|f|, d', name: { ru: 'расстояния до изображения и предмета', az: 'xəyala və cismə qədər məsafələr' }, unit: U.m, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Расстояние L между предметом и действительным изображением равно L = d + f; с мнимым изображением L = |f − d|. При Γ = 1 (d = f = 2F) минимальное расстояние L_min = 4F.',
      az: 'Cisim ilə həqiqi xəyal arasındakı məsafə L = d + f; mövhumi xəyalla L = |f − d|. Γ = 1 olduqda L_min = 4F.',
    },
    dependence: {
      kind: 'inverse',
      summary: { ru: 'Γ ~ |f| / d (у рассеивающей линзы всегда Γ < 1)', az: 'Γ ~ |f| / d (səpici linzada həmişə Γ < 1)' },
    },
    level: 'base',
    tags: ['увеличение', 'гамма', 'H/h', 'f/d', 'xetti boyutme', 'linza'],
    proportion: {
      kind: 'power',
      targetSymbol: '\\Gamma',
      targetName: { ru: 'линейное увеличение', az: 'xətti böyütmə' },
      factors: [
        { id: 'f', symbol: '|f|', name: { ru: 'расстояние |f|', az: 'məsafə |f|' }, exponent: 1 },
        { id: 'd', symbol: 'd', name: { ru: 'расстояние d', az: 'məsafə d' }, exponent: -1 },
      ],
    },
    siUnitResult: U.none,
  },

  // ─── ВОЛНОВАЯ ОПТИКА ──────────────────────────────────────────
  {
    id: 'opt-wave-interf',
    section: 'optics',
    subsection: 'opt-wave',
    title: { ru: 'Интерференция света (условия max и min)', az: 'İşığın interferensiyası (max və min şərtləri)' },
    latex: '\\Delta d = k \\lambda \\ (\\max), \\qquad \\Delta d = (2k + 1)\\dfrac{\\lambda}{2} \\ (\\min)',
    plainText: 'max: Δd = k*λ; min: Δd = (2k + 1) * λ / 2 (k = 0, ±1, ±2...)',
    derived: [
      { latex: '\\Delta d = d_2 - d_1', label: { ru: 'разность хода волн', az: 'dalğaların yollar fərqi' } },
      { latex: '\\Delta\\varphi = 2\\pi k \\ (\\max), \\qquad \\Delta\\varphi = (2k + 1)\\pi \\ (\\min)', label: { ru: 'разность фаз', az: 'fazalar fərqi' } },
      { latex: 'A_{\\max} = A_1 + A_2, \\qquad A_{\\min} = |A_1 - A_2|' },
    ],
    variables: [
      { symbol: '\\Delta d', name: { ru: 'разность хода когерентных волн', az: 'koherent dalğaların yollar fərqi' }, unit: U.m, kind: 'scalar' },
      { symbol: '\\lambda', name: { ru: 'длина волны в данной среде', az: 'verilmiş mühitdə dalğa uzunluğu' }, unit: U.m, kind: 'scalar' },
      { symbol: 'k', name: { ru: 'целое число (0, ±1, ±2…)', az: 'tam ədəd (0, ±1, ±2…)' }, unit: U.none, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Устойчивая интерференция возникает только для КОГЕРЕНТНЫХ волн (одинаковая частота ν и постоянная разность фаз). Запомните: чётное число полуволн (2k·λ/2 = kλ) → усиление (max); нечётное ((2k+1)λ/2) → ослабление (min).',
      az: 'Dayanıqlı interferensiya yalnız KOHERENT dalğalar üçün alınır (eyni tezlik və sabit fazalar fərqi). Cüt sayda yarımdalğa → maksimum; tək sayda → minimum.',
    },
    dependence: {
      kind: 'direct',
      summary: { ru: 'Δd = kλ (целое число волн — max; полуцелое — min)', az: 'Δd = kλ (tam sayda dalğa — max; yarımtam — min)' },
    },
    level: 'base',
    tags: ['интерференция', 'разность хода', 'когерентные', 'максимум', 'минимум', 'interferensiya', 'koherent'],
    proportion: {
      kind: 'qualitative',
      note: {
        ru: 'При переходе в воду длина волны λ уменьшается в n раз — проверяйте, сколько новых λ укладывается в Δd (или используйте оптическую разность хода nΔd).',
        az: 'Suya keçdikdə λ n dəfə azalır — Δd-də neçə yeni λ yerləşdiyini (və ya optik yollar fərqini nΔd) yoxlayın.',
      },
    },
    siUnitResult: U.m,
  },
  {
    id: 'opt-wave-grating',
    section: 'optics',
    subsection: 'opt-wave',
    title: { ru: 'Дифракционная решётка и дисперсия', az: 'Difraksiya qəfəsi və dispersiya' },
    latex: 'd \\sin\\varphi = k \\lambda, \\qquad d = \\dfrac{l}{N}',
    plainText: 'd * sin(φ) = k * λ; d = l / N; k_max <= d / λ',
    derived: [
      { latex: 'k_{\\max} \\le \\dfrac{d}{\\lambda}', label: { ru: 'наибольший порядок (целая часть!)', az: 'ən böyük tərtib (tam hissə!)' } },
      { latex: 'N_{\\text{общ}} = 2 k_{\\max} + 1', latexAz: 'N_{\\text{üm}} = 2 k_{\\max} + 1', label: { ru: 'всего максимумов (с k = 0)', az: 'cəmi maksimum (k = 0 daxil)' } },
      { latex: 'd \\dfrac{x}{L} \\approx k \\lambda', label: { ru: 'малые углы (sin φ ≈ tg φ)', az: 'kiçik bucaqlar (sin φ ≈ tg φ)' } },
    ],
    variables: [
      { symbol: 'd', name: { ru: 'период (постоянная) решётки', az: 'qəfəsin periodu (sabiti)' }, unit: U.m, kind: 'scalar' },
      { symbol: '\\varphi', name: { ru: 'угол дифракции (к нормали)', az: 'difraksiya bucağı' }, unit: U.deg, kind: 'scalar' },
      { symbol: 'k', name: { ru: 'порядок главного максимума (0, 1, 2…)', az: 'baş maksimumun tərtibi (0, 1, 2…)' }, unit: U.none, kind: 'scalar' },
      { symbol: '\\lambda', name: { ru: 'длина волны света', az: 'işığın dalğa uzunluğu' }, unit: U.m, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Ловушки ГЭЦ: 1) Если на 1 мм приходится 500 штрихов, то d = 10⁻³ м / 500 = 2·10⁻⁶ м. 2) k_max округляйте ВСЕГДА ВНИЗ (3,8 → 3!). 3) Дисперсия (призма): n зависит от λ — фиолетовый преломляется СИЛЬНЕЕ (n_ф > n_к, ν_ф > ν_к, λ_ф < λ_к, v_ф < v_к). В дифракционной решётке, наоборот, сильнее отклоняется КРАСНЫЙ (больше λ → больше sin φ)!',
      az: 'DİM tələləri: 1) k_max həmişə AŞAĞI yuvarlaqlaşdırılır (3,8 → 3!). 2) Prizmada dispersiya: bənövşəyi ən çox sınır (n_b > n_q, λ_b < λ_q). Difraksiya qəfəsində isə əksinə, QIRMIZI daha çox meyl edir!',
    },
    dependence: {
      kind: 'inverse',
      summary: { ru: 'sin φ ~ k λ / d (в призме сильнее фиолетовый, в решётке — красный)', az: 'sin φ ~ k λ / d (prizmada bənövşəyi, qəfəsdə qırmızı daha çox)' },
    },
    level: 'base',
    tags: ['дифракция', 'решётка', 'дисперсия', 'dsin', 'спектр', 'призма', 'difraksiya qefesi', 'dispersiya'],
    proportion: {
      kind: 'power',
      targetSymbol: '\\sin\\varphi',
      targetName: { ru: 'синус угла дифракции', az: 'difraksiya bucağının sinusu' },
      factors: [
        { id: 'k', symbol: 'k', name: { ru: 'порядок k', az: 'tərtib k' }, exponent: 1 },
        { id: 'lam', symbol: '\\lambda', name: { ru: 'длина волны λ', az: 'dalğa uzunluğu λ' }, exponent: 1 },
        { id: 'd', symbol: 'd', name: { ru: 'период решётки d', az: 'qəfəs periodu d' }, exponent: -1 },
      ],
    },
    siUnitResult: U.m,
  },
] as const
