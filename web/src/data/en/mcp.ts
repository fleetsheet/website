import type { McpContent } from '@/data/mcp-types'

export const mcp: McpContent = {
  labels: {
    eyebrow: 'Fleet MCP',
    description:
      'Fleet MCP connects your sites to the AI assistant your team already uses. Ask a question in plain language, and Fleet answers with live data.',
    connected: 'Connected to Fleet',
    repair: {
      nav: ['Asset costs', 'Site performance', 'PPM this month'],
      columns: ['Asset', 'Site', 'Repairs', 'Spend', 'Verdict'],
      replace: 'Replace',
      repair: 'Repair',
      phoneRepairs: 'Repairs, last 12 months',
      phoneQuote: 'Replacement quote',
      progressNote: 'Repairs have reached {percent}% of the replacement cost',
      recommendation: 'Recommend: replace',
    },
    due: {
      columns: ['Site', 'What’s due', 'Deadline', 'If it slips'],
      days: {
        thu: 'Due Thu',
        fri: 'Due Fri',
        sat: 'Due Sat',
      },
    },
  },
  pages: {
    overview: [
      {
        kind: 'kpi',
        title: 'See what maintenance really costs each site',
        question:
          'Based on current occupancy, what share of revenue does scheduled maintenance take across the portfolio?',
        source: 'Fleet · Leasing, revenue and planned maintenance · 14 sites',
        answer:
          'Across 14 sites at 89% occupancy, scheduled maintenance takes 6.1% of monthly revenue.',
        stats: [
          {
            label: 'Occupancy',
            value: '89%',
            note: '612 of 688 units leased',
          },
          {
            label: 'Monthly revenue',
            value: '$3.9M',
            note: 'Rent and service charges',
          },
          {
            label: 'Scheduled maintenance',
            value: '$238,000',
            note: 'Planned work, this month',
          },
          {
            label: 'Share of revenue',
            value: '6.1%',
            note: 'Maintenance ÷ revenue',
          },
        ],
      },
    ],
    webAndMobile: [
      {
        kind: 'repair',
        title: 'Answers on site, not just at the desk',
        question: 'Which assets have my technicians been called out to most this quarter?',
        source: 'Fleet · Mobile work orders, last 90 days',
        answer:
          'Three assets account for 58% of call-outs this quarter. The Riverside pump set is the one to replace:',
        rows: [
          {
            name: 'Booster pump set P-1',
            site: 'Riverside Residences',
            count: 7,
            cost: '$12,900',
            replace: true,
          },
          {
            name: 'Car park barrier B-2',
            site: 'Northgate Mall',
            count: 5,
            cost: '$4,300',
            replace: false,
          },
          {
            name: 'Lobby door operator D-4',
            site: 'Tower B',
            count: 4,
            cost: '$3,100',
            replace: false,
          },
        ],
        phone: {
          question: 'Should we repair or replace the booster pump at Riverside?',
          source: 'Fleet · Asset history P-1',
          repairs: '$21,700',
          quote: '$34,000',
          progress: 64,
          reason:
            'Technicians logged 7 call-outs in 90 days for the same seal failure. Replacing it costs less than another year of repairs.',
        },
      },
    ],
    integrations: [
      {
        kind: 'kpi',
        title: 'One question across every system you connect',
        question:
          'What share of revenue did maintenance take at Harbour Point last month, using our ERP and leasing data?',
        source: 'Fleet · ERP invoices, leasing system and work orders · Harbour Point',
        answer:
          'Combining your ERP invoices with leasing data, maintenance took 7.0% of Harbour Point revenue last month.',
        stats: [
          {
            label: 'Occupancy',
            value: '92%',
            note: 'From your leasing system',
          },
          {
            label: 'Monthly revenue',
            value: '$412,000',
            note: 'From your ERP',
          },
          {
            label: 'Maintenance spend',
            value: '$28,800',
            note: 'Invoices matched to work orders',
          },
          {
            label: 'Share of revenue',
            value: '7.0%',
            note: 'Maintenance ÷ revenue',
          },
        ],
      },
    ],
    runnerAi: [
      {
        kind: 'repair',
        title: 'Stop paying to fix what you should replace',
        question: 'Which assets cost us the most to keep fixing?',
        source: 'Fleet · Work orders + asset costs, last 90 days',
        answer:
          'Three assets account for 61% of repair spend this quarter. The Harbour Point chiller is the one to replace:',
        rows: [
          {
            name: 'Chiller CH-2',
            site: 'Harbour Point',
            count: 6,
            cost: '$18,400',
            replace: true,
          },
          {
            name: 'Escalator E-1',
            site: 'Northgate Mall',
            count: 4,
            cost: '$9,750',
            replace: false,
          },
          {
            name: 'Air handler AHU-3',
            site: 'Tower B',
            count: 3,
            cost: '$6,200',
            replace: false,
          },
        ],
        phone: {
          question: 'Should we repair or replace the chiller at Harbour Point?',
          source: 'Fleet · Asset history CH-2',
          repairs: '$36,800',
          quote: '$62,000',
          progress: 59,
          reason:
            'At the current rate, repairs pass the replacement cost in about 4 months. 6 call-outs in 90 days, same compressor fault.',
        },
      },
    ],
    fleetMail: [
      {
        kind: 'due',
        title: 'Know which vendor replies are holding up work',
        question:
          'Which vendor quotes are still waiting on a reply, and which jobs slip if they don’t answer by the weekend?',
        source: 'Fleet · Fleet Mail threads and open work orders',
        answer: '3 vendor quotes are unanswered. If they don’t reply before Saturday, 3 jobs slip:',
        rows: [
          {
            site: 'Tower B',
            item: 'Roof membrane repair quote',
            due: 'thu',
            impact: 'Repair misses the dry-weather window',
          },
          {
            site: 'Northgate Mall',
            item: 'Escalator handrail quote',
            due: 'fri',
            impact: 'Escalator stays closed over the weekend',
          },
          {
            site: 'Harbour Point',
            item: 'Cooling tower cleaning quote',
            due: 'fri',
            impact: 'Legionella clean misses its due date',
          },
        ],
      },
    ],
    workflowBuilder: [
      {
        kind: 'due',
        title: 'Catch approvals before they stall a workflow',
        question:
          'Which approvals are waiting in our workflows, and what stops if nobody signs off before the weekend?',
        source: 'Fleet · Workflow runs awaiting approval',
        answer:
          '4 approvals are waiting. If they aren’t signed off before Saturday, 3 sites are affected:',
        rows: [
          {
            site: 'Harbour Point',
            item: 'Hot-work permit for plant room',
            due: 'thu',
            impact: 'Chiller pipework repair can’t start',
          },
          {
            site: 'Northgate Mall',
            item: 'Contractor induction for 2 cleaners',
            due: 'fri',
            impact: 'Weekend deep clean runs short-staffed',
          },
          {
            site: 'Tower B',
            item: 'Purchase order for lift parts',
            due: 'fri',
            impact: 'Lift L2 stays out of service',
          },
        ],
      },
    ],
    preventiveMaintenance: [
      {
        kind: 'due',
        title: 'Keep planned maintenance from slipping into the weekend',
        question:
          'Which planned maintenance tasks are still open before the weekend, and what happens if they slip?',
        source: 'Fleet · PPM schedule, this week',
        answer: '5 PPM tasks are still open before Saturday. If they slip, 3 sites are affected:',
        rows: [
          {
            site: 'Harbour Point',
            item: 'Chiller quarterly service',
            due: 'fri',
            impact: 'Warranty condition is breached',
          },
          {
            site: 'Tower B',
            item: 'Emergency lighting test',
            due: 'thu',
            impact: 'Fire safety log shows a gap',
          },
          {
            site: 'Northgate Mall',
            item: 'Sprinkler pump weekly run',
            due: 'fri',
            impact: 'Insurer’s test record is incomplete',
          },
        ],
      },
    ],
    reactiveMaintenance: [
      {
        kind: 'repair',
        title: 'Spot the repeat faults behind your reactive work',
        question: 'Which assets keep coming back as reactive jobs?',
        source: 'Fleet · Reactive work orders, last 90 days',
        answer:
          'Three assets raised 17 reactive jobs this quarter. The Tower B fan coil unit is the one to replace:',
        rows: [
          {
            name: 'Fan coil unit FCU-12',
            site: 'Tower B',
            count: 8,
            cost: '$7,900',
            replace: true,
          },
          {
            name: 'Roller shutter RS-3',
            site: 'Westport DC',
            count: 5,
            cost: '$4,600',
            replace: false,
          },
          {
            name: 'Toilet flush valves',
            site: 'Northgate Mall',
            count: 4,
            cost: '$1,800',
            replace: false,
          },
        ],
        phone: {
          question: 'Should we repair or replace FCU-12 at Tower B?',
          source: 'Fleet · Asset history FCU-12',
          repairs: '$11,400',
          quote: '$14,500',
          progress: 79,
          reason:
            '8 reactive jobs in 90 days for the same motor fault. Another two repairs would pass the cost of a new unit.',
        },
      },
    ],
    analyticsReporting: [
      {
        kind: 'kpi',
        title: 'Report on cost per site in one question',
        question: 'What did reactive maintenance cost per square metre at each site this quarter?',
        source: 'Fleet · Work orders, invoices and floor areas · 14 sites',
        answer:
          'Reactive maintenance averaged $4.20 per square metre this quarter, 12% lower than last quarter.',
        stats: [
          {
            label: 'Reactive jobs',
            value: '1,284',
            note: 'Across 14 sites',
          },
          {
            label: 'Reactive spend',
            value: '$486,000',
            note: 'Invoices matched to jobs',
          },
          {
            label: 'Floor area',
            value: '115,700 m²',
            note: 'Lettable area',
          },
          {
            label: 'Cost per m²',
            value: '$4.20',
            note: 'Down 12% on last quarter',
          },
        ],
      },
    ],
    assetManagement: [
      {
        kind: 'repair',
        title: 'Know when an asset costs more to keep than to replace',
        question: 'Which assets cost us the most to keep fixing?',
        source: 'Fleet · Asset register + repair costs, last 12 months',
        answer:
          'Three assets account for 54% of repair spend this year. The Tower B boiler is the one to replace:',
        rows: [
          {
            name: 'Boiler B-1',
            site: 'Tower B',
            count: 9,
            cost: '$22,600',
            replace: true,
          },
          {
            name: 'Lift L2',
            site: 'Harbour Point',
            count: 5,
            cost: '$11,300',
            replace: false,
          },
          {
            name: 'Generator G-1',
            site: 'Westport DC',
            count: 3,
            cost: '$5,400',
            replace: false,
          },
        ],
        phone: {
          question: 'Should we repair or replace the boiler at Tower B?',
          source: 'Fleet · Asset history B-1',
          repairs: '$22,600',
          quote: '$41,000',
          progress: 55,
          reason:
            'The boiler is 19 years old and has failed 9 times this year. Repairs pass the replacement cost within 8 months.',
        },
      },
    ],
    documentManagement: [
      {
        kind: 'due',
        title: 'Never miss a certificate renewal',
        question:
          'Which certificates and permits expire before the weekend, and what happens if they lapse?',
        source: 'Fleet · Document register and expiry dates',
        answer: '3 documents expire before Saturday. If they lapse, 3 sites are affected:',
        rows: [
          {
            site: 'Tower B',
            item: 'Lift inspection certificate',
            due: 'fri',
            impact: 'Lift L2 must be taken out of service',
          },
          {
            site: 'Northgate Mall',
            item: 'Fire alarm service certificate',
            due: 'thu',
            impact: 'Insurance cover is at risk',
          },
          {
            site: 'Harbour Point',
            item: 'Pressure vessel inspection',
            due: 'fri',
            impact: 'Boiler plant can’t legally run',
          },
        ],
      },
    ],
    auditTracking: [
      {
        kind: 'kpi',
        title: 'Answer an auditor in one question',
        question:
          'How many statutory inspections did we complete on time last quarter, and where are the gaps?',
        source: 'Fleet · Audit log, inspections and sign-offs · 14 sites',
        answer:
          '97.8% of statutory inspections were signed off on time last quarter. 9 were late, all at two sites.',
        stats: [
          {
            label: 'Inspections due',
            value: '412',
            note: 'Across 14 sites',
          },
          {
            label: 'Signed off on time',
            value: '403',
            note: 'With photos and sign-off',
          },
          {
            label: 'Late',
            value: '9',
            note: 'Tower B and Westport DC',
          },
          {
            label: 'On-time rate',
            value: '97.8%',
            note: 'Inspections signed off on time',
          },
        ],
      },
    ],
    cafm: [
      {
        kind: 'repair',
        title: 'Stop paying to fix what you should replace',
        question: 'Which building systems cost us the most to keep fixing?',
        source: 'Fleet · CAFM work orders + asset costs, last 90 days',
        answer:
          'Three assets account for 57% of repair spend this quarter. The Harbour Point chiller is the one to replace:',
        rows: [
          {
            name: 'Chiller CH-2',
            site: 'Harbour Point',
            count: 6,
            cost: '$18,400',
            replace: true,
          },
          {
            name: 'Lift L2',
            site: 'Tower B',
            count: 4,
            cost: '$8,900',
            replace: false,
          },
          {
            name: 'Air handler AHU-3',
            site: 'Tower B',
            count: 3,
            cost: '$6,200',
            replace: false,
          },
        ],
        phone: {
          question: 'Should we repair or replace the chiller at Harbour Point?',
          source: 'Fleet · Asset history CH-2',
          repairs: '$36,800',
          quote: '$62,000',
          progress: 59,
          reason:
            'At the current rate, repairs pass the replacement cost in about 4 months. 6 call-outs in 90 days, same compressor fault.',
        },
      },
      {
        kind: 'due',
        title: 'Keep every building compliant into the weekend',
        question:
          'Which statutory checks are due before the weekend, and what happens if they’re missed?',
        source: 'Fleet · Compliance schedule, this week',
        answer:
          '4 statutory checks are due before Saturday. If they’re missed, 3 sites are affected:',
        rows: [
          {
            site: 'Tower B',
            item: 'Fire door inspection, floors 4–8',
            due: 'fri',
            impact: 'Fire risk assessment flags non-compliance',
          },
          {
            site: 'Harbour Point',
            item: 'Legionella water temperature check',
            due: 'thu',
            impact: 'Water safety log shows a gap',
          },
          {
            site: 'Northgate Mall',
            item: 'Gas safety check, food court',
            due: 'fri',
            impact: 'Food court kitchens can’t open',
          },
        ],
      },
    ],
    pms: [
      {
        kind: 'kpi',
        title: 'Manage expenses as a share of rent',
        question:
          'Based on current occupancy, what share of rent does maintenance take across our residential blocks?',
        source: 'Fleet · Leases, rent roll and maintenance · 6 blocks',
        answer:
          'At 94% occupancy, maintenance takes 8.2% of rent across your 6 residential blocks this month.',
        stats: [
          {
            label: 'Occupancy',
            value: '94%',
            note: '451 of 480 units leased',
          },
          {
            label: 'Monthly rent',
            value: '$1.08M',
            note: 'Rent roll, this month',
          },
          {
            label: 'Maintenance',
            value: '$88,600',
            note: 'Planned and reactive',
          },
          {
            label: 'Share of rent',
            value: '8.2%',
            note: 'Maintenance ÷ rent',
          },
        ],
      },
    ],
    workOrders: [
      {
        kind: 'due',
        title: 'See which work orders will miss their SLA',
        question: 'Which open work orders will breach their SLA before the weekend?',
        source: 'Fleet · Open work orders and SLA timers',
        answer:
          '3 work orders will breach their SLA before Saturday unless someone picks them up today:',
        rows: [
          {
            site: 'Tower B',
            item: 'Fire door not closing, Level 6',
            due: 'thu',
            impact: 'Urgent SLA breached, fire risk stays open',
          },
          {
            site: 'Harbour Point',
            item: 'Chiller low pressure alarm',
            due: 'fri',
            impact: 'High-priority SLA breached',
          },
          {
            site: 'Northgate Mall',
            item: 'Low water pressure in restrooms',
            due: 'fri',
            impact: 'Tenant complaints keep rising',
          },
        ],
      },
    ],
    fieldService: [
      {
        kind: 'due',
        title: 'Plan the week’s field visits around what’s due',
        question:
          'Which field jobs are due before the weekend, and which sites are affected if technicians can’t get there?',
        source: 'Fleet · Technician schedules and open jobs',
        answer: '6 field jobs are due before Saturday. If they’re missed, 3 sites are affected:',
        rows: [
          {
            site: 'Westport DC',
            item: 'Dock leveller hydraulic service',
            due: 'thu',
            impact: 'Two loading bays close',
          },
          {
            site: 'Northgate Mall',
            item: 'Escalator safety inspection',
            due: 'fri',
            impact: 'Escalator E-1 must stop',
          },
          {
            site: 'Bayview Hotel',
            item: 'Kitchen extract clean',
            due: 'fri',
            impact: 'Kitchen fails its fire safety check',
          },
        ],
      },
    ],
    tenants: [
      {
        kind: 'kpi',
        title: 'See how tenant requests affect revenue',
        question:
          'How many tenant requests did we close within target last month, and what share of service charge did they cost?',
        source: 'Fleet · Tenant requests, service charges and work orders · 6 sites',
        answer:
          '92% of tenant requests were closed within target last month, costing 3.4% of service charge income.',
        stats: [
          {
            label: 'Tenant requests',
            value: '846',
            note: 'Across 6 sites',
          },
          {
            label: 'Closed within target',
            value: '778',
            note: 'Within agreed response times',
          },
          {
            label: 'Cost of requests',
            value: '$41,300',
            note: 'Labour and parts',
          },
          {
            label: 'Share of service charge',
            value: '3.4%',
            note: 'Cost ÷ service charge income',
          },
        ],
      },
    ],
    facilityManagement: [
      {
        kind: 'repair',
        title: 'Stop paying to fix what you should replace',
        question: 'Which assets across our client sites cost us the most to keep fixing?',
        source: 'Fleet · Work orders + asset costs, last 90 days',
        answer:
          'Three assets account for 60% of repair spend on your contracts this quarter. The Tower B chiller is the one to replace:',
        rows: [
          {
            name: 'Chiller CH-1',
            site: 'Tower B',
            count: 7,
            cost: '$19,800',
            replace: true,
          },
          {
            name: 'Lift L1',
            site: 'Harbour Point',
            count: 4,
            cost: '$8,400',
            replace: false,
          },
          {
            name: 'Fire pump FP-2',
            site: 'Westport DC',
            count: 3,
            cost: '$4,900',
            replace: false,
          },
        ],
        phone: {
          question: 'Should we recommend the client replaces the Tower B chiller?',
          source: 'Fleet · Asset history CH-1',
          repairs: '$38,200',
          quote: '$64,000',
          progress: 60,
          reason:
            'Repairs pass the replacement cost in about 5 months. A replacement recommendation protects your SLA on this contract.',
        },
      },
      {
        kind: 'due',
        title: 'Keep every contract on track into the weekend',
        question:
          'Which contract tasks are due before the weekend, and which clients are affected if they slip?',
        source: 'Fleet · Contract schedules and SLAs',
        answer: '5 contract tasks are due before Saturday. If they slip, 3 clients are affected:',
        rows: [
          {
            site: 'Tower B',
            item: 'Monthly generator load test',
            due: 'fri',
            impact: 'Contract KPI missed this month',
          },
          {
            site: 'Harbour Point',
            item: 'Lift quarterly service',
            due: 'thu',
            impact: 'Client report shows an overdue task',
          },
          {
            site: 'Westport DC',
            item: 'Fire alarm weekly test',
            due: 'fri',
            impact: 'Insurer’s test record is incomplete',
          },
        ],
      },
    ],
    retail: [
      {
        kind: 'due',
        title: 'Keep every mall ready for the weekend rush',
        question:
          'Which tasks need to be done before the weekend, and which malls are affected if they slip?',
        source: 'Fleet · Mall maintenance schedule and robot fleet',
        answer: '4 tasks are due before Saturday. If they slip, 3 malls are affected:',
        rows: [
          {
            site: 'Northgate Mall',
            item: 'Service 2 floor-scrubbing robots',
            due: 'fri',
            impact: 'Overnight floor cleaning stops',
          },
          {
            site: 'Eastfield Centre',
            item: 'Escalator E-3 safety check',
            due: 'thu',
            impact: 'Main escalator closes on Saturday',
          },
          {
            site: 'Harbour Walk',
            item: 'Food court grease trap clean',
            due: 'fri',
            impact: 'Food court kitchens can’t open',
          },
        ],
      },
      {
        kind: 'repair',
        title: 'Stop paying to fix what you should replace',
        question: 'Which assets across our malls cost us the most to keep fixing?',
        source: 'Fleet · Work orders + asset costs, last 90 days',
        answer:
          'Three assets account for 63% of repair spend this quarter. Escalator E-1 at Northgate is the one to replace:',
        rows: [
          {
            name: 'Escalator E-1',
            site: 'Northgate Mall',
            count: 7,
            cost: '$21,600',
            replace: true,
          },
          {
            name: 'Car park barrier B-2',
            site: 'Eastfield Centre',
            count: 5,
            cost: '$4,300',
            replace: false,
          },
          {
            name: 'Food court AHU-2',
            site: 'Harbour Walk',
            count: 3,
            cost: '$5,800',
            replace: false,
          },
        ],
        phone: {
          question: 'Should we repair or replace escalator E-1 at Northgate?',
          source: 'Fleet · Asset history E-1',
          repairs: '$41,500',
          quote: '$96,000',
          progress: 43,
          reason:
            'E-1 closed 7 times this quarter on weekends, your busiest days. Each closure moves shoppers away from the upper level.',
        },
      },
    ],
    hospitality: [
      {
        kind: 'kpi',
        title: 'See what maintenance costs per occupied room',
        question:
          'Based on this month’s occupancy, what does maintenance cost us per occupied room at Bayview Hotel?',
        source: 'Fleet · Occupancy, revenue and maintenance · Bayview Hotel',
        answer:
          'At 81% occupancy, maintenance costs $9.40 per occupied room night, 4.6% of room revenue.',
        stats: [
          {
            label: 'Occupancy',
            value: '81%',
            note: '7,290 room nights sold',
          },
          {
            label: 'Room revenue',
            value: '$1.49M',
            note: 'This month',
          },
          {
            label: 'Maintenance',
            value: '$68,500',
            note: 'Planned and reactive',
          },
          {
            label: 'Per occupied room',
            value: '$9.40',
            note: '4.6% of room revenue',
          },
        ],
      },
      {
        kind: 'due',
        title: 'Keep every room ready for weekend check-ins',
        question:
          'Which rooms and facilities need fixing before the weekend, and what happens if they aren’t ready?',
        source: 'Fleet · Room status, work orders and robot fleet',
        answer: '4 issues need fixing before Saturday. If they aren’t, 3 hotels are affected:',
        rows: [
          {
            site: 'Bayview Hotel',
            item: '12 rooms with AC faults',
            due: 'fri',
            impact: 'Rooms can’t be sold for the weekend',
          },
          {
            site: 'Harbour Point Suites',
            item: 'Delivery robot service',
            due: 'thu',
            impact: 'Room service runs fall back to staff',
          },
          {
            site: 'Marina Resort',
            item: 'Pool pump repair',
            due: 'fri',
            impact: 'Pool closes for the weekend',
          },
        ],
      },
    ],
    healthcareEducation: [
      {
        kind: 'due',
        title: 'Keep critical spaces compliant into the weekend',
        question:
          'Which critical checks are due before the weekend across our hospitals and campuses?',
        source: 'Fleet · Compliance schedule and work orders',
        answer:
          '4 critical checks are due before Saturday. If they’re missed, 3 sites are affected:',
        rows: [
          {
            site: 'St. Mary’s Hospital',
            item: 'Theatre ventilation check',
            due: 'fri',
            impact: 'Two operating theatres close',
          },
          {
            site: 'Westlake Campus',
            item: 'Fire alarm weekly test',
            due: 'thu',
            impact: 'Halls of residence fail fire safety',
          },
          {
            site: 'Riverside Clinic',
            item: 'Medical gas pressure check',
            due: 'fri',
            impact: 'Outpatient procedures are postponed',
          },
        ],
      },
      {
        kind: 'repair',
        title: 'Stop paying to fix what you should replace',
        question: 'Which assets across our hospitals and campuses cost us the most to keep fixing?',
        source: 'Fleet · Work orders + asset costs, last 90 days',
        answer:
          'Three assets account for 59% of repair spend this quarter. The St. Mary’s steam boiler is the one to replace:',
        rows: [
          {
            name: 'Steam boiler SB-1',
            site: 'St. Mary’s Hospital',
            count: 6,
            cost: '$24,300',
            replace: true,
          },
          {
            name: 'Lift L3',
            site: 'Westlake Campus',
            count: 4,
            cost: '$7,600',
            replace: false,
          },
          {
            name: 'Chiller CH-1',
            site: 'Riverside Clinic',
            count: 3,
            cost: '$6,900',
            replace: false,
          },
        ],
        phone: {
          question: 'Should we repair or replace the steam boiler at St. Mary’s?',
          source: 'Fleet · Asset history SB-1',
          repairs: '$48,900',
          quote: '$85,000',
          progress: 58,
          reason:
            'The boiler supplies sterilisation and heating. 6 failures in 90 days, and each one delays theatre lists.',
        },
      },
    ],
    logistics: [
      {
        kind: 'due',
        title: 'Keep every dock moving into the weekend',
        question:
          'Which equipment is due for service before the weekend, and which warehouses are affected if it isn’t done?',
        source: 'Fleet · Warehouse equipment and service schedule',
        answer:
          '5 pieces of equipment are due before Saturday. If they aren’t serviced, 3 sites are affected:',
        rows: [
          {
            site: 'Westport DC',
            item: '3 dock levellers',
            due: 'fri',
            impact: 'Three loading bays close',
          },
          {
            site: 'Eastgate Hub',
            item: 'Rapid-roll door, Bay 4',
            due: 'thu',
            impact: 'Cold store loses temperature',
          },
          {
            site: 'Northside Warehouse',
            item: 'Sprinkler flow test',
            due: 'fri',
            impact: 'Insurer’s test record is incomplete',
          },
        ],
      },
    ],
    hvacLifts: [
      {
        kind: 'repair',
        title: 'Stop paying to fix what you should replace',
        question: 'Which lifts and HVAC units cost us the most to keep fixing?',
        source: 'Fleet · Lift and HVAC work orders, last 90 days',
        answer:
          'Three units account for 64% of repair spend this quarter. Lift L2 at Tower B is the one to modernise:',
        rows: [
          {
            name: 'Lift L2',
            site: 'Tower B',
            count: 8,
            cost: '$26,400',
            replace: true,
          },
          {
            name: 'Chiller CH-2',
            site: 'Harbour Point',
            count: 4,
            cost: '$9,100',
            replace: false,
          },
          {
            name: 'Escalator E-1',
            site: 'Northgate Mall',
            count: 3,
            cost: '$5,700',
            replace: false,
          },
        ],
        phone: {
          question: 'Should we repair or modernise lift L2 at Tower B?',
          source: 'Fleet · Asset history L2',
          repairs: '$52,800',
          quote: '$140,000',
          progress: 38,
          reason:
            '8 breakdowns in 90 days, with parts now on long lead times. Each outage traps tenants’ visitors on the lower floors.',
        },
      },
    ],
    dataCenters: [
      {
        kind: 'repair',
        title: 'Replace critical assets before they fail',
        question: 'Which cooling and power assets cost us the most to keep fixing?',
        source: 'Fleet · Critical asset work orders, last 90 days',
        answer:
          'Three assets account for 62% of repair spend this quarter. CRAC unit 4 is the one to replace:',
        rows: [
          {
            name: 'CRAC unit 4',
            site: 'DC-1 Data Hall B',
            count: 6,
            cost: '$15,800',
            replace: true,
          },
          {
            name: 'UPS module U-2',
            site: 'DC-1 Data Hall A',
            count: 3,
            cost: '$7,400',
            replace: false,
          },
          {
            name: 'Generator G-3',
            site: 'DC-2',
            count: 2,
            cost: '$4,100',
            replace: false,
          },
        ],
        phone: {
          question: 'Should we repair or replace CRAC unit 4 in Data Hall B?',
          source: 'Fleet · Asset history CRAC-4',
          repairs: '$31,600',
          quote: '$48,000',
          progress: 66,
          reason:
            '6 faults in 90 days. Each one puts Hall B cooling on N rather than N+1 until the repair is done.',
        },
      },
    ],
    mep: [
      {
        kind: 'repair',
        title: 'Stop paying to fix what you should replace',
        question:
          'Which mechanical, electrical and plumbing assets cost us the most to keep fixing?',
        source: 'Fleet · MEP work orders + asset costs, last 90 days',
        answer:
          'Three assets account for 56% of MEP repair spend this quarter. The Harbour Point booster pump set is the one to replace:',
        rows: [
          {
            name: 'Booster pump set P-2',
            site: 'Harbour Point',
            count: 7,
            cost: '$13,200',
            replace: true,
          },
          {
            name: 'Main switchboard MSB-1',
            site: 'Tower B',
            count: 3,
            cost: '$6,800',
            replace: false,
          },
          {
            name: 'Hot water calorifier C-1',
            site: 'Northgate Mall',
            count: 3,
            cost: '$4,400',
            replace: false,
          },
        ],
        phone: {
          question: 'Should we repair or replace the booster pumps at Harbour Point?',
          source: 'Fleet · Asset history P-2',
          repairs: '$24,900',
          quote: '$38,000',
          progress: 66,
          reason:
            '7 call-outs in 90 days for the same seal and control faults. Upper floors lose water pressure each time.',
        },
      },
    ],
    offices: [
      {
        kind: 'kpi',
        title: 'See what maintenance costs against office rent',
        question:
          'Based on current occupancy, what share of rent does maintenance take at each of our office towers?',
        source: 'Fleet · Leasing, rent and maintenance · 4 office towers',
        answer:
          'At 91% occupancy, maintenance takes 6.4% of rent across your office towers. Tower B is highest at 7.9%.',
        stats: [
          {
            label: 'Occupancy',
            value: '91%',
            note: '38 of 42 floors leased',
          },
          {
            label: 'Monthly rent',
            value: '$2.3M',
            note: 'Rent and service charges',
          },
          {
            label: 'Maintenance',
            value: '$147,000',
            note: 'Planned and reactive',
          },
          {
            label: 'Share of rent',
            value: '6.4%',
            note: 'Maintenance ÷ rent',
          },
        ],
      },
      {
        kind: 'due',
        title: 'Keep every tower running into the weekend',
        question:
          'Which robots and systems need service before the weekend, and which towers are affected if they don’t get it?',
        source: 'Fleet · Building systems and robot fleet',
        answer: '4 items are due before Saturday. If they aren’t serviced, 3 towers are affected:',
        rows: [
          {
            site: 'Tower B',
            item: 'Security patrol robot',
            due: 'thu',
            impact: 'Weekend patrol route goes uncovered',
          },
          {
            site: 'Harbour Point',
            item: 'Lobby turnstile controller',
            due: 'fri',
            impact: 'Weekend access falls back to manual checks',
          },
          {
            site: 'Riverside Plaza',
            item: 'Rooftop AHU filter change',
            due: 'fri',
            impact: 'Air quality drops below lease standard',
          },
        ],
      },
    ],
    industrial: [
      {
        kind: 'repair',
        title: 'Stop paying to fix what you should replace',
        question: 'Which plant equipment costs us the most to keep fixing?',
        source: 'Fleet · Plant work orders + asset costs, last 90 days',
        answer:
          'Three assets account for 65% of repair spend this quarter. Air compressor AC-2 is the one to replace:',
        rows: [
          {
            name: 'Air compressor AC-2',
            site: 'Plant 1',
            count: 8,
            cost: '$17,300',
            replace: true,
          },
          {
            name: 'Overhead crane OC-1',
            site: 'Plant 2',
            count: 4,
            cost: '$8,800',
            replace: false,
          },
          {
            name: 'Cooling tower CT-1',
            site: 'Plant 1',
            count: 3,
            cost: '$5,200',
            replace: false,
          },
        ],
        phone: {
          question: 'Should we repair or replace air compressor AC-2?',
          source: 'Fleet · Asset history AC-2',
          repairs: '$33,900',
          quote: '$52,000',
          progress: 65,
          reason:
            '8 breakdowns in 90 days, each stopping Line 3 for about 5 hours. A replacement pays for itself in lost output.',
        },
      },
      {
        kind: 'due',
        title: 'Keep every line running into the weekend shift',
        question:
          'Which equipment is due for service before the weekend shift, and which lines stop if it isn’t done?',
        source: 'Fleet · Plant equipment and service schedule',
        answer: '4 service tasks are due before Saturday. If they slip, 3 lines are affected:',
        rows: [
          {
            site: 'Plant 1',
            item: 'Conveyor drive inspection, Line 3',
            due: 'thu',
            impact: 'Line 3 stops for the weekend shift',
          },
          {
            site: 'Plant 2',
            item: 'Overhead crane load test',
            due: 'fri',
            impact: 'Heavy lifts are suspended',
          },
          {
            site: 'Plant 1',
            item: 'Dust extraction filter change',
            due: 'fri',
            impact: 'Cutting cells fail air quality limits',
          },
        ],
      },
    ],
  },
}
