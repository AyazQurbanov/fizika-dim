import type { FormulaItem } from '../../types.ts'
import { U } from './units.ts'

export const QUANTUM_FORMULAS: readonly FormulaItem[] = [
  // ─── ОСНОВЫ СТО ───────────────────────────────────────────────
  {
    id: 'q-rel-einstein',
    section: 'quantum',
    subsection: 'q-relativity',
    title: { ru: 'Энергия покоя и полная энергия (СТО)', az: 'Sükunət enerjisi və tam enerji (XNN)' },
    latex: 'E_0 = m_0 c^2, \\qquad E = m c^2 = \\dfrac{m_0 c^2}{\\sqrt{1 - v^2 / c^2}}',
    plainText: 'E0 = m0 * c^2; E = m * c^2; ΔE = Δm * c^2',
    derived: [
      { latex: '\\Delta E = \\Delta m \\, c^2', label: { ru: 'взаимосвязь массы и энергии', az: 'kütlə və enerji əlaqəsi' } },
      { latex: 'E_k = E - E_0 = (m - m_0) c^2', label: { ru: 'релятивистская кин. энергия', az: 'relyativistik kinetik enerji' } },
      { latex: 'm = \\dfrac{E}{c^2}' },
    ],
    variables: [
      { symbol: 'E_0', name: { ru: 'энергия покоя тела', az: 'cismin sükunət enerjisi' }, unit: U.j, kind: 'scalar' },
      { symbol: 'E', name: { ru: 'полная релятивистская энергия', az: 'tam relyativistik enerji' }, unit: U.j, kind: 'scalar' },
      { symbol: 'm_0', name: { ru: 'масса покоя', az: 'sükunət kütləsi' }, unit: U.kg, kind: 'scalar' },
      { symbol: 'c', name: { ru: 'скорость света в вакууме (3·10⁸ м/с)', az: 'vakuumda işıq sürəti (3·10⁸ m/san)' }, unit: U.ms, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Любое изменение энергии ΔE (нагрев, сжатие пружины, ядерная реакция) сопровождается изменением массы Δm = ΔE/c². Ловушка ГЭЦ: при сжатии пружины или нагревании тела его масса слегка УВЕЛИЧИВАЕТСЯ! При v = 0,6c корень √(1 − v²/c²) = 0,8; при v = 0,8c — корень равен 0,6.',
      az: 'İstənilən enerji dəyişməsi Δm = ΔE/c² kütlə dəyişməsi ilə müşayiət olunur. Qızdırıldıqda və ya yay sıxıldıqda kütlə cüzi ARTIR! v = 0,6c olduqda √(1 − v²/c²) = 0,8; v = 0,8c → 0,6.',
    },
    dependence: {
      kind: 'direct',
      summary: { ru: 'E₀ ~ m₀ (при v → c полная энергия E → ∞)', az: 'E₀ ~ m₀ (v → c olduqda E → ∞)' },
    },
    level: 'base',
    tags: ['Эйнштейн', 'СТО', 'mc2', 'энергия покоя', 'XNN', 'eynsteyn', 'sukunet enerjisi'],
    proportion: {
      kind: 'power',
      targetSymbol: 'E_0',
      targetName: { ru: 'энергия покоя', az: 'sükunət enerjisi' },
      factors: [
        { id: 'm0', symbol: 'm_0', name: { ru: 'масса покоя m₀', az: 'sükunət kütləsi m₀' }, exponent: 1 },
      ],
    },
    siUnitResult: U.j,
  },
  {
    id: 'q-rel-lorentz',
    section: 'quantum',
    subsection: 'q-relativity',
    title: { ru: 'Релятивистские длина, время, импульс и скорость', az: 'Relyativistik uzunluq, zaman, impuls və sürət' },
    latex: 'l = l_0 \\sqrt{1 - \\dfrac{v^2}{c^2}}, \\qquad \\tau = \\dfrac{\\tau_0}{\\sqrt{1 - v^2 / c^2}}',
    plainText: 'l = l0 * sqrt(1 - v^2/c^2); τ = τ0 / sqrt(1 - v^2/c^2); u = (v1 + v2) / (1 + v1*v2/c^2)',
    derived: [
      { latex: 'm = \\dfrac{m_0}{\\sqrt{1 - v^2 / c^2}}, \\qquad p = \\dfrac{m_0 v}{\\sqrt{1 - v^2 / c^2}}', label: { ru: 'школьная запись ГЭЦ', az: 'DİM məktəb yazılışı' } },
      { latex: 'v = \\dfrac{v_1 + v_2}{1 + \\dfrac{v_1 v_2}{c^2}}', label: { ru: 'сложение скоростей', az: 'sürətlərin toplanması' } },
    ],
    variables: [
      { symbol: 'l_0, l', name: { ru: 'собственная длина и длина в движении', az: 'xüsusi uzunluq və hərəkətdəki uzunluq' }, unit: U.m, kind: 'scalar' },
      { symbol: '\\tau_0, \\tau', name: { ru: 'собственное время и время у неподв. наблюдателя', az: 'xüsusi zaman və tərpənməz müşahidəçi zamanı' }, unit: U.s, kind: 'scalar' },
      { symbol: 'v', name: { ru: 'скорость тела / системы отсчёта (v < c)', az: 'cismin / HS-in sürəti (v < c)' }, unit: U.ms, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Расширенная тема I и IV групп. Длина стержня сокращается ТОЛЬКО вдоль движения (l < l₀); поперечные размеры не меняются! Время в движущихся часах течёт медленнее (τ > τ₀). Скорость света c инвариантна (одинакова во всех ИСО): даже для двух встречных фотонов относительная скорость равна c, а не 2c!',
      az: 'I və IV qruplar üçün genişləndirilmiş mövzu. Uzunluq YALNIZ hərəkət istiqamətində qısalır (l < l₀), zaman yavaşıyır (τ > τ₀). İşığın sürəti c bütün İHS-lərdə eynidir!',
    },
    dependence: {
      kind: 'combined',
      summary: { ru: 'С ростом v: l убывает (l < l₀), τ и p возрастают', az: 'v artdıqca l azalır (l < l₀), τ və p artır' },
    },
    level: 'profile',
    tags: ['СТО', 'релятивистский', 'замедление времени', 'сокращение длины', 'relyativistik', 'XNN'],
    proportion: {
      kind: 'qualitative',
      note: {
        ru: 'В учебнике DİM запоминайте 2 «пифагоровы» скорости: v = 0,6c → γ = 1,25 (l = 0,8 l₀); v = 0,8c → γ ≈ 1,67 (l = 0,6 l₀, τ = τ₀ / 0,6).',
        az: 'DİM üçün 2 «Pifaqor» sürətini yadda saxlayın: v = 0,6c → l = 0,8 l₀; v = 0,8c → l = 0,6 l₀.',
      },
    },
    siUnitResult: U.m,
  },

  // ─── СВЕТОВЫЕ КВАНТЫ И ФОТОЭФФЕКТ ─────────────────────────────
  {
    id: 'q-ph-photon',
    section: 'quantum',
    subsection: 'q-photo',
    title: { ru: 'Энергия, импульс и масса фотона', az: 'Fotonun enerjisi, impulsu və kütləsi' },
    latex: 'E = h \\nu = \\dfrac{h c}{\\lambda}, \\qquad p = \\dfrac{E}{c} = \\dfrac{h \\nu}{c} = \\dfrac{h}{\\lambda}',
    plainText: 'E = h*ν = h*c / λ; p = E / c = h / λ; m = h / (λ*c)',
    derived: [
      { latex: 'm = \\dfrac{E}{c^2} = \\dfrac{h \\nu}{c^2} = \\dfrac{h}{\\lambda c}', label: { ru: 'масса движущегося фотона', az: 'hərəkətdə olan fotonun kütləsi' } },
      { latex: 'm_{0\\,\\text{ф}} = 0', latexAz: 'm_{0\\,f} = 0', label: { ru: 'масса покоя фотона равна 0', az: 'fotonun sükunət kütləsi 0-dır' } },
      { latex: 'P = \\dfrac{N E}{t} = N_1 h \\nu', label: { ru: 'мощность излучения (N фотонов)', az: 'şüalanma gücü (N foton)' } },
    ],
    variables: [
      { symbol: 'E', name: { ru: 'энергия одного фотона (кванта)', az: 'bir fotonun (kvantın) enerjisi' }, unit: U.j, kind: 'scalar' },
      { symbol: 'h', name: { ru: 'постоянная Планка (6,63·10⁻³⁴)', az: 'Plank sabiti (6,63·10⁻³⁴)' }, unit: U.js, kind: 'scalar' },
      { symbol: '\\nu', name: { ru: 'частота излучения', az: 'şüalanma tezliyi' }, unit: U.hz, kind: 'scalar' },
      { symbol: '\\lambda', name: { ru: 'длина волны в вакууме', az: 'vakuumda dalğa uzunluğu' }, unit: U.m, kind: 'scalar' },
      { symbol: 'p', name: { ru: 'импульс фотона', az: 'fotonun impulsu' }, unit: U.kgms, kind: 'vector' },
    ],
    conditions: {
      ru: 'Фотон всегда движется в вакууме со скоростью c, не имеет электрического заряда и имеет нулевую массу покоя (m₀ = 0). Ловушка ГЭЦ: при переходе света из вакуума в среду частота ν не меняется, поэтому энергия фотона E = hν НЕ меняется! (А E = hc/λ используют с λ в вакууме.)',
      az: 'Fotonun sükunət kütləsi və yükü 0-dır. DİM tələsi: işıq vakuumdan mühitə keçdikdə tezlik ν dəyişmədiyi üçün fotonun enerjisi E = hν DƏYİŞMİR!',
    },
    dependence: {
      kind: 'inverse',
      summary: { ru: 'E, p, m ~ ν (прямая) и E, p, m ~ 1/λ (обратная)', az: 'E, p, m ~ ν (düz) və E, p, m ~ 1/λ (tərs)' },
    },
    level: 'base',
    tags: ['фотон', 'квант', 'Планк', 'hv', 'импульс фотона', 'foton', 'kvant', 'plank'],
    proportion: {
      kind: 'power',
      targetSymbol: 'E',
      targetName: { ru: 'энергия фотона', az: 'fotonun enerjisi' },
      factors: [
        { id: 'lam', symbol: '\\lambda', name: { ru: 'длина волны λ', az: 'dalğa uzunluğu λ' }, exponent: -1 },
      ],
    },
    siUnitResult: U.j,
  },
  {
    id: 'q-ph-photoeffect',
    section: 'quantum',
    subsection: 'q-photo',
    title: { ru: 'Уравнение Эйнштейна для фотоэффекта', az: 'Fotoeffekt üçün Eynşteyn tənliyi' },
    latex: 'h \\nu = A_{\\text{вых}} + E_{k\\,\\max} = A_{\\text{вых}} + \\dfrac{m_e v_{\\max}^2}{2}',
    latexAz: 'h \\nu = A_{\\text{çıx}} + E_{k\\,\\max} = A_{\\text{çıx}} + \\dfrac{m_e v_{\\max}^2}{2}',
    plainText: 'h*ν = A_вых + Ek_max = A_вых + m*v_max^2 / 2',
    plainTextAz: 'h*ν = A_çıx + Ek_max = A_çıx + m*v_max^2 / 2',
    derived: [
      { latex: '\\dfrac{h c}{\\lambda} = A_{\\text{вых}} + e U_{\\text{з}}', latexAz: '\\dfrac{h c}{\\lambda} = A_{\\text{çıx}} + e U_l' },
      { latex: 'E_{k\\,\\max} = h \\nu - A_{\\text{вых}} = e U_{\\text{з}}', latexAz: 'E_{k\\,\\max} = h \\nu - A_{\\text{çıx}} = e U_l' },
      { latex: 'v_{\\max} = \\sqrt{\\dfrac{2(h\\nu - A_{\\text{вых}})}{m_e}} = \\sqrt{\\dfrac{2 e U_{\\text{з}}}{m_e}}', latexAz: 'v_{\\max} = \\sqrt{\\dfrac{2(h\\nu - A_{\\text{çıx}})}{m_e}} = \\sqrt{\\dfrac{2 e U_l}{m_e}}' },
    ],
    variables: [
      { symbol: 'A_{\\text{вых}}', symbolAz: 'A_{\\text{çıx}}', name: { ru: 'работа выхода электрона из металла', az: 'elektronun metaldan çıxış işi' }, unit: U.j, kind: 'scalar' },
      { symbol: 'E_{k\\,\\max}', name: { ru: 'макс. кинетическая энергия фотоэлектронов', az: 'fotoelektronların maks. kinetik enerjisi' }, unit: U.j, kind: 'scalar' },
      { symbol: 'U_{\\text{з}}', symbolAz: 'U_l', name: { ru: 'запирающее (задерживающее) напряжение', az: 'ləngidici gərginlik' }, unit: U.v, kind: 'scalar' },
      { symbol: 'v_{\\max}', name: { ru: 'макс. скорость фотоэлектронов', az: 'fotoelektronların maks. sürəti' }, unit: U.ms, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Главная ловушка ГЭЦ: E_k_max, v_max и U_з зависят ТОЛЬКО от частоты света ν и рода металла (A_вых) — они НЕ зависят от интенсивности (яркости / числа фотонов)! От интенсивности зависит только фототок насыщения I_н. Если A_вых дана в эВ, переведите: 1 эВ = 1,6·10⁻¹⁹ Дж.',
      az: 'Əsas DİM tələsi: E_k_max, v_max və U_l YALNIZ işığın tezliyindən ν və metaldan (A_çıx) asılıdır — intensivlikdən ASILI DEYİL! İntensivlikdən yalnız doyma fotocərəyanı asılıdır.',
    },
    dependence: {
      kind: 'linear-offset',
      summary: { ru: 'E_k_max = hν − A_вых (линейная со смещением; удвоение ν увеличивает E_k > чем в 2 раза!)', az: 'E_k_max = hν − A_çıx (xətti, ν 2 dəfə artsa, E_k 2 dəfədən ÇOX artar!)' },
    },
    level: 'base',
    tags: ['фотоэффект', 'Эйнштейн', 'работа выхода', 'запирающее', 'fotoeffekt', 'cixis isi', 'lengidici'],
    proportion: {
      kind: 'qualitative',
      note: {
        ru: 'Из-за вычитания A_вых > 0 при увеличении частоты ν в 2 раза кинетическая энергия E_k_max (и U_з) растёт БОЛЬШЕ чем в 2 раза! (А при hν < A_вых фотоэффект вообще не идёт.)',
        az: 'A_çıx > 0 çıxıldığına görə ν 2 dəfə artdıqda E_k_max (və U_l) 2 dəfədən ÇOX artır! (hν < A_çıx olduqda fotoeffekt baş vermir.)',
      },
    },
    siUnitResult: U.j,
  },
  {
    id: 'q-ph-threshold',
    section: 'quantum',
    subsection: 'q-photo',
    title: { ru: 'Работа выхода и красная граница фотоэффекта', az: 'Çıxış işi və fotoeffektin qırmızı sərhədi' },
    latex: 'A_{\\text{вых}} = h \\nu_{\\min} = \\dfrac{h c}{\\lambda_{\\max}}, \\qquad e U_{\\text{з}} = h(\\nu - \\nu_{\\min})',
    latexAz: 'A_{\\text{çıx}} = h \\nu_{\\min} = \\dfrac{h c}{\\lambda_{\\max}}, \\qquad e U_l = h(\\nu - \\nu_{\\min})',
    plainText: 'A_вых = h*ν_min = h*c / λ_max; e*U_з = h*(ν - ν_min)',
    plainTextAz: 'A_çıx = h*ν_min = h*c / λ_max; e*U_l = h*(ν - ν_min)',
    derived: [
      { latex: '\\nu_{\\min} = \\dfrac{A_{\\text{вых}}}{h}', latexAz: '\\nu_{\\min} = \\dfrac{A_{\\text{çıx}}}{h}' },
      { latex: '\\lambda_{\\max} = \\dfrac{h c}{A_{\\text{вых}}}', latexAz: '\\lambda_{\\max} = \\dfrac{h c}{A_{\\text{çıx}}}' },
      { latex: '\\text{условие: } \\nu \\ge \\nu_{\\min} \\iff \\lambda \\le \\lambda_{\\max}', latexAz: '\\text{şərt: } \\nu \\ge \\nu_{\\min} \\iff \\lambda \\le \\lambda_{\\max}' },
    ],
    variables: [
      { symbol: '\\nu_{\\min}', name: { ru: 'минимальная частота (красная граница)', az: 'minimal tezlik (qırmızı sərhəd)' }, unit: U.hz, kind: 'scalar' },
      { symbol: '\\lambda_{\\max}', name: { ru: 'максимальная длина волны (красная граница)', az: 'maksimal dalğa uzunluğu (qırmızı sərhəd)' }, unit: U.m, kind: 'scalar' },
      { symbol: 'A_{\\text{вых}}', symbolAz: 'A_{\\text{çıx}}', name: { ru: 'работа выхода', az: 'çıxış işi' }, unit: U.j, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Ловушка ГЭЦ: красная граница — это МИНИМАЛЬНАЯ частота ν_min и МАКСИМАЛЬНАЯ длина волны λ_max! При λ > λ_max фотоэффекта нет. Работа выхода A_вых и красная граница зависят ТОЛЬКО от рода вещества катода и НЕ зависят от падающего света.',
      az: 'DİM tələsi: qırmızı sərhəd MİNİMAL tezlik ν_min və MAKSİMAL dalğa uzunluğu λ_max-dır! λ > λ_max olduqda fotoeffekt yoxdur. A_çıx yalnız metalın növündən asılıdır.',
    },
    dependence: {
      kind: 'inverse',
      summary: { ru: 'ν_min ~ A_вых; λ_max ~ 1/A_вых (не зависят от света)', az: 'ν_min ~ A_çıx; λ_max ~ 1/A_çıx (işıqdan asılı deyil)' },
    },
    level: 'base',
    tags: ['красная граница', 'работа выхода', 'nu_min', 'lambda_max', 'qirmizi serhed', 'cixis isi'],
    proportion: {
      kind: 'power',
      targetSymbol: '\\lambda_{\\max}',
      targetName: { ru: 'макс. длина волны λ_max', az: 'maks. dalğa uzunluğu λ_max' },
      factors: [
        { id: 'A', symbol: 'A_{\\text{вых}}', symbolAz: 'A_{\\text{çıx}}', name: { ru: 'работа выхода', az: 'çıxış işi' }, exponent: -1 },
      ],
    },
    siUnitResult: U.j,
  },
  {
    id: 'q-ph-pressure',
    section: 'quantum',
    subsection: 'q-photo',
    title: { ru: 'Давление света', az: 'İşığın təzyiqi' },
    latex: 'p = \\dfrac{I}{c}(1 + R) = \\dfrac{N h \\nu}{S \\Delta t \\, c}(1 + R)',
    plainText: 'p = (I / c) * (1 + R); чёрная R = 0 -> I/c; зеркало R = 1 -> 2I/c',
    plainTextAz: 'p = (I / c) * (1 + R); qara R = 0 -> I/c; güzgü R = 1 -> 2I/c',
    derived: [
      { latex: 'p_{\\text{чёрн}} = \\dfrac{I}{c}', latexAz: 'p_{\\text{qara}} = \\dfrac{I}{c}', label: { ru: 'полное поглощение (R = 0)', az: 'tam udma (R = 0)' } },
      { latex: 'p_{\\text{зерк}} = \\dfrac{2 I}{c}', latexAz: 'p_{\\text{güzgü}} = \\dfrac{2 I}{c}', label: { ru: 'полное отражение (R = 1)', az: 'tam qayıtma (R = 1)' } },
    ],
    variables: [
      { symbol: 'p', name: { ru: 'давление света (при ⊥ падении)', az: 'işığın təzyiqi (⊥ düşmədə)' }, unit: U.pa, kind: 'scalar' },
      { symbol: 'I', name: { ru: 'интенсивность света (E / (S Δt), Вт/м²)', az: 'işığın intensivliyi (Vt/m²)' }, unit: { ru: 'Вт/м²', az: 'Vt/m²' }, kind: 'scalar' },
      { symbol: 'R', name: { ru: 'коэффициент отражения (0 ≤ R ≤ 1)', az: 'qayıtma əmsalı (0 ≤ R ≤ 1)' }, unit: U.none, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Классический вопрос ГЭЦ: на зеркальную поверхность свет оказывает давление в 2 РАЗА БОЛЬШЕ, чем на чёрную (так как при отражении фотон передаёт импульс 2p, а при поглощении — p)! Опытно доказано П. Н. Лебедевым (подтверждает корпускулярно-волновую природу света и наличие импульса у фотона).',
      az: 'Klassik DİM sualı: işıq güzgü səthinə qara səthə nisbətən 2 DƏFƏ BÖYÜK təzyiq göstərir (qayıtmada ötürülən impuls 2p, udmada p-dir)!',
    },
    dependence: {
      kind: 'direct',
      summary: { ru: 'p ~ I и p ~ (1 + R); p_зерк = 2 p_чёрн', az: 'p ~ I və p ~ (1 + R); p_güzgü = 2 p_qara' },
    },
    level: 'profile',
    tags: ['давление света', 'Лебедев', 'зеркальная', 'чёрная', 'isigin tezyiqi', 'lebedev'],
    proportion: {
      kind: 'power',
      targetSymbol: 'p',
      targetName: { ru: 'давление света', az: 'işığın təzyiqi' },
      factors: [
        { id: 'I', symbol: 'I', name: { ru: 'интенсивность I', az: 'intensivlik I' }, exponent: 1 },
      ],
      constantNote: { ru: 'При неизменном коэффициенте отражения R', az: 'R qayıtma əmsalı sabit olduqda' },
    },
    siUnitResult: U.pa,
  },

  // ─── АТОМ И АТОМНОЕ ЯДРО ──────────────────────────────────────
  {
    id: 'q-nuc-bohr',
    section: 'quantum',
    subsection: 'q-nuclear',
    title: { ru: 'Постулаты Бора (энергетические переходы)', az: 'Bor postulatları (enerji keçidləri)' },
    latex: 'h \\nu = \\dfrac{h c}{\\lambda} = E_k - E_n',
    plainText: 'h*ν = h*c / λ = Ek - En',
    derived: [
      { latex: '\\nu = \\dfrac{E_k - E_n}{h}, \\qquad \\lambda = \\dfrac{h c}{E_k - E_n}' },
      { latex: 'm_e v r_n = n \\dfrac{h}{2\\pi}', label: { ru: 'квантование орбит (n = 1, 2…)', az: 'orbitlərin kvantlanması' } },
      { latex: 'E_n = -\\dfrac{13{,}6}{n^2}\\ \\text{эВ}', latexAz: 'E_n = -\\dfrac{13{,}6}{n^2}\\ \\text{eV}', label: { ru: 'уровни атома водорода', az: 'hidrogen atomunun səviyyələri' } },
    ],
    variables: [
      { symbol: 'E_k, E_n', name: { ru: 'энергии верхнего и нижнего уровней (E_k > E_n)', az: 'yuxarı və aşağı səviyyələrin enerjiləri' }, unit: U.j, kind: 'scalar' },
      { symbol: '\\nu', name: { ru: 'частота фотона', az: 'fotonun tezliyi' }, unit: U.hz, kind: 'scalar' },
      { symbol: '\\lambda', name: { ru: 'длина волны фотона', az: 'fotonun dalğa uzunluğu' }, unit: U.m, kind: 'scalar' },
      { symbol: 'n', name: { ru: 'главное квантовое число (номер орбиты)', az: 'orbitin nömrəsi (1, 2, 3…)' }, unit: U.none, kind: 'scalar' },
    ],
    conditions: {
      ru: 'В стационарном состоянии атом НЕ излучает и не поглощает! Переход вниз (E_k → E_n) — ИЗЛУЧЕНИЕ фотона; переход вверх (E_n → E_k) — ПОГЛОЩЕНИЕ. Чем длиннее стрелка перехода, тем больше ΔE и ν и тем МЕНЬШЕ длина волны λ! Ионизация водорода из n = 1 требует 13,6 эВ.',
      az: 'Stasionar halda atom şüalandırmır və udmur! Aşağı keçid — şüalanma, yuxarı keçid — udulma. Keçid oxu nə qədər uzundursa, ΔE və ν böyük, λ isə KİÇİKDİR!',
    },
    dependence: {
      kind: 'inverse',
      summary: { ru: 'ν ~ ΔE, λ ~ 1/ΔE; для водорода r_n ~ n², E_n ~ −1/n²', az: 'ν ~ ΔE, λ ~ 1/ΔE; hidrogen üçün r_n ~ n², E_n ~ −1/n²' },
    },
    level: 'base',
    tags: ['Бор', 'постулаты', 'атом', 'уровни энергии', 'водород', 'bor', 'postulat', 'enerji seviyyeleri'],
    proportion: {
      kind: 'power',
      targetSymbol: '\\lambda',
      targetName: { ru: 'длина волны фотона', az: 'fotonun dalğa uzunluğu' },
      factors: [
        { id: 'dE', symbol: '\\Delta E', name: { ru: 'разность энергий |E_k − E_n|', az: 'enerji fərqi |E_k − E_n|' }, exponent: -1 },
      ],
    },
    siUnitResult: U.j,
  },
  {
    id: 'q-nuc-structure',
    section: 'quantum',
    subsection: 'q-nuclear',
    title: { ru: 'Состав атомного ядра', az: 'Atom nüvəsinin tərkibi' },
    latex: '^{A}_{Z}\\mathrm{X}, \\qquad A = Z + N \\implies N = A - Z',
    plainText: 'A = Z + N; N = A - Z',
    derived: [
      { latex: 'q_{\\text{я}} = +Z e', latexAz: 'q_n = +Z e', label: { ru: 'заряд ядра', az: 'nüvənin yükü' } },
      { latex: 'N_e = Z', label: { ru: 'в нейтральном атоме', az: 'neytral atomda' } },
    ],
    variables: [
      { symbol: 'A', name: { ru: 'массовое число (общее число нуклонов)', az: 'kütlə ədədi (nuklonların ümumi sayı)' }, unit: U.none, kind: 'scalar' },
      { symbol: 'Z', name: { ru: 'зарядовое число (число протонов)', az: 'yük ədədi (protonların sayı)' }, unit: U.none, kind: 'scalar' },
      { symbol: 'N', name: { ru: 'число нейтронов в ядре', az: 'nüvədəki neytronların sayı' }, unit: U.none, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Нуклоны = протоны (p) + нейтроны (n). Изотопы имеют ОДИНАКОВОЕ Z (один химический элемент), но разное число нейтронов N (и разное A). Для положительного иона число электронов меньше Z, для отрицательного — больше Z.',
      az: 'Nuklonlar = protonlar + neytronlar. İzotopların Z-i eyni, neytron sayı N (və A) fərqlidir.',
    },
    dependence: {
      kind: 'linear-offset',
      summary: { ru: 'A = Z + N (верхний индекс — нуклоны, нижний — протоны)', az: 'A = Z + N (yuxarı indeks — nuklonlar, aşağı — protonlar)' },
    },
    level: 'base',
    tags: ['ядро', 'протон', 'нейтрон', 'нуклон', 'изотоп', 'nuve', 'proton', 'neytron', 'nuklon'],
    proportion: {
      kind: 'qualitative',
      note: {
        ru: 'Целочисленный подсчёт частиц: протонов Z, нейтронов (A − Z), всего нуклонов A.',
        az: 'Zərrəciklərin tam ədədlə sayılması: proton Z, neytron (A − Z), cəmi nuklon A.',
      },
    },
    siUnitResult: U.none,
  },
  {
    id: 'q-nuc-binding',
    section: 'quantum',
    subsection: 'q-nuclear',
    title: { ru: 'Дефект масс и энергия связи ядра', az: 'Kütlə defekti və nüvənin rabitə enerjisi' },
    latex: '\\Delta m = (Z m_p + N m_n) - m_{\\text{я}}, \\qquad E_{\\text{св}} = \\Delta m \\, c^2',
    latexAz: '\\Delta m = (Z m_p + N m_{\\text{ney}}) - m_{\\text{nüvə}}, \\qquad E_r = \\Delta m \\, c^2',
    plainText: 'Δm = Z*mp + (A - Z)*mn - m_я; E_св = Δm * c^2; E_уд = E_св / A',
    plainTextAz: 'Δm = Z*mp + (A - Z)*m_ney - m_nüvə; Er = Δm * c^2; E_xüs = Er / A',
    derived: [
      { latex: 'E_{\\text{уд}} = \\dfrac{E_{\\text{св}}}{A}', latexAz: 'E_{\\text{xüs}} = \\dfrac{E_r}{A}', label: { ru: 'удельная энергия связи', az: 'xüsusi rabitə enerjisi' } },
      { latex: 'E_{\\text{св}}\\,(\\text{МэВ}) \\approx 931{,}5 \\cdot \\Delta m\\,(\\text{а.е.м.})', latexAz: 'E_r\\,(\\text{MeV}) \\approx 931{,}5 \\cdot \\Delta m\\,(\\text{a.k.v.})' },
    ],
    variables: [
      { symbol: '\\Delta m', name: { ru: 'дефект масс (всегда > 0)', az: 'kütlə defekti (həmişə > 0)' }, unit: U.kg, kind: 'scalar' },
      { symbol: 'm_p, m_n', symbolAz: 'm_p, m_{\\text{ney}}', name: { ru: 'массы свободных протона и нейтрона', az: 'sərbəst proton və neytronun kütlələri' }, unit: U.kg, kind: 'scalar' },
      { symbol: 'm_{\\text{я}}', symbolAz: 'm_{\\text{nüvə}}', name: { ru: 'масса готового ядра', az: 'nüvənin kütləsi' }, unit: U.kg, kind: 'scalar' },
      { symbol: 'E_{\\text{св}}', symbolAz: 'E_r', name: { ru: 'энергия связи ядра', az: 'nüvənin rabitə enerjisi' }, unit: U.j, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Масса ядра ВСЕГДА МЕНЬШЕ суммы масс образующих его свободных нуклонов (m_я < Zm_p + Nm_n)! Устойчивость ядра характеризует именно УДЕЛЬНАЯ энергия связи E_уд = E_св/A (а не полная E_св!). При переводе из а.е.м.: 1 а.е.м. ≈ 931,5 МэВ.',
      az: 'Nüvənin kütləsi HƏMİŞƏ onu təşkil edən sərbəst nuklonların kütlələri cəmindən KİÇİKDİR! Nüvənin dayanıqlığı məhz xüsusi rabitə enerjisi E_xüs = E_r/A ilə ölçülür.',
    },
    dependence: {
      kind: 'direct',
      summary: { ru: 'E_св ~ Δm; E_уд = E_св / A (максимум около железа A ≈ 56)', az: 'E_r ~ Δm; E_xüs = E_r / A (maksimum A ≈ 56 ətrafında)' },
    },
    level: 'base',
    tags: ['дефект масс', 'энергия связи', 'удельная', '931.5', 'kutle defekti', 'rabite enerjisi'],
    proportion: {
      kind: 'power',
      targetSymbol: 'E_{\\text{св}}',
      targetSymbolAz: 'E_r',
      targetName: { ru: 'энергия связи', az: 'rabitə enerjisi' },
      factors: [
        { id: 'dm', symbol: '\\Delta m', name: { ru: 'дефект масс Δm', az: 'kütlə defekti Δm' }, exponent: 1 },
      ],
    },
    siUnitResult: U.j,
  },
  {
    id: 'q-nuc-decay',
    section: 'quantum',
    subsection: 'q-nuclear',
    title: { ru: 'Закон радиоактивного распада', az: 'Radioaktiv parçalanma qanunu' },
    latex: 'N = N_0 \\cdot 2^{-t / T}, \\qquad \\Delta N = N_0 - N = N_0\\!\\left(1 - 2^{-t / T}\\right)',
    plainText: 'N = N0 * 2^(-t/T); ΔN = N0 * (1 - 2^(-t/T))',
    derived: [
      { latex: 'm = m_0 \\cdot 2^{-t / T}', label: { ru: 'масса нераспавшихся ядер', az: 'parçalanmamış nüvələrin kütləsi' } },
      { latex: 'n = \\dfrac{t}{T} \\implies \\dfrac{N}{N_0} = \\dfrac{1}{2^n}' },
      { latex: 'A = \\lambda N, \\qquad T = \\dfrac{\\ln 2}{\\lambda}', label: { ru: 'активность (профиль)', az: 'aktivlik (profil)' } },
    ],
    variables: [
      { symbol: 'N_0', name: { ru: 'начальное число ядер (t = 0)', az: 'başlanğıc nüvə sayı (t = 0)' }, unit: U.none, kind: 'scalar' },
      { symbol: 'N', name: { ru: 'число ОСТАВШИХСЯ (нераспавшихся) ядер', az: 'QALAN (parçalanmamış) nüvələrin sayı' }, unit: U.none, kind: 'scalar' },
      { symbol: '\\Delta N', name: { ru: 'число РАСПАВШИХСЯ ядер', az: 'PARÇALANMIŞ nüvələrin sayı' }, unit: U.none, kind: 'scalar' },
      { symbol: 'T', name: { ru: 'период полураспада', az: 'yarımparçalanma periodu' }, unit: U.s, kind: 'scalar' },
    ],
    conditions: {
      ru: 'Главная ловушка ГЭЦ: внимательно читайте вопрос — спрашивают сколько ОСТАЛОСЬ (N = N₀·2⁻ⁿ) или сколько РАСПАЛОСЬ (ΔN = N₀ − N)! Например, за t = 3T остаётся 1/8 (12,5%), а распадается 7/8 (87,5%). Период полураспада T НЕ зависит от температуры, давления и массы N₀!',
      az: 'Əsas DİM tələsi: sualı diqqətlə oxuyun — QALAN (N = N₀·2⁻ⁿ) yoxsa PARÇALANAN (ΔN = N₀ − N) soruşulur! Məsələn, t = 3T-də 1/8 qalır, 7/8 parçalanır. T temperaturdan və N₀-dan asılı deyil!',
    },
    dependence: {
      kind: 'combined',
      summary: { ru: 'Показательное убывание: за каждый период T число ядер N делится на 2', az: 'Üstlü azalma: hər T periodunda N 2 dəfə azalır' },
    },
    level: 'base',
    tags: ['распад', 'полураспад', 'радиоактивность', '2^-t/T', 'yarimparcalanma', 'radioaktiv'],
    proportion: {
      kind: 'qualitative',
      note: {
        ru: 'Зависимость показательная (2⁻ᵗ/ᵀ): t = T → 50% осталось; t = 2T → 25%; t = 3T → 12,5%; t = 4T → 6,25%.',
        az: 'Üstlü asılılıq (2⁻ᵗ/ᵀ): t = T → 50% qalır; t = 2T → 25%; t = 3T → 12,5%; t = 4T → 6,25%.',
      },
    },
    siUnitResult: U.none,
  },
  {
    id: 'q-nuc-reactions',
    section: 'quantum',
    subsection: 'q-nuclear',
    title: { ru: 'Правила смещения (α, β) и выход ядерной реакции', az: 'Yerdəyişmə qaydaları (α, β) və nüvə reaksiyasının enerji çıxımı' },
    latex: '^{A}_{Z}\\mathrm{X} \\to {}^{A-4}_{Z-2}\\mathrm{Y} + {}^{4}_{2}\\mathrm{He} \\ (\\alpha), \\qquad ^{A}_{Z}\\mathrm{X} \\to {}^{A}_{Z+1}\\mathrm{Y} + {}^{0}_{-1}\\mathrm{e} \\ (\\beta^-)',
    plainText: 'α: A-4, Z-2; β-: A, Z+1; Q = (Σm_до - Σm_после) * c^2',
    plainTextAz: 'α: A-4, Z-2; β-: A, Z+1; Q = (Σm_əvvəl - Σm_sonra) * c^2',
    derived: [
      { latex: 'Q = \\left(\\sum m_{\\text{до}} - \\sum m_{\\text{после}}\\right) c^2', latexAz: 'Q = \\left(\\sum m_{\\text{əv}} - \\sum m_{\\text{son}}\\right) c^2', label: { ru: 'через массы покоя', az: 'sükunət kütlələri ilə' } },
      { latex: 'Q = \\sum E_{\\text{св, после}} - \\sum E_{\\text{св, до}}', latexAz: 'Q = \\sum E_{r,\\text{son}} - \\sum E_{r,\\text{əv}}', label: { ru: 'через энергии связи!', az: 'rabitə enerjiləri ilə!' } },
      { latex: '^{1}_{1}\\mathrm{p}, \\quad ^{1}_{0}\\mathrm{n}, \\quad ^{0}_{+1}\\mathrm{e}, \\quad ^{0}_{0}\\gamma', label: { ru: 'обозначения частиц', az: 'zərrəciklərin işarələri' } },
    ],
    variables: [
      { symbol: '^{4}_{2}\\mathrm{He}', name: { ru: 'α-частица (ядро гелия)', az: 'α-zərrəcik (helium nüvəsi)' }, unit: U.none, kind: 'scalar' },
      { symbol: '^{0}_{-1}\\mathrm{e}', name: { ru: 'β⁻-частица (электрон)', az: 'β⁻-zərrəcik (elektron)' }, unit: U.none, kind: 'scalar' },
      { symbol: 'Q', name: { ru: 'энергетический выход реакции', az: 'reaksiyanın enerji çıxımı' }, unit: U.j, kind: 'scalar' },
    ],
    conditions: {
      ru: 'В любой ядерной реакции сохраняются суммы A (верхних индексов) и Z (нижних индексов)! Ловушки ГЭЦ: 1) при β⁻-распаде Z УВЕЛИЧИВАЕТСЯ на 1 (нейтрон → протон + электрон). 2) γ-излучение не меняет ни A, ни Z. 3) Для Q через массы: ДО минус ПОСЛЕ; через энергии связи: наоборот — ПОСЛЕ минус ДО! Q > 0 — энергия выделяется, Q < 0 — поглощается.',
      az: 'İstənilən nüvə reaksiyasında A (yuxarı) və Z (aşağı) cəmləri saxlanılır! β⁻-parçalanmada Z 1 vahid ARTIR; γ-şüalanma A və Z-i dəyişmir. Kütlələrlə Q: ƏVVƏL − SONRA; rabitə enerjiləri ilə: SONRA − ƏVVƏL!',
    },
    dependence: {
      kind: 'conservation',
      summary: { ru: 'ΣA_до = ΣA_после и ΣZ_до = ΣZ_после (Q > 0 — выделение энергии)', az: 'ΣA_əv = ΣA_son və ΣZ_əv = ΣZ_son (Q > 0 — enerji ayrılır)' },
    },
    level: 'base',
    tags: ['ядерная реакция', 'альфа', 'бета', 'гамма', 'смещение', 'выход', 'nuve reaksiyasi', 'alfa', 'beta', 'yerdeyisme'],
    proportion: {
      kind: 'qualitative',
      note: {
        ru: 'Чтобы найти число α-распадов: k_α = ΔA / 4. Затем найдите число β⁻-распадов: k_β = Z_кон − (Z_нач − 2k_α).',
        az: 'α-parçalanma sayı: k_α = ΔA / 4. Sonra β⁻-parçalanma sayı: k_β = Z_son − (Z_əv − 2k_α).',
      },
    },
    siUnitResult: U.j,
  },
] as const
