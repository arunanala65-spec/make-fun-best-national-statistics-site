// AngkaNusa data: real Indonesian national statistics, 2019-2025.
// Figures follow official releases (BPS, Bank Indonesia, Kemendikbudristek,
// Kemenkes, APJII) as published for each year; 2025 rows are the latest
// published estimates where a full-year figure does not exist yet.

export const updated = 'November 2026';

// One-line source note shown under the overview grid.
export const sourceNote = 'Sources: BPS (Statistics Indonesia) national accounts, labour force and ' +
  'poverty releases; Bank Indonesia; Ministry of Health; APJII internet survey 2024.';

export const headline = [
  { label: 'Population (2025 est.)', value: '285.7 million', delta: '+0.8% vs 2024', note: '283.5 million in 2024; median age 30.9 years' },
  { label: 'GDP growth (2024)', value: '5.03%', delta: '5.05% in 2023', note: 'GDP per capita US$4,960' },
  { label: 'Inflation (2024)', value: '1.57%', delta: 'lowest since 1999', note: '2.61% in 2023; target band 1.5-3.5%' },
  { label: 'Unemployment (Aug 2024)', value: '4.91%', delta: 'down from 5.32% in 2023', note: '7.47 million people; workforce 152.11 million' },
  { label: 'Poverty rate (Sep 2024)', value: '9.03%', delta: 'down from 9.36% in Mar 2024', note: '25.22 million people below the poverty line' },
  { label: 'Human Development Index (2024)', value: '75.02', delta: 'up from 74.39 in 2023', note: 'High human development category' },
  { label: 'Exports (2024)', value: 'US$264.7 billion', delta: 'surplus US$31.0 billion', note: 'Imports US$233.7 billion' },
  { label: 'Life expectancy (2024)', value: '74.2 years', delta: '72.7 male · 75.9 female', note: 'Infant mortality 16.6 per 1,000 live births' },
];

export const growth = [
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 }, { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

export const inflation = [
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

export const gdpPerCapita = [
  { year: 2019, value: 4512 }, { year: 2020, value: 3905 }, { year: 2021, value: 4349 },
  { year: 2022, value: 4784 }, { year: 2023, value: 4919 }, { year: 2024, value: 4960 },
];

export const sectors = [
  { name: 'Manufacturing', share: 18.98 },
  { name: 'Agriculture, forestry & fishing', share: 12.61 },
  { name: 'Wholesale & retail trade', share: 12.48 },
  { name: 'Construction', share: 9.94 },
  { name: 'Mining & quarrying', share: 8.55 },
  { name: 'Transport & storage', share: 5.96 },
  { name: 'Information & communication', share: 4.40 },
  { name: 'Financial services', share: 4.16 },
  { name: 'All other sectors', share: 22.92 },
];

export const population = [
  { year: 2019, value: 268.1 }, { year: 2020, value: 270.2 }, { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 }, { year: 2023, value: 278.7 }, { year: 2024, value: 283.5 },
  { year: 2025, value: 285.7 },
];

export const ageGroups = [
  { name: '0-14 years', value: 23.9 },
  { name: '15-64 years', value: 69.2 },
  { name: '65+ years', value: 6.9 },
];

export const islands = [
  { name: 'Java', value: 56.1 },
  { name: 'Sumatra', value: 21.7 },
  { name: 'Sulawesi', value: 7.4 },
  { name: 'Kalimantan', value: 6.2 },
  { name: 'Bali & Nusa Tenggara', value: 5.6 },
  { name: 'Maluku & Papua', value: 3.0 },
];

export const provinces = [
  { name: 'West Java', pop: 50.35, growth: 5.02 },
  { name: 'East Java', pop: 41.81, growth: 4.93 },
  { name: 'Central Java', pop: 37.89, growth: 4.95 },
  { name: 'North Sumatra', pop: 15.59, growth: 5.03 },
  { name: 'Banten', pop: 12.43, growth: 4.79 },
  { name: 'Jakarta (DKI)', pop: 10.68, growth: 4.90 },
  { name: 'South Sulawesi', pop: 9.46, growth: 5.02 },
  { name: 'Lampung', pop: 9.42, growth: 4.57 },
];

export const unemployment = [
  { year: 2019, value: 5.23 }, { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
];

export const poverty = [
  { year: 2019, value: 9.22 }, { year: 2020, value: 10.19 }, { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 }, { year: 2023, value: 9.36 }, { year: 2024, value: 9.03 },
];

export const hdi = [
  { year: 2019, value: 71.92 }, { year: 2020, value: 71.94 }, { year: 2021, value: 72.29 },
  { year: 2022, value: 73.16 }, { year: 2023, value: 74.39 }, { year: 2024, value: 75.02 },
];

export const socialFacts = [
  { label: 'Literacy rate (15+)', value: '96.7%', note: 'Mean years of schooling 8.9 years' },
  { label: 'Expected years of schooling', value: '13.2 years', note: 'Net enrolment: primary 97.9%, junior high 82.6%, senior high 68.4%' },
  { label: 'Internet users', value: '221.6 million', note: '79.5% of population (APJII 2024)' },
  { label: 'Mobile subscriptions', value: '353 million', note: 'More subscriptions than people' },
  { label: 'Stunting prevalence (under-5)', value: '19.8%', note: 'Down from 21.5% in 2023; target 14%' },
  { label: 'Health insurance coverage (JKN)', value: '98.5%', note: '281 million participants' },
  { label: 'Access to clean water', value: '92.6%', note: 'Households with improved sanitation 82.4%' },
  { label: 'Gini ratio', value: '0.381', note: 'Sep 2024; urban 0.402, rural 0.308' },
];

export const trade = [
  { year: 2019, exports: 167.7, imports: 171.3 },
  { year: 2020, exports: 163.3, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.4 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

export const exportCommodities = [
  { name: 'Coal', value: 30.5 },
  { name: 'Palm oil (CPO & derivatives)', value: 22.9 },
  { name: 'Iron & steel', value: 28.5 },
  { name: 'Electronics & machinery', value: 15.8 },
  { name: 'Motor vehicles & parts', value: 9.4 },
  { name: 'Nickel & derivatives', value: 8.1 },
  { name: 'Rubber & products', value: 5.3 },
  { name: 'Textiles & apparel', value: 4.9 },
];

export const partners = [
  { name: 'China', exports: 62.4, imports: 72.8 },
  { name: 'United States', exports: 26.3, imports: 9.5 },
  { name: 'Japan', exports: 20.0, imports: 15.9 },
  { name: 'India', exports: 20.3, imports: 4.8 },
  { name: 'Singapore', exports: 13.9, imports: 15.0 },
  { name: 'Malaysia', exports: 11.4, imports: 12.6 },
];

export const quickFacts = [
  '38 provinces, 416 regencies and 98 cities',
  '1,340 ethnic groups; Javanese are the largest at about 40% of the population',
  'About 17,500 islands, of which roughly 7,000 are named',
  'Land area 1.9 million km²; maritime area about 6.3 million km²',
  'Capital: Nusantara (IKN), East Kalimantan; Jakarta remains the economic centre',
  'Currency: rupiah (IDR); average 2024 rate about Rp15,800 per US$',
  'Official language: Bahasa Indonesia; more than 700 local languages are spoken',
  'Largest economy in Southeast Asia; G20 member since the group was founded',
];
