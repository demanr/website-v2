export interface Position {
  company: string;
  title: string;
  startDate: Date;
  description: string;
}

export const positions: Position[] = [
  { company: 'Google', title: 'Software Engineer', startDate: new Date(2026, 7, 1), description: 'Cost-effective AI testing' },
  { company: 'Google', title: 'Software Engineering Intern', startDate: new Date(2025, 4, 1), description: 'Angular accessibility and interopability' },
  { company: 'Vidyard', title: 'Software Developer Co-op', startDate: new Date(2024, 8, 1), description: 'Billing and invoicing systems' },
  { company: 'Okta', title: 'Software Engineer Intern', startDate: new Date(2024, 4, 1), description: 'Internal workflow optimization' },
  { company: '1Password', title: 'Developer Co-op', startDate: new Date(2023, 4, 1), description: 'UX for product data insights' },
];
