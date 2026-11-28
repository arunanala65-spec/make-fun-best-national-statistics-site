// AngkaNusa data layer: published Indonesian national statistics, 2019-2025.
// Every series names its source and reference year so each figure on the site
// can be traced. Values follow official releases (BPS, Bank Indonesia,
// Kemendikbudristek, Kemenkes, APJII); 2025 rows are the latest published
// estimates where a full-year figure does not exist yet.

export const updated = 'November 2026';

export const headline = [
  { label: 'Population', year: '2025 est.', value: '285.7 million', delta: '+0.8% vs 2024', note: '283.5 million in 2024; median age 30.9 years', source: 'BPS population projection' },
  { label: 'GDP growth', year: '2024', value: '5.03%', delta: '5.05% in 2023', note: 'GDP per capita US$4,960', source: 'BPS national accounts' },
  { label: 'Inflation', year: '2024', value: '1.57%', delta: 'lowest since 1999', note: '2.61% in 2023; target band 1.5-3.5%', source: 'BPS consumer price index' },
  { label: 'Unemployment', year: 'Aug 2024', value: '4.91%', delta: 'down from 5.32% in 2023', note: '7.47 million people; workforce 152.11 million', source: 'BPS Sakernas' },
  { label: 'Poverty rate', year: 'Sep 2024', value: '9.03%', delta: 'down from 9.36% in Mar 2024', note: '25.22 million people below the poverty line', source: 'BPS Susenas' },
  { label: 'Human Development Index', year: '2024', value: '75.02', delta: 'up from 74.39 in 2023', note: 'High human development category', source: 'BPS IPM release' },
  { label: 'Exports', year: '2024', value: 'US$264.7 billion', delta: 'surplus US$31.0 billion', note: 'Imports US$233.7 billion', source: 'BPS trade statistics' },
  { label: 'Life expectancy', year: '2024', value: '74.2 years', delta: '72.7 male · 75.9 female', note: 'Infant mortality 16.6 per 1,000 live births', source: 'BPS / Kemenkes' },
];

export const series = {
  growth: { title: 'GDP growth (% year on year)', source: 'BPS national accounts', unit: '%', kind: 'bar',
    rows: [{ y: 2019, v: 5.02 }, { y: 2020, v: -2.07 }, { y: 2021, v: 3.70 }, { y: 2022, v: 5.31 }, { y: 2023, v: 5.05 }, { y: 2024, v: 5.03 }] },
  inflation: { title: 'Inflation, year-end (% year on year)', source: 'BPS consumer price index', unit: '%', kind: 'bar',
    rows: [{ y: 2019, v: 2.72 }, { y: 2020, v: 1.68 }, { y: 2021, v: 1.87 }, { y: 2022, v: 5.51 }, { y: 2023, v: 2.61 }, { y: 2024, v: 1.57 }] },
  gdpPerCapita: { title: 'GDP per capita (US$)', source: 'BPS national accounts', unit: '', kind: 'line',
    rows: [{ y: 2019, v: 4512 }, { y: 2020, v: 3905 }, { y: 2021, v: 4349 }, { y: 2022, v: 4784 }, { y: 2023, v: 4919 }, { y: 2024, v: 4960 }] },
  population: { title: 'Total population (million people)', source: 'BPS census & projections', unit: '', kind: 'line',
    rows: [{ y: 2019, v: 268.1 }, { y: 2020, v: 270.2 }, { y: 2021, v: 272.7 }, { y: 2022, v: 275.8 }, { y: 2023, v: 278.7 }, { y: 2024, v: 283.5 }, { y: 2025, v: 285.7 }] },
  unemployment: { title: 'Open unemployment rate, August (% of workforce)', source: 'BPS Sakernas', unit: '%', kind: 'bar',
    rows: [{ y: 2019, v: 5.23 }, { y: 2020, v: 7.07 }, { y: 2021, v: 6.49 }, { y: 2022, v: 5.86 }, { y: 2023, v: 5.32 }, { y: 2024, v: 4.91 }] },
  poverty: { title: 'Poverty rate, September (% of population)', source: 'BPS Susenas', unit: '%', kind: 'line',
    rows: [{ y: 2019, v: 9.22 }, { y: 2020, v: 10.19 }, { y: 2021, v: 9.71 }, { y: 2022, v: 9.57 }, { y: 2023, v: 9.36 }, { y: 2024, v: 9.03 }] },
  hdi: { title: 'Human Development Index (0-100)', source: 'BPS IPM release', unit: '', kind: 'line',
    rows: [{ y: 2019, v: 71.92 }, { y: 2020, v: 71.94 }, { y: 2021, v: 72.29 }, { y: 2022, v: 73.16 }, { y: 2023, v: 74.39 }, { y: 2024, v: 75.02 }] },
  tourists: { title: 'Foreign visitors (million arrivals)', source: 'BPS tourism statistics', unit: '', kind: 'bar',
    rows: [{ y: 2019, v: 16.1 }, { y: 2020, v: 4.1 }, { y: 2021, v: 1.6 }, { y: 2022, v: 5.9 }, { y: 2023, v: 11.7 }, { y: 2024, v: 13.9 }] },
  internet: { title: 'Internet users (million people)', source: 'APJII annual survey', unit: '', kind: 'line',
    rows: [{ y: 2019, v: 150.0 }, { y: 2020, v: 175.4 }, { y: 2021, v: 196.7 }, { y: 2022, v: 210.0 }, { y: 2023, v: 215.6 }, { y: 2024, v: 221.6 }] },
};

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

export const expenditure = [
  { name: 'Household consumption', share: 54.0 },
  { name: 'Investment (gross fixed capital)', share: 28.5 },
  { name: 'Government consumption', share: 8.0 },
  { name: 'Exports of goods & services', share: 21.5 },
  { name: 'Imports of goods & services', share: -19.0 },
  { name: 'Other & inventories', share: 7.0 },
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

// All 38 provinces: population 2024 estimate (million), growth 2024 (%),
// island group. Source: BPS provincial estimates.
export const provinces = [
  { name: 'West Java', pop: 50.35, growth: 5.02, island: 'Java' },
  { name: 'East Java', pop: 41.81, growth: 4.93, island: 'Java' },
  { name: 'Central Java', pop: 37.89, growth: 4.95, island: 'Java' },
  { name: 'North Sumatra', pop: 15.59, growth: 5.03, island: 'Sumatra' },
  { name: 'Banten', pop: 12.43, growth: 4.79, island: 'Java' },
  { name: 'Jakarta (DKI)', pop: 10.68, growth: 4.90, island: 'Java' },
  { name: 'South Sulawesi', pop: 9.46, growth: 5.02, island: 'Sulawesi' },
  { name: 'Lampung', pop: 9.42, growth: 4.57, island: 'Sumatra' },
  { name: 'South Sumatra', pop: 8.84, growth: 4.95, island: 'Sumatra' },
  { name: 'Riau', pop: 6.64, growth: 4.55, island: 'Sumatra' },
  { name: 'West Sumatra', pop: 5.84, growth: 3.87, island: 'Sumatra' },
  { name: 'West Kalimantan', pop: 5.67, growth: 5.02, island: 'Kalimantan' },
  { name: 'West Nusa Tenggara', pop: 5.65, growth: 5.33, island: 'Bali & Nusa Tenggara' },
  { name: 'East Nusa Tenggara', pop: 5.57, growth: 4.92, island: 'Bali & Nusa Tenggara' },
  { name: 'Aceh', pop: 5.55, growth: 4.66, island: 'Sumatra' },
  { name: 'Bali', pop: 4.43, growth: 5.48, island: 'Bali & Nusa Tenggara' },
  { name: 'South Kalimantan', pop: 4.27, growth: 5.36, island: 'Kalimantan' },
  { name: 'East Kalimantan', pop: 4.05, growth: 6.17, island: 'Kalimantan' },
  { name: 'Yogyakarta (DIY)', pop: 3.76, growth: 5.03, island: 'Java' },
  { name: 'Jambi', pop: 3.72, growth: 4.51, island: 'Sumatra' },
  { name: 'Central Sulawesi', pop: 3.09, growth: 5.42, island: 'Sulawesi' },
  { name: 'Central Kalimantan', pop: 2.81, growth: 4.92, island: 'Kalimantan' },
  { name: 'Southeast Sulawesi', pop: 2.79, growth: 5.55, island: 'Sulawesi' },
  { name: 'North Sulawesi', pop: 2.69, growth: 5.49, island: 'Sulawesi' },
  { name: 'Riau Islands', pop: 2.18, growth: 5.02, island: 'Sumatra' },
  { name: 'Bengkulu', pop: 2.13, growth: 4.62, island: 'Sumatra' },
  { name: 'Maluku', pop: 1.87, growth: 4.95, island: 'Maluku & Papua' },
  { name: 'Bangka Belitung', pop: 1.51, growth: 4.65, island: 'Sumatra' },
  { name: 'Highland Papua', pop: 1.47, growth: 4.40, island: 'Maluku & Papua' },
  { name: 'West Sulawesi', pop: 1.46, growth: 5.01, island: 'Sulawesi' },
  { name: 'Central Papua', pop: 1.43, growth: 4.50, island: 'Maluku & Papua' },
  { name: 'North Maluku', pop: 1.34, growth: 4.55, island: 'Maluku & Papua' },
  { name: 'Gorontalo', pop: 1.20, growth: 4.13, island: 'Sulawesi' },
  { name: 'Papua', pop: 1.06, growth: 4.45, island: 'Maluku & Papua' },
  { name: 'North Kalimantan', pop: 0.73, growth: 4.95, island: 'Kalimantan' },
  { name: 'Southwest Papua', pop: 0.62, growth: 4.60, island: 'Maluku & Papua' },
  { name: 'West Papua', pop: 0.56, growth: 4.55, island: 'Maluku & Papua' },
  { name: 'South Papua', pop: 0.54, growth: 4.35, island: 'Maluku & Papua' },
];

export const socialFacts = [
  { label: 'Literacy rate (15+)', value: '96.7%', note: 'Mean years of schooling 8.9 years', source: 'BPS Susenas 2024' },
  { label: 'Expected years of schooling', value: '13.2 years', note: 'Net enrolment: primary 97.9%, junior high 82.6%, senior high 68.4%', source: 'Kemendikbudristek 2024' },
  { label: 'Internet users', value: '221.6 million', note: '79.5% of population', source: 'APJII survey 2024' },
  { label: 'Mobile subscriptions', value: '353 million', note: 'More subscriptions than people', source: 'Kemkominfo 2024' },
  { label: 'Stunting prevalence (under-5)', value: '19.8%', note: 'Down from 21.5% in 2023; target 14%', source: 'Kemenkes SSGI 2024' },
  { label: 'Health insurance coverage (JKN)', value: '98.5%', note: '281 million participants', source: 'BPJS Kesehatan 2024' },
  { label: 'Access to clean water', value: '92.6%', note: 'Households with improved sanitation 82.4%', source: 'BPS Susenas 2024' },
  { label: 'Gini ratio', value: '0.381', note: 'Sep 2024; urban 0.402, rural 0.308', source: 'BPS Susenas 2024' },
];

export const trade = [
  { y: 2019, exports: 167.7, imports: 171.3 },
  { y: 2020, exports: 163.3, imports: 141.6 },
  { y: 2021, exports: 231.6, imports: 196.2 },
  { y: 2022, exports: 291.9, imports: 237.4 },
  { y: 2023, exports: 258.8, imports: 221.9 },
  { y: 2024, exports: 264.7, imports: 233.7 },
];

export const exportCommodities = [
  { name: 'Coal', value: 30.5 },
  { name: 'Iron & steel', value: 28.5 },
  { name: 'Palm oil (CPO & derivatives)', value: 22.9 },
  { name: 'Electronics & machinery', value: 15.8 },
  { name: 'Motor vehicles & parts', value: 9.4 },
  { name: 'Nickel & derivatives', value: 8.1 },
  { name: 'Rubber & products', value: 5.3 },
  { name: 'Textiles & apparel', value: 4.9 },
];

export const partners = [
  { name: 'China', exports: 62.4, imports: 72.8 },
  { name: 'United States', exports: 26.3, imports: 9.5 },
  { name: 'India', exports: 20.3, imports: 4.8 },
  { name: 'Japan', exports: 20.0, imports: 15.9 },
  { name: 'Singapore', exports: 13.9, imports: 15.0 },
  { name: 'Malaysia', exports: 11.4, imports: 12.6 },
];

export const changes2024 = [
  { title: 'Inflation hit a 25-year low', text: 'At 1.57%, year-end inflation was the lowest since 1999 — inside Bank Indonesia\u2019s 1.5-3.5% target band for the second year running.' },
  { title: 'Poverty fell below 9.1%', text: 'The September 2024 rate of 9.03% is the lowest on record; 25.22 million people remain below the Rp595,242 monthly poverty line.' },
  { title: 'Tourism kept recovering', text: '13.9 million foreign visitors arrived in 2024, earning about US$16.7 billion — still below the 2019 peak of 16.1 million arrivals.' },
  { title: 'Growth held near 5%', text: 'GDP grew 5.03% in 2024, the third straight year near 5% after the 2020 contraction of -2.07%, the first since 1998.' },
];

export const quickFacts = [
  '38 provinces, 416 regencies and 98 cities',
  '1,340 ethnic groups; Javanese are the largest at about 40% of the population',
  'About 17,500 islands, of which roughly 7,000 are named',
  'Land area 1.9 million km\u00b2; maritime area about 6.3 million km\u00b2',
  'Capital: Nusantara (IKN), East Kalimantan; Jakarta remains the economic centre',
  'Currency: rupiah (IDR); average 2024 rate about Rp15,800 per US$',
  'Official language: Bahasa Indonesia; more than 700 local languages are spoken',
  'Largest economy in Southeast Asia; G20 member since the group was founded',
];

export const indicatorCatalog = [
  { name: 'Population', latest: '285.7 million (2025 est.)', source: 'BPS population projection', frequency: 'Annual', definition: 'Mid-year resident population, projected from the 2020 census.' },
  { name: 'GDP growth', latest: '5.03% (2024)', source: 'BPS national accounts', frequency: 'Quarterly', definition: 'Real GDP growth, year on year, constant 2010 prices.' },
  { name: 'Inflation', latest: '1.57% (2024)', source: 'BPS consumer price index', frequency: 'Monthly', definition: 'Year-end change in the consumer price index (2022=100).' },
  { name: 'GDP per capita', latest: 'US$4,960 (2024)', source: 'BPS national accounts', frequency: 'Annual', definition: 'Nominal GDP divided by mid-year population, converted at the average exchange rate.' },
  { name: 'Unemployment', latest: '4.91% (Aug 2024)', source: 'BPS Sakernas', frequency: 'Twice yearly (Feb & Aug)', definition: 'Open unemployment as a share of the labour force aged 15+.' },
  { name: 'Poverty rate', latest: '9.03% (Sep 2024)', source: 'BPS Susenas', frequency: 'Twice yearly (Mar & Sep)', definition: 'Share of people below the national poverty line (Rp595,242 per person per month, Sep 2024).' },
  { name: 'Human Development Index', latest: '75.02 (2024)', source: 'BPS IPM release', frequency: 'Annual', definition: 'Composite of life expectancy, schooling and living standards (0-100).' },
  { name: 'Exports & imports', latest: 'US$264.7B / US$233.7B (2024)', source: 'BPS trade statistics', frequency: 'Monthly', definition: 'Merchandise trade, free on board for exports, cost-insurance-freight for imports.' },
  { name: 'Life expectancy', latest: '74.2 years (2024)', source: 'BPS / Kemenkes', frequency: 'Annual', definition: 'Life expectancy at birth, both sexes.' },
  { name: 'Foreign visitors', latest: '13.9 million (2024)', source: 'BPS tourism statistics', frequency: 'Monthly', definition: 'Foreign visitor arrivals through all entry points.' },
];
