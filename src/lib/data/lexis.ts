export interface LexisSegment {
  startDate: string;
  endDate: string;
  /** Still running: the bar ends at the chart edge and the end date reads "Present". */
  ongoing?: boolean;
}

/** One chart row. Several segments draw several bars on the same row. */
export interface LexisEntry {
  label: string;
  type: 'education' | 'research' | 'work' | 'personal';
  segments: LexisSegment[];
}

export interface LexisMarker {
  label: string;
  date: string;
  age: number;
}

/** Rows are drawn top to bottom in this order. */
export const lexisEntries: LexisEntry[] = [
  { label: 'Computational Biologist, GSC', type: 'work', segments: [
    { startDate: '2026-06-01', endDate: '2027-01-01', ongoing: true }
  ]},
  { label: 'Data Scientist (ML Engineering, UBC)', type: 'work', segments: [
    { startDate: '2026-05-01', endDate: '2026-07-01' }
  ]},
  { label: 'Graduate Teaching Assistant, UBC', type: 'work', segments: [
    { startDate: '2025-12-01', endDate: '2026-07-01' }
  ]},
  { label: 'MDS, UBC', type: 'education', segments: [
    { startDate: '2025-08-01', endDate: '2026-07-01' }
  ]},
  { label: 'Work, Independent Projects & Upskilling', type: 'research', segments: [
    { startDate: '2020-10-01', endDate: '2025-08-01' }
  ]},
  { label: 'Research Associate, IISER', type: 'work', segments: [
    { startDate: '2017-05-01', endDate: '2020-08-01' }
  ]},
  { label: 'Thesis: 3D Genome & CNEs, IISER', type: 'research', segments: [
    { startDate: '2016-05-01', endDate: '2017-05-01' }
  ]},
  { label: 'BS-MS Biology, IISER', type: 'education', segments: [
    { startDate: '2012-08-01', endDate: '2017-05-01' }
  ]}
];
export const lexisMarkers: LexisMarker[] = [
  { label: 'relocated to CANADA', date: '2020-08-01', age: 26 }
];
