export const cpatPhases = [
  {
    id: 'phase-1',
    phaseNumber: '01',
    title: 'Core Foundations',
    modulesRange: 'Modules 1–4',
    summary: 'Accounting, GST, Income Tax and TDS fundamentals — the bedrock every accountant needs.',
    checkpoint: {
      title: 'Phase 1 Checkpoint (After Module 4)',
      desc: 'Consolidated revision & assessment across accounting, GST, income tax and TDS fundamentals.'
    },
    modules: [
      {
        number: '01',
        title: 'Fundamentals of Accounting',
        hours: '30 hrs',
        prerequisite: 'None — open to all B.Com / M.Com enrollees',
        skills: ['Tally Prime', 'Ledgers', 'Journal', 'Trial Balance'],
        objectives: [
          'Understand core accounting principles and the accounting equation',
          'Build accuracy in recording day-to-day business transactions',
          'Gain hands-on command of Tally Prime as an accounting tool'
        ],
        topics: [
          'Accounting concepts, conventions & the accounting equation',
          'Double-entry bookkeeping — debit / credit rules',
          'Journal entries, ledger posting & balancing',
          'Subsidiary books — cash book, purchase & sales books',
          'Trial balance preparation & error identification',
          'Tally Prime: company creation, ledger groups, vouchers'
        ],
        exercises: [
          'Create a company in Tally Prime and configure a chart of accounts',
          'Record 30+ sample transactions across journal, cash & bank vouchers'
        ],
        assessment: 'Practical Tally data-entry test · Principles quiz · Trial balance accuracy exercise',
        outcome: 'Learners can independently record transactions, maintain ledgers, and produce an accurate trial balance using Tally Prime.'
      },
      {
        number: '02',
        title: 'GST Fundamentals',
        hours: '30 hrs',
        prerequisite: 'Module 1 — Fundamentals of Accounting',
        skills: ['GST Portal', 'Returns', 'E-Way Bill', 'E-Invoice'],
        objectives: [
          "Understand the structure and mechanics of India's GST regime",
          'Navigate the GST portal for registration, filing & compliance',
          'Generate e-way bills and e-invoices correctly'
        ],
        topics: [
          'GST structure: CGST, SGST, IGST & input tax credit',
          'GST registration process & documentation',
          'Return types: GSTR-1, GSTR-3B overview',
          'GST portal navigation: dashboard & ledgers',
          'E-Way Bill generation, validity & exceptions',
          'E-Invoicing: IRN generation & QR code rules'
        ],
        exercises: [
          'Simulate GST registration documentation for a sample business',
          'Generate sample e-way bills for interstate & intrastate movement'
        ],
        assessment: 'GST portal navigation test · E-way bill / e-invoice exercise · Case-study return filing',
        outcome: 'Learners can handle GST registration support, generate e-way bills / e-invoices, and prepare basic returns.'
      },
      {
        number: '03',
        title: 'Income Tax Fundamentals',
        hours: '30 hrs',
        prerequisite: 'Module 1 — Fundamentals of Accounting',
        skills: ['IT Portal', 'PAN', 'AIS', 'Form 26AS', 'Tax Computation'],
        objectives: [
          'Understand the structure of Indian income tax law',
          'Navigate the Income Tax e-filing portal confidently',
          'Compute taxable income and tax liability under each head'
        ],
        topics: [
          'Heads of income: salary, house property, business, capital gains',
          'PAN structure, application & linkage requirements',
          'Annual Information Statement (AIS) & TIS',
          'Form 26AS structure & TDS reconciliation',
          'Old vs. new tax regime comparison',
          'Income Tax e-filing portal walkthrough'
        ],
        exercises: [
          'Reconcile a sample Form 26AS against AIS data',
          'Compute tax liability for sample profiles under both regimes'
        ],
        assessment: 'Tax computation worksheet · 26AS / AIS reconciliation test · Portal navigation demo',
        outcome: 'Learners can compute basic tax liability, reconcile TDS credit statements, and assist with e-filing.'
      },
      {
        number: '04',
        title: 'TDS Fundamentals',
        hours: '30 hrs',
        prerequisite: 'Module 3 — Income Tax Fundamentals',
        skills: ['TDS Calculation', 'Tally', 'Challan', 'Returns'],
        objectives: [
          'Understand TDS applicability, rates & deduction mechanics',
          'Process TDS entries in Tally and generate challans',
          'Prepare and understand TDS return formats'
        ],
        topics: [
          'TDS sections & applicable rates',
          'Deduction & deposit timelines; interest / penalty',
          'Recording TDS entries in Tally Prime',
          'Challan generation (Form 281) & payment',
          'TDS return forms: 24Q, 26Q overview',
          'TDS certificates: Form 16 & Form 16A basics'
        ],
        exercises: [
          'Record TDS-applicable transactions in Tally and generate ledgers',
          'Prepare a sample TDS challan for deposit'
        ],
        assessment: 'TDS calculation test · Tally TDS entry exercise · Challan / return quiz',
        outcome: 'Learners can calculate, record and report TDS transactions, and generate related challans / certificates.'
      }
    ]
  },
  {
    id: 'phase-2',
    phaseNumber: '02',
    title: 'Specialised Practice',
    modulesRange: 'Modules 5–8',
    summary: 'Auditing, corporate law, business registration, and Gulf / foreign accounting exposure.',
    checkpoint: {
      title: 'Phase 2 Checkpoint (After Module 8)',
      desc: 'Consolidated revision covering auditing, corporate law, registration and Gulf accounting.'
    },
    modules: [
      {
        number: '05',
        title: 'Auditing Procedures',
        hours: '60 hrs',
        prerequisite: 'Modules 1–4',
        skills: ['Audit Working Papers', 'Vouching', 'Internal Audit'],
        objectives: [
          'Understand the principles and stages of a financial audit',
          'Prepare audit working papers to professional standards',
          'Conduct vouching and basic internal audit procedures'
        ],
        topics: [
          'Types of audits: statutory, internal, tax, management',
          'Audit planning, materiality & risk assessment',
          'Working papers: structure, indexing & documentation',
          'Vouching of purchases, sales & expenses',
          'Verification of assets & liabilities',
          'Internal audit checklists & control testing'
        ],
        exercises: [
          'Prepare a full set of working papers for a sample engagement',
          'Conduct vouching on a sample ledger and flag discrepancies'
        ],
        assessment: 'Working-paper assignment · Vouching accuracy exercise · Internal audit checklist review',
        outcome: 'Learners can assist in planning and executing an audit, preparing compliant papers and performing control checks.'
      },
      {
        number: '06',
        title: 'Accounting Law & Corporate Compliance',
        hours: '30 hrs',
        prerequisite: 'Module 5 — Auditing Procedures',
        skills: ['Companies Act', 'Contract Law', 'Compliance Docs'],
        objectives: [
          'Understand Companies Act provisions relevant to accountants',
          'Grasp foundational contract law in business transactions',
          'Prepare standard compliance documentation'
        ],
        topics: [
          'Companies Act: types of companies & statutory registers',
          'Director & shareholder compliance basics',
          'Contract law fundamentals: offer, acceptance, consideration',
          'Drafting & reviewing basic business agreements',
          'Board resolutions, minutes & statutory registers'
        ],
        exercises: [
          'Draft a sample board resolution and minutes extract',
          'Review a sample business contract for key clauses'
        ],
        assessment: 'Compliance drafting exercise · Contract review quiz · Companies Act test',
        outcome: 'Learners can prepare standard corporate compliance documents and spot key legal considerations in contracts.'
      },
      {
        number: '07',
        title: 'Business Registration & Startup Compliance',
        hours: '30 hrs',
        prerequisite: 'Module 6 — Accounting Law & Corporate Compliance',
        skills: ['MCA Portal', 'Udyam', 'MSME', 'Startup India'],
        objectives: [
          'Navigate the MCA portal for incorporation tasks',
          'Understand Udyam / MSME registration processes',
          'Understand Startup India recognition and benefits'
        ],
        topics: [
          'Business structures: proprietorship, partnership, LLP, Pvt Ltd',
          'MCA portal — SPICe+ incorporation overview',
          'Udyam registration eligibility & process',
          'MSME classification criteria',
          'Startup India recognition & tax benefits'
        ],
        exercises: [
          'Walk through a mock SPICe+ incorporation filing',
          'Complete a sample Udyam registration form'
        ],
        assessment: 'MCA portal practical test · Udyam / MSME exercise · Startup India case study',
        outcome: 'Learners can guide clients through registration, MSME classification, and Startup India recognition.'
      },
      {
        number: '08',
        title: 'Gulf VAT & Foreign Accounting',
        hours: '30 hrs',
        prerequisite: 'Module 2 — GST Fundamentals',
        skills: ['UAE / KSA VAT', 'GCC Returns', 'Gulf Entries'],
        objectives: [
          'Understand VAT frameworks in UAE and Saudi Arabia',
          'Prepare GCC VAT returns',
          'Record foreign / Gulf-based accounting entries correctly'
        ],
        topics: [
          'UAE VAT: registration thresholds, rates & return cycles',
          'KSA VAT: registration thresholds, rates & return cycles',
          'GCC VAT return preparation overview',
          'Recording Gulf-based transactions — currency & invoicing',
          'Common errors in cross-border accounting entries'
        ],
        exercises: [
          'Prepare a mock UAE VAT return from sample transaction data',
          'Record a set of Gulf-based transactions in accounting software'
        ],
        assessment: 'GCC VAT return exercise · Gulf entries accuracy test · Comparative compliance case study',
        outcome: 'Learners can prepare basic GCC VAT returns and accurately record Gulf-based transactions for NRI / Gulf clients.'
      }
    ]
  },
  {
    id: 'phase-3',
    phaseNumber: '03',
    title: 'Advanced Compliance',
    modulesRange: 'Modules 9–11',
    summary: 'Advanced taxation, GST annual returns, and ROC / MCA filing mastery.',
    checkpoint: {
      title: 'Phase 3 Checkpoint (After Module 11)',
      desc: 'Consolidated revision covering advanced tax, annual returns and ROC compliance.'
    },
    modules: [
      {
        number: '09',
        title: 'Advanced GST, Income Tax & TDS',
        hours: '90 hrs',
        prerequisite: 'Modules 2, 3 & 4',
        skills: ['GST Audit', 'Capital Gains', 'TRACES', 'Scrutiny'],
        objectives: [
          'Handle advanced GST audit and scrutiny scenarios',
          'Compute capital gains tax across asset classes',
          'Manage TDS reconciliation through the TRACES portal'
        ],
        topics: [
          'GST audit applicability, documentation & audit trail',
          'Responding to GST scrutiny notices',
          'Capital gains: short / long-term, indexation, exemptions',
          'TRACES: reconciliation, correction statements, defaults',
          'Income tax scrutiny: notices & assessment procedures',
          'Advanced TDS: lower deduction certificates, NR basics'
        ],
        exercises: [
          'Prepare a GST audit documentation file for a sample business',
          'Compute capital gains tax for property & securities scenarios'
        ],
        assessment: 'GST audit case study · Capital gains computation test · TRACES reconciliation exercise',
        outcome: 'Learners can independently manage GST audits, complex capital gains scenarios, and TDS discrepancies via TRACES.'
      },
      {
        number: '10',
        title: 'GST Annual Return & Reconciliation',
        hours: '30 hrs',
        prerequisite: 'Module 9 — Advanced GST, Income Tax & TDS',
        skills: ['GSTR-9', 'GSTR-9C', 'Reconciliation'],
        objectives: [
          'Prepare and file GSTR-9 annual returns',
          'Prepare GSTR-9C reconciliation statements',
          'Reconcile books of account with returns filed in the year'
        ],
        topics: [
          'GSTR-9: structure, applicability & filing process',
          'GSTR-9C: reconciliation & certification requirements',
          'Reconciling outward supplies, ITC & tax paid across the year',
          'Common mismatches between GSTR-1, 3B & books',
          'Year-end GST adjustments & rectifications'
        ],
        exercises: [
          'Prepare a complete GSTR-9 from a year of sample monthly returns',
          'Draft a GSTR-9C statement identifying mismatches'
        ],
        assessment: 'GSTR-9 / 9C preparation assignment · Reconciliation accuracy test',
        outcome: 'Learners can independently prepare annual GST returns and reconciliation statements for client businesses.'
      },
      {
        number: '11',
        title: 'MCA Filing & ROC Compliance',
        hours: '30 hrs',
        prerequisite: 'Modules 6 & 7',
        skills: ['AOC-4', 'MGT-7', 'DIR Filings', 'DSC'],
        objectives: [
          'Prepare and file key annual ROC forms',
          'Understand director-related compliance filings',
          'Manage Digital Signature Certificate use in filings'
        ],
        topics: [
          'AOC-4: financial statement filing requirements',
          'MGT-7 / MGT-7A: annual return filing requirements',
          'DIR-3 / DIR-3 KYC and director-related filings',
          'DSC application, registration & usage',
          'Annual compliance calendar for Pvt Ltd companies'
        ],
        exercises: [
          'Prepare a mock AOC-4 filing using sample financial statements',
          'Complete a sample MGT-7A annual return'
        ],
        assessment: 'ROC form accuracy test · Compliance calendar exercise · DSC usage demonstration',
        outcome: 'Learners can independently manage annual ROC compliance filings, including DSC-based submissions.'
      }
    ]
  },
  {
    id: 'phase-4',
    phaseNumber: '04',
    title: 'Analysis & Career Readiness',
    modulesRange: 'Modules 12–15',
    summary: 'Financial analysis, advanced Excel, AI tools, and placement preparation.',
    checkpoint: {
      title: 'Final Checkpoint (After Module 15)',
      desc: 'Final consolidated revision, comprehensive mock assessment and placement readiness review.'
    },
    modules: [
      {
        number: '12',
        title: 'Financial Reporting & Business Analysis',
        hours: '60 hrs',
        prerequisite: 'Module 1 — Fundamentals of Accounting',
        skills: ['Ratio Analysis', 'Cash Flow', 'MIS', 'Budgeting'],
        objectives: [
          'Prepare and interpret core financial statements',
          'Conduct ratio analysis and cash flow analysis',
          'Build MIS reports and budgets for decision-making'
        ],
        topics: [
          'Financial statements: P&L, balance sheet, cash flow',
          'Ratio analysis: liquidity, profitability, solvency, efficiency',
          'Cash flow analysis: operating, investing, financing',
          'Management Information System (MIS) reporting formats',
          'Budgeting, variance analysis & forecasting basics'
        ],
        exercises: [
          'Prepare a full set of financial statements from a trial balance',
          'Conduct ratio analysis on a sample company and interpret results'
        ],
        assessment: 'Financial statement test · Ratio / cash flow assignment · MIS / budget evaluation',
        outcome: 'Learners can prepare statements, perform analytical reviews, and produce reports that support decisions.'
      },
      {
        number: '13',
        title: 'Advanced Excel for Accountants',
        hours: '60 hrs',
        prerequisite: 'Basic Excel familiarity',
        skills: ['VLOOKUP', 'Pivot', 'Power Query', 'Dashboards'],
        objectives: [
          'Master lookup and data-management functions',
          'Build dynamic pivot tables for financial summaries',
          'Use Power Query for data cleaning and automation'
        ],
        topics: [
          'VLOOKUP, INDEX-MATCH & XLOOKUP functions',
          'Data validation, conditional formatting & named ranges',
          'Pivot tables & pivot charts for financial summaries',
          'Power Query: import, clean & transform accounting data',
          'Dashboard design: charts, slicers & KPI visualisation'
        ],
        exercises: [
          'Build a VLOOKUP / XLOOKUP-based reconciliation sheet',
          'Use Power Query to clean a messy transaction export'
        ],
        assessment: 'Function-based practical test · Pivot / dashboard build · Power Query exercise',
        outcome: 'Learners can build efficient, automated Excel workflows and dashboards for accounting and reporting.'
      },
      {
        number: '14',
        title: 'AI for Accountants',
        hours: '30 hrs',
        prerequisite: 'Modules 2, 4 & 13',
        skills: ['ChatGPT', 'AI Prompts', 'GST & Audit Automation'],
        objectives: [
          'Understand practical AI use cases in accounting workflows',
          'Write effective prompts for accounting-related tasks',
          'Apply AI tools to GST and audit automation scenarios'
        ],
        topics: [
          'Overview of AI tools relevant to accounting',
          'Prompt-writing for accounting, tax & compliance tasks',
          'AI-assisted client communication & compliance summaries',
          'AI-assisted GST data review and anomaly spotting',
          'Ethics & limitations of AI use in professional accounting'
        ],
        exercises: [
          'Draft and refine prompts for a client compliance summary',
          'Use AI assistance to review a sample GST dataset for anomalies'
        ],
        assessment: 'Prompt-writing exercise · AI-assisted task review · Reflective assessment on AI limitations',
        outcome: 'Learners can responsibly use AI tools to speed up routine accounting and audit-support tasks, verifying accuracy manually.'
      },
      {
        number: '15',
        title: 'Placement Training & Interview Preparation',
        hours: '30 hrs',
        prerequisite: 'All preceding modules',
        skills: ['Resume', 'Mock Interviews', 'GD', 'Salary Negotiation'],
        objectives: [
          'Build a strong, accounting-focused professional resume',
          'Develop interview and group discussion skills',
          'Prepare for salary negotiation conversations'
        ],
        topics: [
          'Resume building for accounting / finance roles',
          'Cover letter & LinkedIn profile basics',
          'Mock interview practice: technical & HR rounds',
          'Group discussion (GD) techniques',
          'Salary negotiation strategies & common pitfalls'
        ],
        exercises: [
          'Build a complete resume tailored to an accounting role',
          'Participate in mock interview sessions (technical + HR)'
        ],
        assessment: 'Resume review · Mock interview evaluation · GD participation · Negotiation role-play',
        outcome: 'Learners complete the programme placement-ready, with a polished resume, interview confidence and negotiation skills.'
      }
    ]
  }
];
