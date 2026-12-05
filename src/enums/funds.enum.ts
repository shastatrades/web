// web/src/enums/funds.enum.ts

import { Enum } from '@enum'

export const enumFunds = new Enum([
  { id: 1, value: 'General Operating', slug: 'generalOperating', description: 'Labels unrestricted money the board can direct to any mission use, with no donor strings attached.' },
  { id: 2, value: 'Operating Reserve', slug: 'operatingReserve', description: 'Labels board-designated savings equal to 3 months of operating expenses, locked so a lost grant or slow quarter never forces layoffs.' },
  { id: 3, value: 'Capital & Equipment', slug: 'capitalAndEquipment', description: 'Labels board-designated savings set aside to buy or replace long-lived assets like trucks, tools, and computers.' },
  { id: 4, value: 'Workforce Development', slug: 'workforceDevelopment', description: 'Labels donor-restricted money for recruiting, training, and paying skilled tradespeople.' },
  { id: 5, value: 'Opportunity Youth', slug: 'opportunityYouth', description: 'Labels donor-restricted money for young adults (age 16–24) who are not in school and not working.' },
  { id: 6, value: 'Apprenticeship Training', slug: 'apprenticeshipTraining', description: 'Labels donor-restricted money for structured training costs like study guides, safety certifications, and exam prep.' },
  { id: 7, value: 'Mentor Development', slug: 'mentorDevelopment', description: 'Labels donor-restricted money to recruit, train, and compensate the experienced tradespeople who mentor apprentices.' },
  { id: 8, value: 'Low & Moderate Income', slug: 'lowAndModerateIncome', description: 'Labels donor-restricted money to subsidize repairs for households that cannot afford market rates.' },
  { id: 9, value: 'Elderly Assistance', slug: 'elderlyAssistance', description: 'Labels donor-restricted money to serve seniors on fixed incomes before their home repairs become hazards.' },
  { id: 10, value: 'Community Repair', slug: 'communityRepair', description: 'Labels donor-restricted money to deliver affordable trade services across Siskiyou County.' },
  { id: 11, value: 'Wildfire Repair', slug: 'wildfireRepair', description: 'Labels donor-restricted money to harden homes against wildfire (e.g., dry wood roofs, bad siding, defensible space).' },
], 'slug')
