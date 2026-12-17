import type { SectionId, SectionMeta, SubsectionMeta } from '../types.ts'

export const SECTIONS: readonly SectionMeta[] = [
  {
    id: 'mechanics',
    title: { ru: 'Механика', az: 'Mexanika' },
    shortTitle: { ru: 'Механика', az: 'Mexanika' },
    subsections: [
      { id: 'mech-kinematics', section: 'mechanics', title: { ru: 'Кинематика', az: 'Kinematika' } },
      { id: 'mech-dynamics', section: 'mechanics', title: { ru: 'Динамика', az: 'Dinamika' } },
      { id: 'mech-statics', section: 'mechanics', title: { ru: 'Статика и механизмы', az: 'Statika və mexanizmlər' } },
      { id: 'mech-hydrostatics', section: 'mechanics', title: { ru: 'Гидростатика и аэростатика', az: 'Hidrostatika və aerostatika' } },
      { id: 'mech-conservation', section: 'mechanics', title: { ru: 'Законы сохранения, работа и энергия', az: 'Saxlanma qanunları, iş və enerji' } },
      { id: 'mech-oscillations', section: 'mechanics', title: { ru: 'Механические колебания и волны', az: 'Mexaniki rəqslər və dalğalar' } },
    ],
  },
  {
    id: 'thermodynamics',
    title: { ru: 'Молекулярная физика и термодинамика', az: 'Molekulyar fizika və termodinamika' },
    shortTitle: { ru: 'МКТ и термодинамика', az: 'MKN və termodinamika' },
    subsections: [
      { id: 'thermo-mkt', section: 'thermodynamics', title: { ru: 'Основы МКТ и газовые уравнения', az: 'MKN-nin əsasları və qaz tənlikləri' } },
      { id: 'thermo-isoprocesses', section: 'thermodynamics', title: { ru: 'Изопроцессы', az: 'İzoproseslər' } },
      { id: 'thermo-humidity', section: 'thermodynamics', title: { ru: 'Влажность воздуха и пары', az: 'Havanın rütubəti və buxarlar' } },
      { id: 'thermo-solids', section: 'thermodynamics', title: { ru: 'Свойства жидкостей и твёрдых тел', az: 'Maye və bərk cisimlərin xassələri' } },
      { id: 'thermo-laws', section: 'thermodynamics', title: { ru: 'Термодинамика и тепловые машины', az: 'Termodinamika və istilik mühərrikləri' } },
    ],
  },
  {
    id: 'electrodynamics',
    title: { ru: 'Электродинамика', az: 'Elektrodinamika' },
    shortTitle: { ru: 'Электродинамика', az: 'Elektrodinamika' },
    subsections: [
      { id: 'em-electrostatics', section: 'electrodynamics', title: { ru: 'Электростатика и конденсаторы', az: 'Elektrostatika və kondensatorlar' } },
      { id: 'em-dc', section: 'electrodynamics', title: { ru: 'Постоянный ток и электролиз', az: 'Sabit cərəyan və elektroliz' } },
      { id: 'em-magnetism', section: 'electrodynamics', title: { ru: 'Магнитное поле', az: 'Maqnit sahəsi' } },
      { id: 'em-induction', section: 'electrodynamics', title: { ru: 'Электромагнитная индукция', az: 'Elektromaqnit induksiyası' } },
      { id: 'em-ac', section: 'electrodynamics', title: { ru: 'Колебания, переменный ток и волны', az: 'Rəqslər, dəyişən cərəyan və dalğalar' } },
    ],
  },
  {
    id: 'optics',
    title: { ru: 'Оптика', az: 'Optika' },
    shortTitle: { ru: 'Оптика', az: 'Optika' },
    subsections: [
      { id: 'opt-geometric', section: 'optics', title: { ru: 'Геометрическая оптика и линзы', az: 'Həndəsi optika və linzalar' } },
      { id: 'opt-wave', section: 'optics', title: { ru: 'Волновая оптика', az: 'Dalğa optikası' } },
    ],
  },
  {
    id: 'quantum',
    title: { ru: 'Квантовая, атомная и ядерная физика', az: 'Kvant, atom və nüvə fizikası' },
    shortTitle: { ru: 'Квантовая и ядерная', az: 'Kvant və nüvə' },
    subsections: [
      { id: 'q-relativity', section: 'quantum', title: { ru: 'Основы СТО', az: 'Xüsusi nisbilik nəzəriyyəsi' } },
      { id: 'q-photo', section: 'quantum', title: { ru: 'Световые кванты и фотоэффект', az: 'İşıq kvantları və fotoeffekt' } },
      { id: 'q-nuclear', section: 'quantum', title: { ru: 'Атом и атомное ядро', az: 'Atom və atom nüvəsi' } },
    ],
  },
] as const

export const SECTION_MAP: ReadonlyMap<SectionId, SectionMeta> = new Map(
  SECTIONS.map((s) => [s.id, s]),
)

export const SUBSECTION_MAP: ReadonlyMap<string, SubsectionMeta> = new Map(
  SECTIONS.flatMap((s) => s.subsections.map((sub) => [sub.id, sub] as const)),
)
