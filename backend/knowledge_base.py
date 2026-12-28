"""
Curated Sustainability Knowledge Base for EcoAssist AI (SustainTech Sprint 2K26 - Team T45).
Covers water conservation, electricity savings, waste management, recycling,
climate change, urban mobility, student sustainability, and official UN SDG 4, 6, 7, 11, 12, 13.
"""

KNOWLEDGE_DOCS = [
    {
        "id": "kb-water-conservation",
        "title": "Household Water Conservation & Efficiency (EPA WaterSense & WHO WASH)",
        "category": "Water Conservation",
        "organization": "U.S. EPA WaterSense / WHO",
        "year": 2024,
        "url": "https://www.epa.gov/watersense",
        "sdgs": [6, 12],
        "keywords": [
            "water", "save water", "shower", "showerhead", "tap", "faucet", "aerator",
            "leak", "toilet", "flush", "cistern", "ro", "reject water", "rainwater",
            "greywater", "conservation", "drinking water", "sanitation", "sdg 6",
            "నీరు", "నీటి", "వర్షపు", "స్నానం",
            "पानी", "जल", "नल", "लीक", "बारिश",
        ],
        "text": (
            "Household water conservation reduces stress on groundwater, rivers, and municipal "
            "treatment energy. Root causes of domestic water loss include legacy high-flow "
            "showerheads and taps (12-15 L/min), silent leaking toilet cisterns, dripping faucets, "
            "and discarded reverse-osmosis (RO) purifier reject water. "
            "Installing low-flow faucet aerators (4-6 L/min) and water-efficient showerheads "
            "(~7.6 L/min, EPA WaterSense standard) maintains pressure while cutting flow significantly. "
            "Fixing leaking taps and running toilets prevents continuous daily loss. "
            "Reusing RO reject water (typically 2-3 litres per litre of drinking water) for floor "
            "mopping, toilet flushing, or pre-rinsing utensils saves ~7,000-15,000 L/year per household. "
            "Rainwater harvesting barrels and smart garden watering at dawn/dusk further improve water efficiency."
        ),
        "recommendations": [
            {
                "title": "Install low-flow aerators & showerhead",
                "detail": "Target 4-6 L/min on basin taps and ~7.6 L/min on showerheads (EPA WaterSense).",
                "sdg": 6,
            },
            {
                "title": "Reuse RO purifier reject water",
                "detail": "Collect reject tubing into a covered drum for mopping, flushing, or cleaning.",
                "sdg": 6,
            },
            {
                "title": "Inspect taps & toilet cisterns monthly",
                "detail": "Repair drips and silent cistern leaks promptly to stop continuous waste.",
                "sdg": 12,
            },
        ],
        "impact_estimate": {
            "waterLitersPerYear": 18000,
            "energyKwhPerYear": 140,
            "co2KgPerYear": 102,
            "note": "Estimated range for a 3-4 person household. Actual savings vary by fixture flow and usage.",
        },
    },
    {
        "id": "kb-electricity-solar",
        "title": "Electricity Savings, Cooling Efficiency & Rooftop Solar (IEA, BEE & CEA India)",
        "category": "Clean Energy & Electricity",
        "organization": "IEA / BEE India / CEA India",
        "year": 2024,
        "url": "https://beeindia.gov.in/",
        "sdgs": [7, 13],
        "keywords": [
            "electricity", "energy", "power", "bill", "solar", "rooftop solar", "panel",
            "led", "bulb", "ac", "air conditioner", "cooling", "thermostat", "fan", "bldc",
            "appliance", "standby", "hostel", "kwh", "renewable", "clean energy", "sdg 7",
            "సౌర", "విద్యుత్", "సోలార్", "శక్తి",
            "सौर", "बिजली", "ऊर्जा", "सोलर", "पैनल",
        ],
        "text": (
            "Energy efficiency is the fastest and lowest-cost way to reduce electricity bills and "
            "power-sector carbon emissions. According to CEA India's CO2 Baseline Database (v20), "
            "India's grid emits approximately 0.727 kg CO2 per kWh on average. "
            "Practical electricity-saving actions include switching remaining incandescent/CFL bulbs "
            "to LEDs (using 75-85% less energy than incandescents), setting air conditioners to "
            "24C-26C paired with a ceiling fan (BEE India advises roughly ~6% savings per 1C increase), "
            "cleaning AC dust filters monthly, eliminating standby phantom loads by unplugging idle "
            "chargers/laptops/TVs, and using BLDC ceiling fans. "
            "In a student hostel, turning off lights/fans when leaving, maximizing daylight, unplugging "
            "idle chargers, and using cold-water washes cut daily demand immediately. "
            "For independent homes with unshaded roofs (4-5 hrs direct sun), rooftop solar PV generates "
            "clean daytime electricity and reduces long-term grid reliance."
        ),
        "recommendations": [
            {
                "title": "Set AC to 24C-26C & pair with fan",
                "detail": "Follow BEE India advisory (~6% less AC power per 1C warmer setting).",
                "sdg": 7,
            },
            {
                "title": "Switch to LED lighting & unplug idle loads",
                "detail": "Replace CFL/incandescent bulbs with LEDs and switch off chargers when idle.",
                "sdg": 7,
            },
            {
                "title": "Evaluate rooftop or community solar",
                "detail": "Check 12 months of kWh bills, roof shading, and state net-metering rules.",
                "sdg": 13,
            },
        ],
        "impact_estimate": {
            "energyKwhPerYear": 260,
            "co2KgPerYear": 189,
            "note": "Illustrative annual savings per AC unit or basic LED upgrade (CEA India ~0.727 kg CO2/kWh).",
        },
    },
    {
        "id": "kb-waste-recycling",
        "title": "Waste Management, Plastic Reduction & Composting (UNEP)",
        "category": "Waste & Recycling",
        "organization": "United Nations Environment Programme (UNEP)",
        "year": 2024,
        "url": "https://www.unep.org/plastic-pollution",
        "sdgs": [12, 11],
        "keywords": [
            "waste", "plastic", "recycle", "recycling", "reuse", "refill", "trash", "garbage",
            "compost", "composting", "food waste", "segregate", "segregation", "packaging",
            "single-use", "bag", "bottle", "e-waste", "landfill", "methane", "sdg 12",
            "ప్లాస్టిక్", "వ్యర్థాలు", "చెత్త", "రీసైకిల్",
            "प्लास्टिक", "कचरा", "रीसायकल", "खाद", "अपशिष्ट",
        ],
        "text": (
            "Most plastic waste comes from short-lived single-use packaging. UNEP's circular economy "
            "roadmap prioritizes waste prevention and reuse ahead of recycling, because only a small "
            "fraction of plastics can be recycled repeatedly. "
            "Effective household waste management follows a clear hierarchy: "
            "1) Refuse unnecessary disposables (single-use bags, cutlery, straws, bottled water); "
            "2) Reuse durable cloth totes, stainless steel bottles, and food containers; "
            "3) Refill and buy dry staples in bulk to reduce wrapper waste; "
            "4) Segregate waste at source into wet organic, dry recyclable, sanitary/hazardous, and e-waste. "
            "Composting vegetable peels and coffee grounds turns organic scraps into nutrient-rich soil "
            "and prevents methane emissions from landfills, supporting SDG Target 12.3 (halving food waste) "
            "and Target 12.5 (reducing waste generation)."
        ),
        "recommendations": [
            {
                "title": "Carry a reusable daily kit",
                "detail": "Keep a cloth bag and stainless steel bottle with you for errands and travel.",
                "sdg": 12,
            },
            {
                "title": "Segregate wet, dry & e-waste at source",
                "detail": "Rinse dry recyclables so paper/plastic stays clean for recovery.",
                "sdg": 11,
            },
            {
                "title": "Meal plan & compost kitchen scraps",
                "detail": "Cut food spoilage and convert organic peels into compost instead of landfill methane.",
                "sdg": 12,
            },
        ],
        "impact_estimate": {
            "co2KgPerYear": 92,
            "note": "Estimated upstream plastic avoidance plus basic household organic waste diversion.",
        },
    },
    {
        "id": "kb-climate-agriculture",
        "title": "Climate Change, Greenhouse Gases & Agriculture (IPCC AR6 & FAO)",
        "category": "Climate Action",
        "organization": "IPCC / FAO",
        "year": 2023,
        "url": "https://www.ipcc.ch/report/ar6/syr/",
        "sdgs": [13, 6],
        "keywords": [
            "climate", "climate change", "global warming", "carbon", "co2", "emission",
            "greenhouse", "agriculture", "farming", "crop", "drought", "flood", "monsoon",
            "heat", "heatwave", "soil", "irrigation", "drip", "millets", "adaptation", "sdg 13",
            "వాతావరణ", "వ్యవసాయం", "పంట", "కరువు",
            "जलवायु", "कृषि", "खेती", "फसल", "सूखा", "कार्बन",
        ],
        "text": (
            "According to the IPCC AR6 Synthesis Report, human activities—primarily greenhouse gas "
            "emissions from burning fossil fuels—have unequivocally caused global warming. "
            "Climate change directly affects agriculture through higher temperatures, erratic monsoons, "
            "more frequent droughts and floods, heat stress on crops and livestock, soil erosion, and "
            "shifting pest and disease ranges. Higher temperatures increase evaporation and irrigation "
            "demand, intensifying groundwater stress. "
            "FAO recommends climate-resilient practices such as drip/micro-irrigation, drought-tolerant "
            "native crops (such as millets), mulching to retain soil moisture, and rainwater harvesting. "
            "Individuals can mitigate emissions by saving electricity, cutting food waste, shifting toward "
            "more plant-forward meals several days per week, and using low-carbon transport."
        ),
        "recommendations": [
            {
                "title": "Adopt 2-3 plant-forward meal days/week",
                "detail": "Pulses, lentils, millets, and seasonal vegetables have lower water and carbon footprints.",
                "sdg": 13,
            },
            {
                "title": "Track your household carbon footprint",
                "detail": "Use the Impact Calculator to measure electricity, LPG, vehicle, and waste emissions.",
                "sdg": 13,
            },
            {
                "title": "Reduce food waste & support local crops",
                "detail": "Less spoiled food lowers agricultural water stress and landfill methane.",
                "sdg": 6,
            },
        ],
        "impact_estimate": {
            "co2KgPerYear": 185,
            "note": "Illustrative estimate from 2-3 plant-forward meal days/week; regional farm impacts vary.",
        },
    },
    {
        "id": "kb-sustainable-cities-mobility",
        "title": "Sustainable Cities, Air Quality & Low-Carbon Mobility (WHO & UNEP)",
        "category": "Sustainable Cities",
        "organization": "WHO / UNEP",
        "year": 2024,
        "url": "https://www.who.int/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health",
        "sdgs": [11, 13],
        "keywords": [
            "city", "cities", "urban", "air quality", "pollution", "pm2.5", "transport",
            "bus", "metro", "public transit", "cycle", "cycling", "walk", "carpool", "ev",
            "vehicle", "traffic", "trees", "green space", "heat island", "sdg 11",
            "నగరం", "రవాణా", "గాలి", "చెట్లు",
            "शहर", "परिवहन", "प्रदूषण", "मेट्रो", "साइकिल",
        ],
        "text": (
            "Cities account for a large share of global energy demand, waste, and air pollution, "
            "making urban habits high-leverage for SDG 11 (Sustainable Cities and Communities). "
            "Key levers include shifting short solo car or motorbike trips to walking, cycling, metro, "
            "or bus transit (Target 11.2), eliminating open waste burning to reduce PM2.5 particulate "
            "pollution (Target 11.6), carpooling for daily commutes, and planting native shade trees "
            "to expand green public spaces (Target 11.7) and cool urban heat islands."
        ),
        "recommendations": [
            {
                "title": "Shift 2-3 short trips/week to transit or walking",
                "detail": "Replace under-5 km solo drives with bus, metro, cycling, or walking.",
                "sdg": 11,
            },
            {
                "title": "Carpool for recurring commutes",
                "detail": "Coordinate shared rides with classmates or colleagues on the same route.",
                "sdg": 13,
            },
            {
                "title": "Never burn dry leaves or plastic waste",
                "detail": "Compost dry leaves and dispose of recyclables through authorized collection.",
                "sdg": 11,
            },
        ],
        "impact_estimate": {
            "co2KgPerYear": 210,
            "note": "Assumes shifting ~25-40 km/week from a solo petrol car to public transit, walking, or cycling.",
        },
    },
    {
        "id": "kb-education-students",
        "title": "Education for Sustainable Development & Student Actions (UNESCO ESD)",
        "category": "Quality Education",
        "organization": "UNESCO",
        "year": 2024,
        "url": "https://www.unesco.org/en/sustainable-development/education",
        "sdgs": [4, 12, 13],
        "keywords": [
            "student", "students", "school", "college", "campus", "education", "learn",
            "youth", "eco-club", "audit", "awareness", "teacher", "sdg 4", "target 4.7",
            "విద్యార్థులు", "పాఠశాల", "కళాశాల", "విద్య",
            "छात्र", "विद्यार्थी", "स्कूल", "कॉलेज", "शिक्षा",
        ],
        "text": (
            "UN SDG Target 4.7 calls for all learners to acquire the knowledge and skills needed "
            "to promote sustainable development and sustainable lifestyles. "
            "Students can make an immediate measurable difference through 7-day hostel or classroom "
            "energy/water/plastic audits, carrying steel water bottles and cloth totes, switching off "
            "idle fans/lights/projectors/chargers, organizing textbook swaps or repair cafes, running "
            "e-waste collection drives, and sharing verified sustainability tips with peers and family."
        ),
        "recommendations": [
            {
                "title": "Lead a 1-week hostel/campus eco-audit",
                "detail": "Track electricity meter readings, dripping taps, and single-use plastics for 7 days.",
                "sdg": 4,
            },
            {
                "title": "Start a book-swap or repair corner",
                "detail": "Reuse textbooks, chargers, and clothing instead of buying disposable replacements.",
                "sdg": 12,
            },
            {
                "title": "Share verified SDG awareness tips",
                "detail": "Run peer sessions grounded in UN, IPCC, and BEE/EPA guidance.",
                "sdg": 4,
            },
        ],
        "impact_estimate": {
            "note": "Educational actions multiply impact across peers and households when paired with tracked daily habits.",
        },
    },
    {
        "id": "kb-un-sdgs-overview",
        "title": "Official UN Sustainable Development Goals Reference (SDGs 4, 6, 7, 11, 12, 13)",
        "category": "Policy & SDGs",
        "organization": "UN DESA",
        "year": 2024,
        "url": "https://sdgs.un.org/goals",
        "sdgs": [4, 6, 7, 11, 12, 13],
        "keywords": [
            "sdg", "sdgs", "un", "united nations", "goal", "goals", "target", "targets",
            "sustainable development", "2030 agenda",
        ],
        "text": (
            "EcoAssist AI aligns environmental guidance with six official UN Sustainable Development Goals: "
            "SDG 4 (Quality Education — Target 4.7 Education for Sustainable Development); "
            "SDG 6 (Clean Water and Sanitation — Target 6.4 water-use efficiency and Target 6.3 wastewater reduction); "
            "SDG 7 (Affordable and Clean Energy — Target 7.2 renewable energy and Target 7.3 energy efficiency); "
            "SDG 11 (Sustainable Cities and Communities — Target 11.2 public transport and Target 11.6 air quality/waste); "
            "SDG 12 (Responsible Consumption and Production — Target 12.3 food waste and Target 12.5 waste reduction); "
            "SDG 13 (Climate Action — Target 13.1 resilience and Target 13.3 climate education & awareness)."
        ),
        "recommendations": [
            {
                "title": "Explore all 6 UN SDGs",
                "detail": "Open the SDG Explorer page to inspect official target codes and descriptions.",
                "sdg": 4,
            },
        ],
        "impact_estimate": {
            "note": "Use specific goals (water, energy, waste, mobility) to log measurable estimated savings.",
        },
    },
    {
        "id": "kb-rainwater-harvesting",
        "title": "Rainwater Harvesting & Groundwater Recharge (CGWB & UN-Water)",
        "category": "Water Conservation",
        "organization": "Central Ground Water Board (CGWB) / UN-Water",
        "year": 2024,
        "url": "https://cgwb.gov.in/",
        "sdgs": [6, 11, 13],
        "keywords": [
            "rainwater", "harvesting", "groundwater", "recharge", "borewell", "aquifer",
            "monsoon", "roof water", "storage tank", "flood", "runoff", "water table",
            "వర్షపు నీరు", "భూగర్భ జలం", "బోరు",
            "वर्षा जल", "भूजल", "रिचार्ज", "बोरवेल",
        ],
        "text": (
            "Rooftop rainwater harvesting collects clean monsoon runoff from building roofs, filters "
            "it through sand/gravel/charcoal chambers, and directs it either into storage tanks for "
            "non-potable use or into recharge pits to replenish declining groundwater aquifers. "
            "According to CGWB India guidance, even a 100 sq.m roof receiving 800 mm of annual rainfall "
            "can capture roughly ~60,000-64,000 litres per year (accounting for ~0.8 runoff coefficient). "
            "Key benefits include reduced urban flash-flood runoff, lower tanker-water expenses during "
            "summer, and healthier borewell water levels. First-flush diverters keep initial dust and "
            "leaves out of storage or recharge chambers."
        ),
        "recommendations": [
            {
                "title": "Install a rooftop first-flush diverter",
                "detail": "Discard the first 5-10 minutes of monsoon rain before storing or recharging water.",
                "sdg": 6,
            },
            {
                "title": "Maintain an annual pre-monsoon filter clean",
                "detail": "Clear roof gutters, mesh screens, and gravel/sand recharge beds before June.",
                "sdg": 6,
            },
            {
                "title": "Build a recharge pit for open plots",
                "detail": "Direct overflow roof water into a perforated recharge pit to lift local water tables.",
                "sdg": 11,
            },
        ],
        "impact_estimate": {
            "waterLitersPerYear": 60000,
            "note": "Illustrative annual capture potential for a 100 sq.m roof with ~800 mm rainfall (0.8 runoff factor). Varies by local rainfall.",
        },
    },
    {
        "id": "kb-ewaste-circular",
        "title": "E-Waste Recycling & Responsible Electronics Disposal (UNEP & CPCB)",
        "category": "Waste & Recycling",
        "organization": "UNEP / CPCB India",
        "year": 2024,
        "url": "https://www.who.int/news-room/fact-sheets/detail/electronic-waste-(e-waste)",
        "sdgs": [12, 11],
        "keywords": [
            "e-waste", "ewaste", "electronic", "electronics", "battery", "batteries",
            "phone", "laptop", "charger", "pcb", "recycling center", "repair", "gadget",
            "ఇ-వేస్ట్", "బ్యాటరీ", "ఎలక్ట్రానిక్", "మరమ్మతు",
            "ई-कचरा", "बैटरी", "इलेक्ट्रॉनिक", "मोबाइल", "लैपटॉप",
        ],
        "text": (
            "Electronic waste (e-waste) includes discarded phones, chargers, laptops, batteries, "
            "LED/CFL bulbs, and household appliances. Informal burning or landfilling releases toxic "
            "substances like lead, mercury, and cadmium into soil and groundwater while losing valuable "
            "recoverable metals such as copper, gold, and lithium. "
            "Safe circular steps are: 1) Repair and upgrade devices (battery/RAM/screen) to extend "
            "lifespan; 2) Donate or resell working electronics; 3) Factory-reset devices to protect "
            "personal data; 4) Hand over dead batteries and gadgets strictly to authorized e-waste "
            "collection centres or manufacturer take-back programs."
        ),
        "recommendations": [
            {
                "title": "Repair before replacing electronics",
                "detail": "Replacing a worn battery or charger extends phone/laptop life by 2-3 years.",
                "sdg": 12,
            },
            {
                "title": "Drop off e-waste at authorized centres",
                "detail": "Never throw lithium batteries or old chargers into regular household wet/dry bins.",
                "sdg": 11,
            },
            {
                "title": "Organize a campus e-waste drive",
                "detail": "Collect old cables, earphones, and dead batteries for certified recyclers.",
                "sdg": 4,
            },
        ],
        "impact_estimate": {
            "co2KgPerYear": 45,
            "note": "Illustrative avoided manufacturing emissions from extending one device's usable life by 1-2 years.",
        },
    },
    {
        "id": "kb-biodiversity-urban-trees",
        "title": "Native Trees, Biodiversity & Urban Heat Island Cooling (UNEP & UN-Habitat)",
        "category": "Sustainable Cities",
        "organization": "UNEP / UN-Habitat",
        "year": 2024,
        "url": "https://www.unep.org/explore-topics/ecosystems-and-biodiversity",
        "sdgs": [11, 13],
        "keywords": [
            "tree", "trees", "plant", "planting", "biodiversity", "native", "shade",
            "heat island", "cool roof", "garden", "terrace garden", "green", "park",
            "pollinator", "bees", "birds", "forest",
            "చెట్లు", "మొక్కలు", "తోట", "నీడ", "పచ్చదనం",
            "पेड़", "पौधे", "हरियाली", "छत", "पक्षी", "जैव विविधता",
        ],
        "text": (
            "Urban heat islands make cities several degrees warmer than surrounding rural areas because "
            "asphalt and dark concrete absorb solar radiation. Planting native shade trees (like neem, "
            "pongamia, jamun, or local flowering species), adopting reflective cool roofs (high-albedo "
            "white lime wash or cool paint), and maintaining balcony/terrace gardens lower ambient "
            "temperatures, cut indoor cooling electricity demand, absorb fine dust, and support urban "
            "pollinators and birds. Native trees require far less irrigation than exotic ornamental lawns."
        ),
        "recommendations": [
            {
                "title": "Plant & care for native shade trees",
                "detail": "Native species survive local summers with minimal watering once established.",
                "sdg": 11,
            },
            {
                "title": "Apply reflective white cool-roof coating",
                "detail": "Cuts peak summer roof heat transfer and eases air conditioner load.",
                "sdg": 7,
            },
            {
                "title": "Grow kitchen herbs & pollinator plants",
                "detail": "Even small balcony pots support bees, butterflies, and homegrown food.",
                "sdg": 13,
            },
        ],
        "impact_estimate": {
            "energyKwhPerYear": 220,
            "co2KgPerYear": 160,
            "note": "Illustrative cooling electricity savings from shading/cool-roof treatment on a top-floor room.",
        },
    },
    {
        "id": "kb-passive-cooling-bldc",
        "title": "Passive Cooling, BLDC Fans & 5-Star Efficient Appliances (BEE India)",
        "category": "Clean Energy & Electricity",
        "organization": "Bureau of Energy Efficiency (BEE), India",
        "year": 2024,
        "url": "https://beeindia.gov.in/",
        "sdgs": [7, 13],
        "keywords": [
            "bldc", "ceiling fan", "fridge", "refrigerator", "washing machine", "star rating",
            "5-star", "inverter ac", "passive cooling", "curtains", "ventilation", "insulation",
            "geyser", "heater", "standby",
            "ఫ్యాన్", "ఫ్రిజ్", "ఏసీ", "గీజర్", "విద్యుత్ ఆదా",
            "पंखा", "फ्रिज", "गीज़र", "इन्वर्टर", "फाइव स्टार",
        ],
        "text": (
            "Choosing high-efficiency appliances cuts recurring household power bills for a decade. "
            "BLDC (Brushless Direct Current) ceiling fans use ~28-35W compared to ~70-75W for legacy "
            "induction fans, saving roughly ~50-60% of fan electricity. 5-star inverter ACs and "
            "refrigerators reduce compressor cycling losses significantly. "
            "Free passive cooling habits—cross-ventilating early mornings and late evenings, closing "
            "west-facing curtains/blinds from 12 PM to 4 PM, and setting refrigerator thermostats to "
            "3C-5C (freezer at -18C)—deliver immediate demand reduction."
        ),
        "recommendations": [
            {
                "title": "Upgrade heavily used fans to BLDC",
                "detail": "Priority replacement for bedroom and living room fans running 10+ hrs/day.",
                "sdg": 7,
            },
            {
                "title": "Use cross-ventilation & afternoon shading",
                "detail": "Draw curtains on sun-facing windows before peak afternoon heat builds up.",
                "sdg": 13,
            },
            {
                "title": "Check fridge coil dust & thermostat",
                "detail": "Keep fridge at 3C-5C and leave a small air gap behind the back coils.",
                "sdg": 7,
            },
        ],
        "impact_estimate": {
            "energyKwhPerYear": 195,
            "co2KgPerYear": 142,
            "note": "Estimated savings from upgrading 2 legacy fans running ~10 hrs/day to BLDC fans.",
        },
    },
    {
        "id": "kb-sustainable-fashion-repair",
        "title": "Sustainable Clothing, Textile Reuse & Mindful Consumption (UNEP)",
        "category": "Waste & Recycling",
        "organization": "UNEP / Ellen MacArthur Foundation",
        "year": 2024,
        "url": "https://www.unep.org/news-and-stories/story/environmental-costs-fast-fashion",
        "sdgs": [12, 6, 13],
        "keywords": [
            "fashion", "clothes", "clothing", "textile", "fabric", "fast fashion", "laundry",
            "cold wash", "air dry", "dryer", "cotton", "donate", "thrift", "repair",
            "బట్టలు", "దుస్తులు", "ఉతకడం",
            "कपड़े", "फैशन", "धुलाई", "दान",
        ],
        "text": (
            "The textile and fast-fashion sector consumes massive volumes of freshwater for dyeing "
            "and cotton production and generates high microplastic shedding from synthetic fabrics. "
            "Extending the active life of clothing by repairing small tears, buying durable natural or "
            "second-hand garments, donating wearable clothes, washing laundry in cold water, and "
            "air-drying instead of tumble-drying directly lowers water, energy, and waste impacts."
        ),
        "recommendations": [
            {
                "title": "Mend, swap & buy durable clothes",
                "detail": "Repair buttons/seams and choose timeless garments over disposable trends.",
                "sdg": 12,
            },
            {
                "title": "Wash full loads in cold water & air dry",
                "detail": "Skips water-heating electricity and reduces fabric wear and microfibre loss.",
                "sdg": 7,
            },
            {
                "title": "Donate wearable textiles locally",
                "detail": "Keep clean, reusable garments out of mixed municipal landfills.",
                "sdg": 12,
            },
        ],
        "impact_estimate": {
            "co2KgPerYear": 75,
            "waterLitersPerYear": 6500,
            "note": "Illustrative savings from buying fewer new garments/year and cold-water air-dry laundry.",
        },
    },
    {
        "id": "kb-ev-clean-mobility",
        "title": "Electric Vehicles, Two-Wheelers & Clean Commuting (IEA & NITI Aayog)",
        "category": "Sustainable Cities",
        "organization": "IEA / NITI Aayog",
        "year": 2024,
        "url": "https://www.iea.org/reports/global-ev-outlook-2024",
        "sdgs": [7, 11, 13],
        "keywords": [
            "ev", "electric vehicle", "electric bike", "scooter", "e-scooter", "charging",
            "petrol", "diesel", "mileage", "tyre pressure", "fuel", "commute", "hybrid",
            "ఎలక్ట్రిక్ వాహనం", "పెట్రోల్", "స్కూటర్", "ఇంధనం",
            "इलेक्ट्रिक वाहन", "ईवी", "पेट्रोल", "स्कूटर", "माइलेज",
        ],
        "text": (
            "Electric two-wheelers, auto-rickshaws, and cars eliminate tailpipe exhaust (PM2.5 and NOx) "
            "and deliver far higher drivetrain efficiency than internal combustion engines—especially "
            "when paired with daytime rooftop solar or a cleaner power grid. "
            "For existing petrol/diesel vehicles, simple eco-driving habits reduce fuel waste: "
            "maintaining correct tyre pressure, avoiding sudden acceleration/braking, turning off the "
            "engine at long traffic signals, and combining small errands into one trip."
        ),
        "recommendations": [
            {
                "title": "Maintain proper tyre pressure monthly",
                "detail": "Under-inflated tyres raise rolling resistance and waste petrol/diesel.",
                "sdg": 11,
            },
            {
                "title": "Turn off engine at long signals",
                "detail": "Idle engines burn fuel and worsen urban air quality with zero distance gained.",
                "sdg": 11,
            },
            {
                "title": "Compare electric 2W/bus for daily commutes",
                "detail": "Lower running cost per km and zero local tailpipe emissions in crowded streets.",
                "sdg": 7,
            },
        ],
        "impact_estimate": {
            "co2KgPerYear": 340,
            "note": "Illustrative savings switching a ~20 km/day petrol scooter commute to an electric 2-wheeler charged on grid power.",
        },
    },
    {
        "id": "kb-soil-millets-organic",
        "title": "Soil Health, Organic Farming & Drought-Resilient Millets (FAO)",
        "category": "Climate Action",
        "organization": "FAO / UN",
        "year": 2024,
        "url": "https://www.fao.org/soils-portal/en/",
        "sdgs": [6, 12, 13],
        "keywords": [
            "soil", "organic", "farming", "farmer", "millet", "millets", "ragi", "jowar",
            "bajra", "fertilizer", "pesticide", "mulch", "mulching", "drip irrigation",
            "compost", "biofertilizer", "kitchen garden",
            "నేల", "సేంద్రీయ", "చిరుధాన్యాలు", "రాగులు", "జొన్నలు", "రైతు",
            "मिट्टी", "जैविक", "मोटे अनाज", "मिलेट्स", "किसान", "ड्रिप",
        ],
        "text": (
            "Healthy soil stores organic carbon, absorbs monsoon rainwater, and reduces erosion. "
            "Sustainable agriculture combines drip/micro-irrigation (saving significant water compared "
            "to flood irrigation), organic mulching to curb evaporation, reduced chemical fertilizer "
            "runoff, and cultivating climate-resilient millets (ragi/finger millet, jowar/sorghum, "
            "bajra/pearl millet) that thrive with far less water and tolerate heat stress better than "
            "water-intensive crops."
        ),
        "recommendations": [
            {
                "title": "Include local millets 2-3 times/week",
                "detail": "Ragi, jowar, and bajra support water-resilient, low-input regional farming.",
                "sdg": 12,
            },
            {
                "title": "Use mulch & compost in gardens/farms",
                "detail": "Dry-leaf mulch locks in soil moisture and feeds beneficial soil microbes.",
                "sdg": 13,
            },
            {
                "title": "Prefer drip watering over hose flooding",
                "detail": "Delivers water directly to plant roots with minimal evaporation loss.",
                "sdg": 6,
            },
        ],
        "impact_estimate": {
            "waterLitersPerYear": 12000,
            "note": "Illustrative water savings comparing drip/mulch irrigation vs open hose watering for a small home garden.",
        },
    },
    {
        "id": "kb-indoor-air-clean-cooking",
        "title": "Clean Cooking & Indoor Air Quality (WHO & IEA)",
        "category": "Clean Energy & Electricity",
        "organization": "WHO / IEA",
        "year": 2024,
        "url": "https://www.who.int/news-room/fact-sheets/detail/household-air-pollution-and-health",
        "sdgs": [7, 11, 13],
        "keywords": [
            "cooking", "kitchen", "lpg", "induction", "smoke", "indoor air", "ventilation",
            "pressure cooker", "lid", "gas", "biomass", "firewood",
            "వంట", "గ్యాస్", "పొగ", "కుక్కర్", "గాలి నాణ్యత",
            "रसोई", "खाना", "एलपीजी", "धुआं", "प्रेशर कुकर", "वेंटिलेशन",
        ],
        "text": (
            "WHO reports that household air pollution from solid fuels (firewood, charcoal, crop "
            "residues) poses serious respiratory health risks and contributes to black-carbon warming. "
            "Clean cooking options such as LPG, electric induction stoves (especially paired with "
            "solar), and biogas drastically cut indoor smoke. Simple kitchen habits—using a pressure "
            "cooker, covering pots with lids, soaking pulses before cooking, and running kitchen "
            "ventilation/exhaust—cut cooking fuel use and improve indoor air quality."
        ),
        "recommendations": [
            {
                "title": "Use pressure cookers & pot lids",
                "detail": "Traps heat and steam so staples and lentils cook faster with less LPG.",
                "sdg": 7,
            },
            {
                "title": "Soak dals & grains before cooking",
                "detail": "Pre-soaking shortens boiling time and lowers daily cooking gas demand.",
                "sdg": 12,
            },
            {
                "title": "Keep kitchen well-ventilated",
                "detail": "Use a chimney, exhaust fan, or cross-breeze window while cooking.",
                "sdg": 11,
            },
        ],
        "impact_estimate": {
            "co2KgPerYear": 52,
            "note": "Illustrative savings from efficient lid/pressure-cooker habits cutting ~1 LPG cylinder per year.",
        },
    },
]
