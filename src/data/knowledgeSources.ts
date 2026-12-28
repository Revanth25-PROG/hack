import type { KnowledgeSource } from '../types';

export const KNOWLEDGE_SOURCES: KnowledgeSource[] = [
  {
    id: 'un-sdgs',
    title: 'Transforming Our World: The 2030 Agenda for Sustainable Development',
    organization: 'United Nations Department of Economic and Social Affairs (UN DESA)',
    year: 2024,
    category: 'Policy & SDGs',
    url: 'https://sdgs.un.org/goals',
    summary:
      'Official repository of the 17 UN Sustainable Development Goals, including target definitions, indicators, and annual progress reports for SDGs 4, 6, 7, 11, 12, and 13.',
    sdgs: [4, 6, 7, 11, 12, 13],
    keyDataPoints: [
      'Defines 169 targets across the 17 goals adopted by all UN Member States.',
      'Provides standardized wording for Targets 4.7, 6.4, 7.2, 7.3, 11.6, 12.5, and 13.3.',
    ],
    evidenceLevel: 'Primary Official',
  },
  {
    id: 'ipcc-ar6',
    title: 'AR6 Synthesis Report: Climate Change 2023',
    organization: 'Intergovernmental Panel on Climate Change (IPCC)',
    year: 2023,
    category: 'Climate Science',
    url: 'https://www.ipcc.ch/report/ar6/syr/',
    summary:
      'Comprehensive peer-reviewed assessment of global climate science, human influence, regional impacts including agriculture, and rapid mitigation pathways.',
    sdgs: [4, 13],
    keyDataPoints: [
      'Human activities have unequivocally caused global warming, primarily through greenhouse gas emissions.',
      'Demand-side measures in buildings, transport, and food can significantly cut emissions when combined with clean electricity.',
    ],
    evidenceLevel: 'Peer-Reviewed Assessment',
  },
  {
    id: 'epa-watersense',
    title: 'WaterSense Residential Water Efficiency Guide',
    organization: 'U.S. Environmental Protection Agency (EPA)',
    year: 2024,
    category: 'Water & Sanitation',
    url: 'https://www.epa.gov/watersense',
    summary:
      'Engineering guidance on low-flow showerheads, faucet aerators, leak detection, and household water-use reduction strategies.',
    sdgs: [6, 12],
    keyDataPoints: [
      'Replacing standard showerheads with WaterSense-labelled models (max 2.0 gpm / ~7.6 L/min) can reduce shower water use substantially.',
      'Fixing common household leaks (dripping faucets, running toilets) saves significant water and water-heating energy each year.',
    ],
    evidenceLevel: 'Government Standard',
  },
  {
    id: 'who-wash',
    title: 'Drinking-water, Sanitation & Hygiene (WASH) Fact Sheets',
    organization: 'World Health Organization (WHO)',
    year: 2023,
    category: 'Water & Sanitation',
    url: 'https://www.who.int/health-topics/water-sanitation-and-hygiene-wash',
    summary:
      'Global public health guidance on safe drinking water access, wastewater management, and water-related disease prevention.',
    sdgs: [6],
    keyDataPoints: [
      'Safe water, sanitation, and hygiene are fundamental to health and climate resilience.',
      'Reducing untreated wastewater protects rivers, groundwater, and downstream communities.',
    ],
    evidenceLevel: 'Primary Official',
  },
  {
    id: 'iea-efficiency',
    title: 'Energy Efficiency & Solar PV Outlook',
    organization: 'International Energy Agency (IEA)',
    year: 2024,
    category: 'Clean Energy',
    url: 'https://www.iea.org/topics/energy-efficiency',
    summary:
      'Global analysis of energy efficiency gains, LED lighting adoption, efficient cooling, and rooftop solar photovoltaics.',
    sdgs: [7, 13],
    keyDataPoints: [
      'Energy efficiency is often called the "first fuel" because reducing demand avoids generation emissions and lowers costs.',
      'Distributed rooftop solar helps households cut daytime grid electricity consumption and improve resilience.',
    ],
    evidenceLevel: 'Primary Official',
  },
  {
    id: 'cea-india',
    title: 'CO₂ Baseline Database for the Indian Power Sector (Version 20)',
    organization: 'Central Electricity Authority (CEA), Government of India',
    year: 2024,
    category: 'Clean Energy',
    url: 'https://cea.nic.in/cdm-co2-baseline-database/',
    summary:
      'Official grid emission factors for India used in greenhouse gas accounting and carbon footprint calculations.',
    sdgs: [7, 13],
    keyDataPoints: [
      'Combined weighted average grid emission factor in India is approximately 0.727 kg CO₂ per kWh (check latest CEA table for project-level reporting).',
      'Reducing 100 kWh/month of grid electricity prevents an estimated ~73 kg CO₂/month in India.',
    ],
    evidenceLevel: 'Government Standard',
  },
  {
    id: 'bee-india',
    title: 'Standards & Labeling Program (Star-Rated Appliances & AC 24°C Advisory)',
    organization: 'Bureau of Energy Efficiency (BEE), India',
    year: 2024,
    category: 'Clean Energy',
    url: 'https://beeindia.gov.in/',
    summary:
      'Practical appliance efficiency ratings and guidance on LED lighting, inverter ACs, ceiling fans, and default 24°C cooling setpoints.',
    sdgs: [7, 11],
    keyDataPoints: [
      'Every 1°C increase in air conditioner thermostat setting can reduce AC electricity consumption by roughly 6%.',
      'BLDC ceiling fans consume significantly less electricity than legacy induction fans.',
    ],
    evidenceLevel: 'Government Standard',
  },
  {
    id: 'unep-plastics',
    title: 'Turning off the Tap: End Plastic Pollution & Circular Economy',
    organization: 'United Nations Environment Programme (UNEP)',
    year: 2023,
    category: 'Circular Economy',
    url: 'https://www.unep.org/plastic-pollution',
    summary:
      'Evidence-based roadmap for eliminating unnecessary single-use plastics through reuse, refill models, and improved collection.',
    sdgs: [12, 11],
    keyDataPoints: [
      'Prioritizing reuse and refill systems prevents plastic waste more effectively than recycling alone.',
      'Most plastic waste originates from single-use packaging and short-lived consumer items.',
    ],
    evidenceLevel: 'Primary Official',
  },
  {
    id: 'unep-foodwaste',
    title: 'Food Waste Index Report 2024',
    organization: 'United Nations Environment Programme (UNEP)',
    year: 2024,
    category: 'Circular Economy',
    url: 'https://www.unep.org/resources/publication/food-waste-index-report-2024',
    summary:
      'Global measurement of household, retail, and food-service waste and its connection to methane emissions and SDG Target 12.3.',
    sdgs: [12, 13],
    keyDataPoints: [
      'Households generate a substantial share of global food waste.',
      'Meal planning, proper storage, and composting cut both household spending and landfill methane.',
    ],
    evidenceLevel: 'Primary Official',
  },
  {
    id: 'unep-emissions',
    title: 'Emissions Gap Report',
    organization: 'United Nations Environment Programme (UNEP)',
    year: 2024,
    category: 'Climate Science',
    url: 'https://www.unep.org/resources/emissions-gap-report-2024',
    summary:
      'Annual comparison of national climate pledges against pathways consistent with the Paris Agreement.',
    sdgs: [11, 13],
    keyDataPoints: [
      'Clean electricity, low-carbon transport, and reduced waste are among the fastest-acting mitigation levers.',
    ],
    evidenceLevel: 'Primary Official',
  },
  {
    id: 'fao-climate',
    title: 'Climate Change and Food Security / Agriculture Guidance',
    organization: 'Food and Agriculture Organization (FAO)',
    year: 2023,
    category: 'Climate Science',
    url: 'https://www.fao.org/climate-change/en/',
    summary:
      'Evidence on how rising temperatures, erratic rainfall, and soil degradation affect crop yields, irrigation demand, and resilient farming.',
    sdgs: [6, 13],
    keyDataPoints: [
      'Heat stress and irregular monsoons increase crop water demand and yield variability.',
      'Drip irrigation, soil organic matter management, and drought-tolerant crops support farm adaptation.',
    ],
    evidenceLevel: 'Primary Official',
  },
  {
    id: 'who-air',
    title: 'Ambient (Outdoor) Air Pollution & Urban Health',
    organization: 'World Health Organization (WHO)',
    year: 2024,
    category: 'Urban Sustainability',
    url: 'https://www.who.int/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health',
    summary:
      'Health guidance linking urban transport emissions, open waste burning, and PM2.5 exposure to SDG 11.6.',
    sdgs: [11, 13],
    keyDataPoints: [
      'Expanding public transit, walking, cycling, and eliminating open waste burning improves urban air quality.',
    ],
    evidenceLevel: 'Primary Official',
  },
  {
    id: 'unesco-esd',
    title: 'Education for Sustainable Development (ESD for 2030)',
    organization: 'UNESCO',
    year: 2024,
    category: 'Education',
    url: 'https://www.unesco.org/en/sustainable-development/education',
    summary:
      'Global framework integrating climate literacy, critical thinking, and practical sustainability action into education.',
    sdgs: [4, 13],
    keyDataPoints: [
      'Target 4.7 calls for learners at every level to acquire skills for sustainable lifestyles and climate action.',
    ],
    evidenceLevel: 'Primary Official',
  },
];

export const KNOWLEDGE_SOURCE_MAP = KNOWLEDGE_SOURCES.reduce(
  (acc, s) => {
    acc[s.id] = s;
    return acc;
  },
  {} as Record<string, KnowledgeSource>,
);
