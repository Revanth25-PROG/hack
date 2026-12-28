import type { SdgDefinition, SdgNumber } from '../types';

export const SDG_LIST: SdgDefinition[] = [
  {
    number: 4,
    title: 'Quality Education',
    shortTitle: 'Education',
    color: '#C5192D',
    bgTint: '#FEF2F2',
    textColor: '#991B1B',
    borderColor: '#FECACA',
    officialDescription:
      'Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.',
    environmentalRelevance:
      'Environmental literacy and Education for Sustainable Development (ESD) equip students and communities with the knowledge, skills, and values needed to address climate change, biodiversity loss, and resource scarcity.',
    targets: [
      {
        code: '4.7',
        title: 'Education for Sustainable Development',
        description:
          'By 2030, ensure that all learners acquire the knowledge and skills needed to promote sustainable development, including through education for sustainable development and sustainable lifestyles, human rights, gender equality, and global citizenship.',
      },
      {
        code: '4.4',
        title: 'Skills for Employment & Green Economy',
        description:
          'By 2030, substantially increase the number of youth and adults who have relevant skills, including technical and vocational skills, for employment, decent jobs and entrepreneurship.',
      },
      {
        code: '4.a',
        title: 'Safe, Inclusive Learning Facilities',
        description:
          'Build and upgrade education facilities that are child, disability and gender sensitive and provide safe, non-violent, inclusive and effective learning environments for all.',
      },
    ],
    topics: [
      'Climate & environmental literacy',
      'Campus sustainability & eco-clubs',
      'Youth green skills',
      'Community awareness campaigns',
    ],
    exampleActions: [
      'Start a student waste-audit or composting drive on campus',
      'Share verified energy- and water-saving tips with family and peers',
      'Complete an open course on climate science or circular economy',
      'Organize a repair café or book-swap at school or college',
    ],
    sourceIds: ['un-sdgs', 'unesco-esd', 'ipcc-ar6'],
  },
  {
    number: 6,
    title: 'Clean Water and Sanitation',
    shortTitle: 'Clean Water',
    color: '#26BDE2',
    bgTint: '#ECFEFF',
    textColor: '#0E7490',
    borderColor: '#A5F3FC',
    officialDescription:
      'Ensure availability and sustainable management of water and sanitation for all.',
    environmentalRelevance:
      'Freshwater ecosystems are under growing stress from overuse, pollution, and shifting rainfall patterns. Household water efficiency, leak prevention, and greywater reuse reduce pressure on groundwater and municipal treatment energy.',
    targets: [
      {
        code: '6.1',
        title: 'Safe & Affordable Drinking Water',
        description:
          'By 2030, achieve universal and equitable access to safe and affordable drinking water for all.',
      },
      {
        code: '6.3',
        title: 'Water Quality & Wastewater Reduction',
        description:
          'By 2030, improve water quality by reducing pollution, eliminating dumping and minimizing release of hazardous chemicals and materials, halving the proportion of untreated wastewater and substantially increasing recycling and safe reuse globally.',
      },
      {
        code: '6.4',
        title: 'Water-Use Efficiency & Scarcity',
        description:
          'By 2030, substantially increase water-use efficiency across all sectors and ensure sustainable withdrawals and supply of freshwater to address water scarcity.',
      },
      {
        code: '6.6',
        title: 'Water-Related Ecosystems',
        description:
          'Protect and restore water-related ecosystems, including mountains, forests, wetlands, rivers, aquifers and lakes.',
      },
    ],
    topics: [
      'Household water conservation',
      'Rainwater harvesting & recharge',
      'Leak detection & low-flow fixtures',
      'Greywater reuse & safe sanitation',
    ],
    exampleActions: [
      'Install low-flow faucet aerators and water-efficient showerheads',
      'Fix dripping taps and running toilet cisterns promptly',
      'Reuse RO reject water for floor cleaning or non-edible garden plants',
      'Set up rainwater harvesting barrels for outdoor watering',
    ],
    sourceIds: ['un-sdgs', 'epa-watersense', 'who-wash'],
  },
  {
    number: 7,
    title: 'Affordable and Clean Energy',
    shortTitle: 'Clean Energy',
    color: '#D97706',
    bgTint: '#FFFBEB',
    textColor: '#92400E',
    borderColor: '#FDE68A',
    officialDescription:
      'Ensure access to affordable, reliable, sustainable and modern energy for all.',
    environmentalRelevance:
      'Electricity and heat generation are major drivers of global greenhouse gas emissions. Shifting to renewable energy such as rooftop solar and cutting wasted demand through efficient appliances directly lowers emissions and energy bills.',
    targets: [
      {
        code: '7.1',
        title: 'Universal Modern Energy Access',
        description:
          'By 2030, ensure universal access to affordable, reliable and modern energy services.',
      },
      {
        code: '7.2',
        title: 'Renewable Energy Share',
        description:
          'By 2030, increase substantially the share of renewable energy in the global energy mix.',
      },
      {
        code: '7.3',
        title: 'Energy Efficiency Improvement',
        description:
          'By 2030, double the global rate of improvement in energy efficiency.',
      },
    ],
    topics: [
      'Rooftop solar photovoltaics',
      'BEE star-rated & Energy Star appliances',
      'LED lighting & passive cooling',
      'Clean cooking fuels',
    ],
    exampleActions: [
      'Replace incandescent or CFL bulbs with LED lighting',
      'Set air conditioners to 24°C–26°C and pair with ceiling fans',
      'Eliminate standby phantom loads using smart power strips',
      'Evaluate rooftop solar or community solar programs',
    ],
    sourceIds: ['un-sdgs', 'iea-efficiency', 'cea-india', 'bee-india'],
  },
  {
    number: 11,
    title: 'Sustainable Cities and Communities',
    shortTitle: 'Sustainable Cities',
    color: '#EA580C',
    bgTint: '#FFF7ED',
    textColor: '#9A3412',
    borderColor: '#FED7AA',
    officialDescription:
      'Make cities and human settlements inclusive, safe, resilient and sustainable.',
    environmentalRelevance:
      'Cities consume the majority of global energy and generate substantial waste and air pollution, while also offering the greatest leverage for public transit, cycling, urban tree cover, and efficient municipal waste systems.',
    targets: [
      {
        code: '11.2',
        title: 'Sustainable Transport Systems',
        description:
          'By 2030, provide access to safe, affordable, accessible and sustainable transport systems for all, notably by expanding public transport.',
      },
      {
        code: '11.6',
        title: 'Air Quality & Municipal Waste Management',
        description:
          'By 2030, reduce the adverse per capita environmental impact of cities, including by paying special attention to air quality and municipal and other waste management.',
      },
      {
        code: '11.7',
        title: 'Green and Public Spaces',
        description:
          'By 2030, provide universal access to safe, inclusive and accessible, green and public spaces.',
      },
    ],
    topics: [
      'Public transit, walking & cycling',
      'Urban air quality & heat islands',
      'Community waste segregation',
      'Native urban tree planting',
    ],
    exampleActions: [
      'Replace short solo car trips with walking, cycling, or public transit',
      'Segregate wet, dry, and hazardous household waste at source',
      'Participate in neighbourhood tree-planting and native gardening drives',
      'Carpool for daily commutes to schools or offices',
    ],
    sourceIds: ['un-sdgs', 'who-air', 'unep-emissions'],
  },
  {
    number: 12,
    title: 'Responsible Consumption and Production',
    shortTitle: 'Responsible Consumption',
    color: '#A16207',
    bgTint: '#FEFCE8',
    textColor: '#854D0E',
    borderColor: '#FEF08A',
    officialDescription:
      'Ensure sustainable consumption and production patterns.',
    environmentalRelevance:
      'Overconsumption of raw materials, single-use plastics, and food waste drive resource depletion and methane emissions from landfills. Embracing circular habits—reduce, reuse, repair, recycle—cuts upstream and downstream impacts.',
    targets: [
      {
        code: '12.3',
        title: 'Halve Global Food Waste',
        description:
          'By 2030, halve per capita global food waste at the retail and consumer levels and reduce food losses along production and supply chains.',
      },
      {
        code: '12.5',
        title: 'Substantially Reduce Waste Generation',
        description:
          'By 2030, substantially reduce waste generation through prevention, reduction, recycling and reuse.',
      },
      {
        code: '12.8',
        title: 'Awareness for Sustainable Lifestyles',
        description:
          'By 2030, ensure that people everywhere have the relevant information and awareness for sustainable development and lifestyles in harmony with nature.',
      },
    ],
    topics: [
      'Single-use plastic reduction',
      'Food waste prevention & composting',
      'Repair, reuse & mindful purchasing',
      'E-waste responsible disposal',
    ],
    exampleActions: [
      'Carry reusable shopping bags, steel water bottles, and food containers',
      'Plan weekly meals and compost kitchen scraps at home',
      'Buy refill packs or bulk staples to cut packaging waste',
      'Drop off old electronics at authorized e-waste collection centres',
    ],
    sourceIds: ['un-sdgs', 'unep-plastics', 'unep-foodwaste'],
  },
  {
    number: 13,
    title: 'Climate Action',
    shortTitle: 'Climate Action',
    color: '#15803D',
    bgTint: '#F0FDF4',
    textColor: '#166534',
    borderColor: '#BBF7D0',
    officialDescription:
      'Take urgent action to combat climate change and its impacts.',
    environmentalRelevance:
      'Human-caused greenhouse gas emissions are warming the planet, intensifying extreme heat, droughts, and floods that threaten agriculture, water security, and livelihoods. Mitigation and adaptation actions are both essential.',
    targets: [
      {
        code: '13.1',
        title: 'Resilience & Adaptive Capacity',
        description:
          'Strengthen resilience and adaptive capacity to climate-related hazards and natural disasters in all countries.',
      },
      {
        code: '13.2',
        title: 'Climate Measures in Policies & Planning',
        description:
          'Integrate climate change measures into national policies, strategies and planning.',
      },
      {
        code: '13.3',
        title: 'Climate Education & Awareness',
        description:
          'Improve education, awareness-raising and human and institutional capacity on climate change mitigation, adaptation, impact reduction and early warning.',
      },
    ],
    topics: [
      'Carbon footprint estimation & reduction',
      'Climate impacts on agriculture',
      'Heat resilience & adaptation',
      'Low-carbon daily choices',
    ],
    exampleActions: [
      'Track household electricity, fuel, and LPG emissions monthly',
      'Shift toward more plant-forward meals several days per week',
      'Choose energy-efficient cooling and insulate sun-facing windows',
      'Support local climate-resilient, seasonal produce',
    ],
    sourceIds: ['un-sdgs', 'ipcc-ar6', 'unep-emissions', 'fao-climate'],
  },
];

export const SDG_MAP: Record<SdgNumber, SdgDefinition> = SDG_LIST.reduce(
  (acc, sdg) => {
    acc[sdg.number] = sdg;
    return acc;
  },
  {} as Record<SdgNumber, SdgDefinition>,
);
