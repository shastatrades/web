// web/src/enums/functionalClasses.enum.ts

import { Enum } from '@enum'

export const enumFunctionalClasses = new Enum([
  { id: 1, value: 'Mission', slug: 'mission', description: 'Directly advances the mission', examples: 'Tradesperson wages, tools & materials' },
  { id: 2, value: 'Admin', slug: 'admin', description: 'Keeps the lights on', examples: 'Rent, insurance, CTO salary & Board meetings' },
  { id: 3, value: 'Fundraising', slug: 'fundraising', description: 'Raises money', examples: 'Donor emails, grant writing, event costs, thank-you cards' },
], 'slug')
