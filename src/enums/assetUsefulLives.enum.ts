// web/src/enums/assetUsefulLives.enum.ts

import { Enum } from '@enum'


export const enumAssetUsefulLives = new Enum([
  {
    id: 1,
    value: 'Computer & IT Equipment',
    slug: 'computerItEquipment',
    years: 3,
    description: 'Electronics with fast obsolescence. Replace rather than repair after 3 years. Financial-statement life is 3 years even though IRS MACRS class life is 5; we use 3 for both books and 990 to keep the two in sync',
    examples: 'Laptops, desktops, monitors, tablets, phones, printers, routers, network switches, external drives',
  },
  {
    id: 2,
    value: 'Software & Intangible Assets',
    slug: 'softwareIntangible',
    years: 3,
    description: 'Licenses, subscriptions, and other intangible assets with a contractual or legal life. Amortize over the shorter of the license term or 3 years',
    examples: 'QuickBooks license, CAD software, domain registrations, trademarks, copyrights, royalty rights',
  },
  {
    id: 3,
    value: 'Power Tools & Small Equipment',
    slug: 'powerTools',
    years: 5,
    description: 'Motorized or powered tools that wear from daily job-site use but last multiple seasons.',
    examples: 'Drills, circular saws, nail guns, compressors, generators, pressure washers, table saws, miter saws',
  },
  {
    id: 4,
    value: 'Hand Tools & Tool Sets',
    slug: 'handTools',
    years: 5,
    description: 'Non-motorized tools with long usable life.',
    examples: 'Hammer, wrench set, screwdrivers, tape measure, tool belt, level, pliers, chisels',
  },
  {
    id: 5,
    value: 'Furniture & Fixtures',
    slug: 'furnitureFixtures',
    years: 7,
    description: 'Office and training-space furniture with slow wear. Rarely replaced except on renovation or relocation. Matches IRS MACRS 7-year class for office furniture',
    examples: 'Desks, chairs, shelving, filing cabinets, whiteboards, workbenches, storage racks',
  },
  {
    id: 6,
    value: 'Vehicles',
    slug: 'vehicles',
    years: 5,
    description: 'Titled and registered motor vehicles. 5 years for light trucks, vans, and cars; 7 years for heavy-duty trucks used daily on job sites. Trailers follow the same life as the vehicle that tows them',
    examples: 'Pickup trucks, cargo vans, passenger cars, utility trailers, cargo trailers',
  },
  {
    id: 7,
    value: 'Heavy Equipment',
    slug: 'heavyEquipment',
    years: 10,
    description: 'Large motorized equipment with a long usable life and high replacement cost. Rarely purchased outright; usually acquired through capital campaigns or restricted capital grants',
    examples: 'Excavators, skid steers, scissor lifts, boom lifts, commercial mowers, large diesel generators',
  },
  {
    id: 8,
    value: 'Leasehold Improvements',
    slug: 'leaseholdImprovements',
    years: 10,
    description: 'Renovations to a leased space. Depreciate over the shorter of the remaining lease term or the improvement useful life. If the lease is shorter than 10 years, use the lease term instead',
    examples: 'Training-bay buildout, interior walls, flooring, HVAC installation, electrical upgrades inside a leased building',
  },
  {
    id: 9,
    value: 'Building (Nonresidential)',
    slug: 'building',
    years: 39,
    description: 'Nonresidential real property using the IRS 39-year convention. Apply ONLY to the building portion of a purchased property — never to land. Split the purchase price into land and building before recording depreciation',
    examples: 'Office building, warehouse, workshop, training facility (building only, not land)',
  }
], 'slug')
