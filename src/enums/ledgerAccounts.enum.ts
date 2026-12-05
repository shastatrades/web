// web/src/enums/ledgerAccounts.enum.ts

import { Enum } from '@enum'


export const enumLedgerAccounts = new Enum([
  // Assets (1xxx)
  { id: 1010, value: 'Checking', slug: 'checking', description: 'Holds the cash we use for day-to-day operations, commingled across 10 of 11 funds.', isAddReceiptItemCompatible: false },
  { id: 1020, value: 'Savings', slug: 'savings', description: 'Holds the board-designated Operating Reserve cash.', isAddReceiptItemCompatible: false },
  { id: 1030, value: 'Investments, Brokerage', slug: 'investmentsBrokerage', description: "Holds the value of donated securities until sold, with the donor's fund label following the money even after conversion to cash.", isAddReceiptItemCompatible: false },
  { id: 1100, value: 'Pledges Receivable', slug: 'pledgesReceivable', description: 'Holds the value of unconditional promises to give that we have not yet collected.', isAddReceiptItemCompatible: false },
  { id: 1110, value: 'Grants Receivable', slug: 'grantsReceivable', description: 'Holds the value of grants that have been awarded but not yet disbursed.', isAddReceiptItemCompatible: false },
  { id: 1200, value: 'Resale Material Inventory', slug: 'resaleMaterialInventory', description: 'Holds the value of goods we intend to sell rather than use, tracked here until a sale converts them to cost of goods sold.', isAddReceiptItemCompatible: true },
  { id: 1500, value: 'Vehicles', slug: 'vehicles', description: 'Holds the original cost of every vehicle we own (or the FMV of donated ones), moving only on purchase or disposal.', isAddReceiptItemCompatible: true },
  { id: 1510, value: 'Vehicles Accumulated Depreciation', slug: 'vehiclesAccumulatedDepreciation', description: 'Holds the total wear on every vehicle we own, reducing the book value of 1500 without changing its original cost.', isAddReceiptItemCompatible: false },
  { id: 1600, value: 'Equipment, Tools & Laptops', slug: 'equipmentToolsAndLaptops', description: 'Holds the original cost of durable equipment, tools, and laptops we own.', isAddReceiptItemCompatible: true },
  { id: 1610, value: 'Accumulated depreciation — equipment', slug: 'accumulatedDepreciationEquipment', description: 'Holds the total wear on equipment we own, reducing the book value of 1600.', isAddReceiptItemCompatible: false },
  { id: 1700, value: 'Intangible assets — software, licenses', slug: 'intangibleAssetsSoftwareLicenses', description: 'Holds the original cost of software licenses and other intangible assets we own.', isAddReceiptItemCompatible: true },
  { id: 1800, value: 'Land & Building', slug: 'landAndBuilding', description: 'Holds the original cost of land and buildings we own, with land never depreciated.', isAddReceiptItemCompatible: true },
  { id: 1810, value: 'Accumulated depreciation — building', slug: 'accumulatedDepreciationBuilding', description: 'Holds the total wear on the building portion of 1800, since land never depreciates.', isAddReceiptItemCompatible: false },

  // Liabilities (2xxx
  { id: 2010, value: 'Accounts Payable', slug: 'accountsPayable', description: 'Holds the value of bills we owe to vendors for goods or services already received.', isAddReceiptItemCompatible: false },
  { id: 2020, value: 'Credit Card Payable', slug: 'creditCardPayable', description: 'Holds the value we owe to the card issuer for charges made on our credit cards (not a vendor payable).', isAddReceiptItemCompatible: false },
  { id: 2100, value: 'Accrued payroll', slug: 'accruedPayroll', description: 'Holds wages employees have earned but that we have not yet paid.', isAddReceiptItemCompatible: false },
  { id: 2110, value: 'Federal payroll taxes payable', slug: 'federalPayrollTaxesPayable', description: 'Holds federal payroll taxes (941/940 portion) withheld or owed but not yet remitted to the IRS.', isAddReceiptItemCompatible: false },
  { id: 2120, value: 'CA payroll taxes payable (EDD)', slug: 'caPayrollTaxesPayableEdd', description: 'Holds California payroll taxes (DE 9 portion) owed but not yet remitted to the EDD.', isAddReceiptItemCompatible: false },
  { id: 2200, value: 'Refundable advances / deferred revenue', slug: 'refundableAdvancesDeferredRevenue', description: 'Holds grant money we may have to return because the conditions for earning it have not yet been met.', isAddReceiptItemCompatible: false },
  { id: 2300, value: 'Sales tax payable', slug: 'salesTaxPayable', description: 'Holds sales tax we have collected or owe but not yet remitted to the CDTFA (only if CDTFA applies).', isAddReceiptItemCompatible: false },
  { id: 2700, value: 'Mortgage Payable', slug: 'mortgagePayable', description: 'Holds the long-term debt we owe on the mortgage secured by our land and building.', isAddReceiptItemCompatible: false },

  // Net Assets (3xxx)
  { id: 3010, value: 'General Operating', slug: 'generalOperating', description: 'Holds unrestricted money the board can spend on the mission at its discretion.', isAddReceiptItemCompatible: false },
  { id: 3020, value: 'Operating Reserve', slug: 'operatingReserve', description: 'Holds board-designated cash equal to 3 months of operating expenses so a lost grant or slow quarter never forces layoffs.', isAddReceiptItemCompatible: false },
  { id: 3030, value: 'Capital & Equipment', slug: 'capitalAndEquipment', description: 'Holds board-designated cash to buy or replace long-lived assets (e.g., trucks, tools, computers).', isAddReceiptItemCompatible: false },
  { id: 3110, value: 'Workforce Development', slug: 'workforceDevelopment', description: 'Holds donor-restricted money to recruit, train, and pay skilled tradespeople.', isAddReceiptItemCompatible: false },
  { id: 3120, value: 'Opportunity Youth', slug: 'opportunityYouth', description: 'Holds donor-restricted money for young adults (age 16–24) who are not in school and not working.', isAddReceiptItemCompatible: false },
  { id: 3130, value: 'Apprenticeship Training', slug: 'apprenticeshipTraining', description: 'Holds donor-restricted money for structured training costs like study guides, safety certifications, and exam prep.', isAddReceiptItemCompatible: false },
  { id: 3140, value: 'Mentor Development', slug: 'mentorDevelopment', description: 'Holds donor-restricted money to recruit, train, and compensate the experienced tradespeople who mentor apprentices.', isAddReceiptItemCompatible: false },
  { id: 3150, value: 'Low & Moderate Income', slug: 'lowAndModerateIncome', description: 'Holds donor-restricted money to subsidize repairs for households that cannot afford market rates.', isAddReceiptItemCompatible: false },
  { id: 3160, value: 'Elderly Assistance', slug: 'elderlyAssistance', description: 'Holds donor-restricted money to serve seniors on fixed incomes before their home repairs become hazards.', isAddReceiptItemCompatible: false },
  { id: 3170, value: 'Community Repair', slug: 'communityRepair', description: 'Holds donor-restricted money to deliver affordable trade services across Siskiyou County.', isAddReceiptItemCompatible: false },
  { id: 3180, value: 'Wildfire Repair', slug: 'wildfireRepair', description: 'Holds donor-restricted money to harden homes against wildfire (e.g., dry wood roofs, bad siding, defensible space).', isAddReceiptItemCompatible: false },

  // Revenue (4xxx)
  { id: 4010, value: 'Individual Donations', slug: 'individualDonations', description: "Holds gifts of cash from individual people, with the donor's chosen fund following the money.", isAddReceiptItemCompatible: false },
  { id: 4020, value: 'Corporate donations', slug: 'corporateDonations', description: 'Holds gifts of cash from businesses and corporations.', isAddReceiptItemCompatible: false },
  { id: 4030, value: 'Foundation grants', slug: 'foundationGrants', description: 'Holds cash received from charitable foundations for a specified or general purpose.', isAddReceiptItemCompatible: false },
  { id: 4040, value: 'Government grants', slug: 'governmentGrants', description: 'Holds cash received from government agencies such as COYA, state, and federal programs.', isAddReceiptItemCompatible: false },
  { id: 4050, value: 'In-kind Donations, Goods', slug: 'inKindDonationsGoods', description: 'Holds the fair market value of donated physical goods, always paired with an asset or expense line.', isAddReceiptItemCompatible: false },
  { id: 4060, value: 'In-kind Donations, Services', slug: 'inKindDonationsServices', description: 'Holds the fair market value of donated specialized services, always paired with an expense line.', isAddReceiptItemCompatible: false },
  { id: 4070, value: 'In-kind Donations — facilities use', slug: 'inKindDonationsFacilitiesUse', description: 'Holds the fair market value of donated space we occupy but do not own, always paired with rent expense.', isAddReceiptItemCompatible: false },
  { id: 4100, value: 'Service fee revenue — full rate', slug: 'serviceFeeRevenueFullRate', description: "Holds fees charged at our standard discounted rate for jobs like Betty, Sarah, and Jake's.", isAddReceiptItemCompatible: false },
  { id: 4110, value: 'Program service revenue — subsidized', slug: 'programServiceRevenueSubsidized', description: 'Holds fees charged below our standard rate, where a restricted fund covers the gap.', isAddReceiptItemCompatible: false },
  { id: 4200, value: 'Investment income', slug: 'investmentIncome', description: 'Holds interest and dividends earned on cash and securities we hold.', isAddReceiptItemCompatible: false },
  { id: 4300, value: 'Gain on sale of donated assets', slug: 'gainOnSaleOfDonatedAssets', description: 'Holds the excess of sale proceeds over book value when we sell a donated asset for more than it is carried on our books.', isAddReceiptItemCompatible: false },

  // Expenses (5xxx)
  { id: 5010, value: 'Apprentice wages', slug: 'apprenticeWages', description: 'Holds the wages we pay to apprentices for their work and training hours.', isAddReceiptItemCompatible: false },
  { id: 5020, value: 'Mentor wages', slug: 'mentorWages', description: 'Holds the wages we pay to experienced tradespeople who mentor apprentices.', isAddReceiptItemCompatible: false },
  { id: 5030, value: 'Administrative Salaries', slug: 'administrativeSalaries', description: 'Holds the salaries we pay to administrative staff like the ED, CTO, and bookkeeper.', isAddReceiptItemCompatible: false },
  { id: 5100, value: 'Payroll taxes & benefits', slug: 'payrollTaxesAndBenefits', description: 'Holds the employer-side payroll taxes and benefits costs for our employees.', isAddReceiptItemCompatible: false },
  { id: 5200, value: 'Program Materials & Supplies', slug: 'programMaterialsAndSupplies', description: "Holds the cost of materials that go into the client's home and become part of the finished job (e.g., lumber, shingles, siding, paint, caulk, fasteners, pipe, wire, flooring, drywall, insulation).", isAddReceiptItemCompatible: true },
  { id: 5210, value: 'Tools & Consumables', slug: 'toolsAndConsumables', description: 'Holds the cost of supplies our crew uses to do the work but that do not become part of the finished job (e.g., hand tools, power tools under threshold, drill bits, saw blades, gloves, safety glasses, hard hats, harnesses, tape measures, brooms).', isAddReceiptItemCompatible: true },
  { id: 5300, value: 'Rent', slug: 'rent', description: 'Holds the cost of renting space for our office and training bay, including in-kind donated space.', isAddReceiptItemCompatible: true },
  { id: 5310, value: 'Utilities', slug: 'utilities', description: 'Holds the cost of electricity, water, gas, and internet for our facilities.', isAddReceiptItemCompatible: true },
  { id: 5320, value: 'Insurance', slug: 'insurance', description: 'Holds the cost of insurance premiums covering our operations, vehicles, and liability.', isAddReceiptItemCompatible: true },
  { id: 5400, value: 'Professional Fees', slug: 'professionalFees', description: 'Holds the cost of services purchased from outside professionals who are not our employees (e.g., legal, accounting, consulting).', isAddReceiptItemCompatible: true },
  { id: 5500, value: 'Software & subscriptions', slug: 'softwareAndSubscriptions', description: 'Holds the cost of software licenses and subscription services we use to operate.', isAddReceiptItemCompatible: true },
  { id: 5600, value: 'Vehicle operating', slug: 'vehicleOperating', description: 'Holds the cost of fuel, maintenance, and repairs for our vehicles.', isAddReceiptItemCompatible: true },
  { id: 5700, value: 'Depreciation Expense', slug: 'depreciationExpense', description: "Holds the monthly portion of an asset's cost allocated as expense over its useful life (noncash).", isAddReceiptItemCompatible: false },
  { id: 5800, value: 'Event & fundraising costs', slug: 'eventAndFundraisingCosts', description: 'Holds the cost of hosting events and running fundraising campaigns.', isAddReceiptItemCompatible: true },
  { id: 5810, value: 'Donor communications', slug: 'donorCommunications', description: 'Holds the cost of communicating with donors through emails, thank-you cards, and mailings.', isAddReceiptItemCompatible: true },
  { id: 5900, value: 'Bank & processing fees', slug: 'bankAndProcessingFees', description: 'Holds the fees charged by banks and payment processors for handling our transactions.', isAddReceiptItemCompatible: false },
  { id: 5950, value: 'Loss on disposal of donated assets', slug: 'lossOnDisposalOfDonatedAssets', description: 'Holds the loss when we dispose of a donated asset for less than its book value, triggering a Form 8282 check when applicable.', isAddReceiptItemCompatible: false },
  { id: 5990, value: 'Miscellaneous', slug: 'miscellaneous', description: 'Holds small, infrequent expenses that do not fit any other expense account.', isAddReceiptItemCompatible: true },
], 'slug')


export const addReceiptAccountOptions = enumLedgerAccounts.array
  .filter(v => v.isAddReceiptItemCompatible)
  .sort((a, b) => {
    // Expenses (5xxx) first, assets (1xxx) second
    const groupA = Math.floor(a.id / 1000) === 5 ? 0 : 1
    const groupB = Math.floor(b.id / 1000) === 5 ? 0 : 1
    if (groupA !== groupB) return groupA - groupB

    // Within each group, ascending by id
    return a.id - b.id
  })
