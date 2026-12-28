import type { Recommendation } from '../types';

export const RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'rec-low-flow-shower',
    title: 'Install a water-efficient showerhead & faucet aerators',
    explanation:
      'Low-flow aerators and showerheads mix air into the stream so you maintain strong water pressure while cutting flow rate from typical 12–15 L/min down to roughly 6–8 L/min.',
    whyRelevant:
      'Direct, low-cost upgrade for daily bathing and kitchen routines; also cuts electricity or gas needed to heat water.',
    category: 'Water',
    sdgs: [6, 12],
    expectedBenefit: {
      label: '~12,000–24,000 L/year saved (household estimate)',
      waterLitersPerYear: 18000,
      energyKwhPerYear: 140,
      co2KgPerYear: 102,
      disclaimer:
        'Estimated range for a 3–4 person household depending on shower duration, baseline fixture flow, and water heating method. Not a guaranteed outcome.',
    },
    difficulty: 'Easy',
    estimatedCost: '₹250 – ₹1,200 (one-time)',
    feasibilityScore: 95,
    impactScore: 84,
    evidenceLevel: 'High',
    actionSteps: [
      'Measure your current tap or showerhead flow using a 1-litre bucket and stopwatch.',
      'Purchase certified low-flow aerators (4–6 L/min for taps) or a water-efficient showerhead.',
      'Unscrew the old aerator/head, wrap thread-seal tape if needed, and hand-tighten the new fitting.',
      'Re-check flow rate and inspect for drips.',
    ],
    sourceIds: ['epa-watersense', 'un-sdgs'],
    tags: ['water', 'apartment', 'house', 'quick-win'],
  },
  {
    id: 'rec-ac-24c',
    title: 'Set air conditioners to 24°C–26°C & pair with a fan',
    explanation:
      'Cooling rooms to 18°C–20°C dramatically raises compressor load. Raising the thermostat to 24°C–26°C while circulating air with a ceiling fan maintains comfort with far lower electricity use.',
    whyRelevant:
      'High-impact cooling habit for warm climates with zero upfront cost and immediate monthly electricity savings.',
    category: 'Energy',
    sdgs: [7, 13],
    expectedBenefit: {
      label: '~180–360 kWh/year saved (estimate per AC unit)',
      energyKwhPerYear: 260,
      co2KgPerYear: 189,
      disclaimer:
        'Based on BEE India guidance (~6% electricity reduction per 1°C increase) for moderate seasonal use. Actual savings depend on room insulation, outdoor temperature, and daily run hours.',
    },
    difficulty: 'Easy',
    estimatedCost: '₹0 (behaviour change)',
    feasibilityScore: 98,
    impactScore: 88,
    evidenceLevel: 'High',
    actionSteps: [
      'Set the default AC temperature to 24°C or 25°C.',
      'Switch on the ceiling fan at low-to-medium speed to distribute cool air evenly.',
      'Clean AC dust filters every 3–4 weeks during peak summer.',
      'Draw curtains on sun-facing windows between 12 PM and 4 PM.',
    ],
    sourceIds: ['bee-india', 'cea-india'],
    tags: ['energy', 'cooling', 'summer', 'zero-cost'],
  },
  {
    id: 'rec-led-upgrade',
    title: 'Replace remaining CFL/incandescent bulbs with LEDs',
    explanation:
      'LED bulbs use up to 75–85% less electricity than incandescent bulbs and roughly 35–50% less than CFLs while lasting significantly longer and producing less waste heat.',
    whyRelevant:
      'Simple upgrade suitable for renters, hostels, apartments, and independent homes alike.',
    category: 'Energy',
    sdgs: [7, 13],
    expectedBenefit: {
      label: '~150–280 kWh/year saved (6–8 bulbs upgraded)',
      energyKwhPerYear: 210,
      co2KgPerYear: 153,
      disclaimer:
        'Estimated using typical 5 hours/day usage across 6–8 fixtures. Verify exact wattage on existing bulbs for a tailored calculation.',
    },
    difficulty: 'Easy',
    estimatedCost: '₹500 – ₹1,200 (multi-pack)',
    feasibilityScore: 96,
    impactScore: 76,
    evidenceLevel: 'High',
    actionSteps: [
      'Count remaining incandescent, halogen, or older tube lights used >3 hours daily.',
      'Choose 9W–12W BEE star-rated LEDs with matching warm or cool colour temperature.',
      'Replace high-usage rooms first (living room, kitchen, study desk).',
      'Recycle old CFLs safely since they contain trace mercury.',
    ],
    sourceIds: ['iea-efficiency', 'bee-india'],
    tags: ['energy', 'lighting', 'student', 'quick-win'],
  },
  {
    id: 'rec-plastic-kit',
    title: 'Build a reusable daily kit to cut single-use plastics',
    explanation:
      'Carrying a reusable cloth tote, stainless steel water bottle, and compact container avoids dozens of disposable bags, bottles, and takeout wrappers each month.',
    whyRelevant:
      'Directly prevents plastic waste at the source—far more effective than relying solely on recycling.',
    category: 'Waste',
    sdgs: [12, 11],
    expectedBenefit: {
      label: '~150–300 single-use items avoided per year',
      co2KgPerYear: 24,
      disclaimer:
        'Estimated upstream waste reduction per person. Actual impact depends on baseline disposable usage and long-term reuse of the kit.',
    },
    difficulty: 'Easy',
    estimatedCost: '₹300 – ₹700 (if buying new)',
    feasibilityScore: 94,
    impactScore: 70,
    evidenceLevel: 'High',
    actionSteps: [
      'Use bags and bottles you already own before buying new ones.',
      'Keep a foldable cloth bag inside your backpack, handbag, or vehicle.',
      'Carry a steel bottle to campus, office, or errands.',
      'Politely decline disposable cutlery when ordering takeaway.',
    ],
    sourceIds: ['unep-plastics', 'un-sdgs'],
    tags: ['waste', 'plastic', 'student', 'daily-habit'],
  },
  {
    id: 'rec-compost-food',
    title: 'Start home composting & weekly meal planning',
    explanation:
      'Planning meals before shopping reduces spoilage, while aerobic composting turns vegetable peels and coffee grounds into nutrient-rich soil instead of landfill methane.',
    whyRelevant:
      'Addresses SDG Target 12.3 (halving food waste) and keeps wet waste out of mixed municipal bins.',
    category: 'Food & Consumption',
    sdgs: [12, 13],
    expectedBenefit: {
      label: '~60–120 kg organic waste diverted/year (estimate)',
      co2KgPerYear: 68,
      disclaimer:
        'Estimated methane avoidance relative to landfilling organic waste. Results vary by household diet, cooking frequency, and waste management system.',
    },
    difficulty: 'Moderate',
    estimatedCost: '₹0 – ₹1,800 (DIY pot or terracotta composter)',
    feasibilityScore: 78,
    impactScore: 86,
    evidenceLevel: 'High',
    actionSteps: [
      'Do a 2-minute fridge and pantry inventory before making a grocery list.',
      'Separate wet organic kitchen scraps into a covered countertop bin.',
      'Layer scraps with dry leaves or cocopeat in a ventilated terracotta or plastic composter.',
      'Turn the pile once or twice a week to prevent odours and speed breakdown.',
    ],
    sourceIds: ['unep-foodwaste', 'un-sdgs'],
    tags: ['waste', 'food', 'house', 'apartment'],
  },
  {
    id: 'rec-transit-switch',
    title: 'Shift 2–3 short weekly trips to transit, cycling, or walking',
    explanation:
      'Replacing short solo car or motorbike trips with metro/bus transit, cycling, or walking reduces tailpipe CO₂, urban particulate pollution (PM2.5), and traffic congestion.',
    whyRelevant:
      'Connects personal health with SDG 11.2 (sustainable transport) and SDG 11.6 (urban air quality).',
    category: 'Mobility',
    sdgs: [11, 13],
    expectedBenefit: {
      label: '~140–320 kg CO₂/year avoided (estimate)',
      co2KgPerYear: 210,
      disclaimer:
        'Assumes shifting ~25–40 km/week from a solo petrol car or equivalent vehicle to walking, cycling, or public transit. Actual factor depends on vehicle efficiency and occupancy.',
    },
    difficulty: 'Moderate',
    estimatedCost: 'Usually saves fuel money',
    feasibilityScore: 72,
    impactScore: 90,
    evidenceLevel: 'High',
    actionSteps: [
      'Identify 2 recurring trips under 3–5 km (grocery run, gym, metro feeder).',
      'Check reliable bus, metro, or safe shaded walking/cycling routes.',
      'Combine small errands into a single trip whenever driving is necessary.',
      'Track fuel saved and distance walked/cycled each month.',
    ],
    sourceIds: ['who-air', 'unep-emissions'],
    tags: ['mobility', 'air-quality', 'city'],
  },
  {
    id: 'rec-ro-reuse',
    title: 'Capture and reuse RO water-purifier reject water',
    explanation:
      'Reverse osmosis (RO) purifiers typically discharge 2–3 litres of reject water for every 1 litre of drinking water. Collecting this water in a drum makes it useful for mopping, toilet flushing, or pre-rinsing utensils.',
    whyRelevant:
      'Very practical for households in hard-water regions using domestic RO systems.',
    category: 'Water',
    sdgs: [6, 12],
    expectedBenefit: {
      label: '~7,000–15,000 L/year reused (household estimate)',
      waterLitersPerYear: 11000,
      disclaimer:
        'Check TDS before using on sensitive plants; reject water is generally well-suited for floor cleaning, flushing, and vehicle washing.',
    },
    difficulty: 'Easy',
    estimatedCost: '₹200 – ₹600 (food-safe bucket or drum)',
    feasibilityScore: 86,
    impactScore: 79,
    evidenceLevel: 'Moderate',
    actionSteps: [
      'Route the RO reject tubing into a clean, covered 20–30L drum near the sink.',
      'Add a simple tap spigot or pitcher for convenient daily use.',
      'Use for floor mopping, flushing, or washing balconies before draining.',
      'Check if your feed water TDS is actually low enough to switch to a lower-waste UV/UF purifier.',
    ],
    sourceIds: ['who-wash', 'epa-watersense'],
    tags: ['water', 'ro-reuse', 'apartment', 'house'],
  },
  {
    id: 'rec-student-audit',
    title: 'Lead a 1-week campus or home sustainability audit',
    explanation:
      'Documenting real electricity, water, and waste habits for seven days turns abstract climate concepts into measurable local action and strengthens environmental literacy (SDG Target 4.7).',
    whyRelevant:
      'Ideal for students, educators, and families beginning their sustainability journey with data rather than guesswork.',
    category: 'Education',
    sdgs: [4, 12, 13],
    expectedBenefit: {
      label: 'Builds measurable baseline & peer awareness',
      disclaimer:
        'Educational action; direct physical savings occur when audit findings are acted upon.',
    },
    difficulty: 'Easy',
    estimatedCost: '₹0',
    feasibilityScore: 95,
    impactScore: 72,
    evidenceLevel: 'High',
    actionSteps: [
      'Record one week of electricity meter readings or appliance run times.',
      'Count single-use plastic items discarded in your home or hostel.',
      'Identify the top 2 easiest waste or energy leaks.',
      'Share a short 1-page summary with family, roommates, or a student eco-club.',
    ],
    sourceIds: ['unesco-esd', 'un-sdgs'],
    tags: ['education', 'student', 'zero-cost', 'community'],
  },
  {
    id: 'rec-rooftop-solar',
    title: 'Evaluate rooftop or community solar electricity',
    explanation:
      'A properly sized rooftop solar PV system generates clean daytime electricity, lowering grid dependence and shielding households from future electricity tariff increases.',
    whyRelevant:
      'Highest long-term emission reduction option for independent homeowners with unshaded roof space.',
    category: 'Energy',
    sdgs: [7, 13],
    expectedBenefit: {
      label: '~1,400–2,800 kWh/year generated (per ~1–2 kW system)',
      energyKwhPerYear: 2100,
      co2KgPerYear: 1527,
      disclaimer:
        'Highly dependent on roof shading, local solar irradiance, system size, and grid emission factor. Obtain quotes from certified installers before investing.',
    },
    difficulty: 'Advanced',
    estimatedCost: 'Varies by capacity & local subsidies',
    feasibilityScore: 48,
    impactScore: 98,
    evidenceLevel: 'High',
    actionSteps: [
      'Review 12 months of electricity bills to estimate average monthly kWh usage.',
      'Check if your roof receives at least 4–5 hours of unshaded sunlight daily.',
      'Research net-metering rules and government rooftop solar subsidies in your state.',
      'Compare at least 3 quotes from MNRE/certified solar installers including warranty terms.',
    ],
    sourceIds: ['iea-efficiency', 'cea-india'],
    tags: ['energy', 'solar', 'house', 'long-term'],
  },
  {
    id: 'rec-plant-forward',
    title: 'Adopt 2–3 plant-forward meal days per week',
    explanation:
      'Pulses, lentils, beans, millets, vegetables, and seasonal fruits generally require far less land, water, and greenhouse gas emissions per gram of protein than ruminant meats.',
    whyRelevant:
      'Flexible, culturally adaptable habit that cuts food-related emissions without requiring a strict all-or-nothing diet change.',
    category: 'Climate',
    sdgs: [13, 12, 6],
    expectedBenefit: {
      label: '~120–260 kg CO₂e/year estimated reduction',
      co2KgPerYear: 185,
      disclaimer:
        'Illustrative estimate depending on which foods are substituted. Consult a nutritionist if making major dietary changes.',
    },
    difficulty: 'Easy',
    estimatedCost: 'Often reduces grocery bill',
    feasibilityScore: 89,
    impactScore: 82,
    evidenceLevel: 'High',
    actionSteps: [
      'Pick 2 fixed weekdays for lentil, bean, or millet-based dinners.',
      'Batch-cook simple regional recipes to keep weeknights effortless.',
      'Buy local, seasonal vegetables to minimize cold-storage and transport waste.',
    ],
    sourceIds: ['ipcc-ar6', 'fao-climate'],
    tags: ['climate', 'food', 'zero-cost'],
  },
  {
    id: 'rec-rainwater-pit',
    title: 'Set up rooftop rainwater harvesting or recharge pit',
    explanation:
      'Capturing clean monsoon roof runoff via a first-flush diverter and directing it to storage tanks or a groundwater recharge pit reduces summer water stress and urban flash flooding.',
    whyRelevant:
      'High-impact long-term solution for independent houses, schools, colleges, and apartment societies.',
    category: 'Water',
    sdgs: [6, 11, 13],
    expectedBenefit: {
      label: '~30,000–64,000 L/year capture potential (100 m² roof)',
      waterLitersPerYear: 45000,
      disclaimer:
        'Depends strongly on roof area, annual rainfall, and filter maintenance. Not a guaranteed outcome.',
    },
    difficulty: 'Advanced',
    estimatedCost: 'Varies by tank/pit size',
    feasibilityScore: 55,
    impactScore: 95,
    evidenceLevel: 'High',
    actionSteps: [
      'Measure unshaded roof catchment area and downpipe locations.',
      'Install a gutter mesh and first-flush diverter to keep initial dust out.',
      'Route filtered water into a covered storage tank or perforated recharge pit.',
      'Clean screens and sand/gravel layers before every monsoon.',
    ],
    sourceIds: ['who-wash', 'un-sdgs'],
    tags: ['water', 'house', 'monsoon', 'long-term'],
  },
  {
    id: 'rec-bldc-fans',
    title: 'Upgrade heavily used ceiling fans to BLDC fans',
    explanation:
      'BLDC ceiling fans consume ~28–35W compared with ~70–75W for legacy induction fans, cutting fan electricity use by roughly half while running quieter.',
    whyRelevant:
      'Great electricity-bill saver for bedrooms and study rooms used 8–12 hours every day.',
    category: 'Energy',
    sdgs: [7, 13],
    expectedBenefit: {
      label: '~140–240 kWh/year saved (2 fans upgraded)',
      energyKwhPerYear: 195,
      co2KgPerYear: 142,
      disclaimer:
        'Estimated assuming ~10 hrs/day runtime per fan. Actual savings vary by fan wattage and speed setting.',
    },
    difficulty: 'Moderate',
    estimatedCost: '₹2,600 – ₹3,800 per fan',
    feasibilityScore: 76,
    impactScore: 86,
    evidenceLevel: 'High',
    actionSteps: [
      'Identify the 1–2 fans running the longest hours each day.',
      'Pick BEE 5-star rated BLDC fans with warranty.',
      'Have a qualified electrician replace the regulator and fan unit safely.',
    ],
    sourceIds: ['bee-india', 'cea-india'],
    tags: ['energy', 'cooling', 'house', 'apartment'],
  },
  {
    id: 'rec-ewaste-dropoff',
    title: 'Repair old electronics & recycle e-waste responsibly',
    explanation:
      'Keeping phones and laptops in use longer avoids mining and manufacturing emissions, while handing dead batteries and chargers to authorized recyclers prevents toxic heavy-metal leaks.',
    whyRelevant:
      'Directly prevents hazardous landfill contamination in urban and student communities.',
    category: 'Waste',
    sdgs: [12, 11],
    expectedBenefit: {
      label: '~35–60 kg CO₂e avoided per device life extended',
      co2KgPerYear: 45,
      disclaimer:
        'Illustrative lifecycle estimate when extending usable device life by 1–2 years via repair.',
    },
    difficulty: 'Easy',
    estimatedCost: 'Usually cheaper than replacing',
    feasibilityScore: 88,
    impactScore: 78,
    evidenceLevel: 'High',
    actionSteps: [
      'Gather unused cables, dead batteries, and broken chargers in a dedicated box.',
      'Check if a simple battery/screen repair revives slow devices.',
      'Factory-reset before donating, reselling, or recycling.',
      'Drop off dead e-waste at a certified e-waste collection point.',
    ],
    sourceIds: ['unep-plastics', 'un-sdgs'],
    tags: ['waste', 'e-waste', 'student', 'quick-win'],
  },
  {
    id: 'rec-cool-roof',
    title: 'Shade sun-facing walls & consider reflective cool-roof paint',
    explanation:
      'White reflective lime wash or cool-roof coatings reflect incoming solar radiation, lowering peak indoor roof temperatures and easing air-conditioner demand during heatwaves.',
    whyRelevant:
      'Ideal heat-resilience upgrade for top-floor apartments and independent homes in hot summers.',
    category: 'Climate',
    sdgs: [7, 11, 13],
    expectedBenefit: {
      label: '~160–280 kWh/year cooling savings (estimate)',
      energyKwhPerYear: 220,
      co2KgPerYear: 160,
      disclaimer:
        'Estimated for a top-floor room with afternoon cooling; varies by climate, insulation, and AC usage.',
    },
    difficulty: 'Moderate',
    estimatedCost: 'Low (lime wash) to moderate (cool paint)',
    feasibilityScore: 68,
    impactScore: 85,
    evidenceLevel: 'Moderate',
    actionSteps: [
      'Clean dust and loose flakes from the terrace roof before peak summer.',
      'Apply white reflective lime wash or certified high-SRI cool-roof paint.',
      'Pair with afternoon curtains on west-facing windows.',
    ],
    sourceIds: ['bee-india', 'ipcc-ar6'],
    tags: ['climate', 'cooling', 'heat', 'house'],
  },
  {
    id: 'rec-cold-wash-laundry',
    title: 'Wash full laundry loads in cold water & air-dry',
    explanation:
      'Heating wash water and running electric tumble dryers account for a large share of laundry energy. Cold-water washes with outdoor line-drying save energy and make clothes last longer.',
    whyRelevant:
      'Zero-cost household habit compatible with apartments, hostels, and shared flats.',
    category: 'Energy',
    sdgs: [7, 12],
    expectedBenefit: {
      label: '~70–130 kWh/year saved (estimate)',
      energyKwhPerYear: 95,
      co2KgPerYear: 69,
      disclaimer:
        'Depends on whether your machine heats water or uses a dryer; actual savings vary by load frequency.',
    },
    difficulty: 'Easy',
    estimatedCost: '₹0 (behaviour change)',
    feasibilityScore: 97,
    impactScore: 71,
    evidenceLevel: 'High',
    actionSteps: [
      'Select the 30°C or Cold Wash cycle for regular everyday clothes.',
      'Wait for a full load instead of running half-empty washes.',
      'Air-dry clothes on a shaded balcony or drying rack.',
    ],
    sourceIds: ['iea-efficiency', 'unep-plastics'],
    tags: ['energy', 'laundry', 'zero-cost', 'apartment'],
  },
  {
    id: 'rec-pressure-cooker-lpg',
    title: 'Cut cooking gas use with pressure cookers & lids',
    explanation:
      'Pre-soaking lentils/grains, keeping lids tightly closed, and using a pressure cooker traps heat and steam so meals cook faster using significantly less LPG.',
    whyRelevant:
      'Immediate daily kitchen efficiency win that cuts both monthly LPG bills and indoor heat.',
    category: 'Food & Consumption',
    sdgs: [7, 12],
    expectedBenefit: {
      label: '~40–65 kg CO₂/year saved (~1 LPG cylinder/yr)',
      co2KgPerYear: 52,
      disclaimer:
        'Illustrative estimate for regular home cooking; varies with family size and cooking style.',
    },
    difficulty: 'Easy',
    estimatedCost: '₹0 (using existing cookware)',
    feasibilityScore: 96,
    impactScore: 74,
    evidenceLevel: 'High',
    actionSteps: [
      'Soak rice, dals, and beans for 20–30 minutes before cooking.',
      'Keep lids on pots and lower the flame once boiling starts.',
      'Check gas burner flames regularly—blue flame means efficient combustion.',
    ],
    sourceIds: ['un-sdgs', 'cea-india'],
    tags: ['food', 'kitchen', 'lpg', 'zero-cost'],
  },
];
