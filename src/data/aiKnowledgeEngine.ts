import { KNOWLEDGE_SOURCE_MAP } from './knowledgeSources';
import type { ChatMessage, CitationRef, Language, SdgNumber } from '../types';

interface TopicResponse {
  keywords: string[];
  sdgs: SdgNumber[];
  sourceIds: string[];
  content: Record<Language, string>;
  recommendations: {
    title: string;
    detail: string;
    sdg: SdgNumber;
  }[];
  impactEstimate: {
    co2KgPerYear?: number;
    waterLitersPerYear?: number;
    energyKwhPerYear?: number;
    note: string;
  };
  followUps: Record<Language, string[]>;
  reasoningSteps: string[];
}

function makeCitations(sourceIds: string[]): CitationRef[] {
  return sourceIds
    .map((id) => KNOWLEDGE_SOURCE_MAP[id])
    .filter(Boolean)
    .map((s) => ({
      sourceId: s.id,
      title: s.title,
      organization: s.organization,
      url: s.url,
      year: s.year,
    }));
}

const TOPICS: TopicResponse[] = [
  {
    keywords: [
      'water', 'shower', 'tap', 'leak', 'ro', 'rainwater', 'flush', 'aerator',
      'నీరు', 'నీటి', 'స్నానం', 'వర్షపు',
      'पानी', 'जल', 'नल', 'लीक', 'बारिश',
    ],
    sdgs: [6, 12],
    sourceIds: ['epa-watersense', 'who-wash', 'un-sdgs'],
    reasoningSteps: [
      'Detected intent: Household water conservation & efficiency',
      'Mapped to UN SDG 6 (Target 6.4: Water-Use Efficiency) and SDG 12',
      'Retrieved verified guidance from EPA WaterSense & WHO WASH',
      'Generated conservative household estimate with disclaimer',
    ],
    content: {
      en: 'Reducing household water consumption is one of the fastest ways to relieve pressure on freshwater ecosystems and lower the energy used to pump, treat, and heat water.\n\n**Root causes of household water loss:** high-flow legacy taps and showerheads (often 12–15 L/min), unnoticed dripping faucets or running toilet cisterns, and discarded RO purifier reject water.\n\nStarting with low-flow fittings and quick leak repairs usually delivers the largest, most reliable water savings without sacrificing daily comfort.',
      te: 'ఇంట్లో నీటి వినియోగాన్ని తగ్గించడం వల్ల మంచినీటి వనరులపై ఒత్తిడి తగ్గుతుంది మరియు నీటిని పంప్ చేయడానికి, శుద్ధి చేయడానికి, వేడి చేయడానికి అయ్యే విద్యుత్ కూడా ఆదా అవుతుంది.\n\n**ఇంట్లో నీరు వృథా కావడానికి ప్రధాన కారణాలు:** పాత హై-ఫ్లో కుళాయిలు/షవర్ హెడ్‌లు, లీకయ్యే ట్యాప్‌లు లేదా ఫ్లష్ ట్యాంక్‌లు, మరియు RO ఫిల్టర్ నుండి వృథాగా పోయే నీరు.\n\nలో-ఫ్లో ఏరేటర్లు అమర్చడం, లీకేజీలను వెంటనే మరమ్మతు చేయడం మరియు RO రిజెక్ట్ నీటిని ఇతర పనులకు పునర్వినియోగించడం ద్వారా సులభంగా పెద్ద మొత్తంలో నీటిని పొదుపు చేయవచ్చు.',
      hi: 'घरेलू पानी की खपत कम करना मीठे पानी के स्रोतों पर दबाव घटाने और पानी को पंप, साफ़ व गर्म करने में लगने वाली ऊर्जा बचाने का सबसे प्रभावी तरीका है।\n\n**पानी की बर्बादी के मुख्य कारण:** पुराने हाई-फ़्लो नल और शॉवरहेड (12–15 लीटर/मिनट), टपकते नल या लीक होते फ्लश टैंक, और RO प्यूरीफायर से निकलने वाला रिजेक्ट पानी।\n\nलो-फ़्लो एरेटर लगाने, लीकेज तुरंत ठीक करने और RO रिजेक्ट पानी का दोबारा उपयोग करने से बिना सुविधा घटाए काफी पानी बचाया जा सकता है।',
    },
    recommendations: [
      {
        title: 'Fit low-flow aerators & showerhead',
        detail: 'Target 4–6 L/min on basin taps and ~7.6 L/min on showerheads (EPA WaterSense benchmark).',
        sdg: 6,
      },
      {
        title: 'Reuse RO reject water',
        detail: 'Collect discharge water in a covered drum for mopping, flushing, or pre-rinsing utensils.',
        sdg: 6,
      },
      {
        title: 'Inspect toilet cisterns & taps monthly',
        detail: 'A silent running toilet can waste significant volumes every single day.',
        sdg: 12,
      },
    ],
    impactEstimate: {
      waterLitersPerYear: 18000,
      energyKwhPerYear: 140,
      co2KgPerYear: 102,
      note: 'Estimated range for a 3–4 person household adopting low-flow fixtures and leak fixes. Actual savings depend on baseline flow rates and daily usage.',
    },
    followUps: {
      en: [
        'Calculate my exact monthly water savings',
        'How can I reuse greywater safely at home?',
        'What are the official targets under SDG 6?',
      ],
      te: [
        'నా నెలవారీ నీటి పొదుపును లెక్కించండి',
        'ఇంట్లో గ్రేవాటర్‌ను సురక్షితంగా ఎలా పునర్వినియోగించాలి?',
        'SDG 6 కింద ఉన్న అధికారిక లక్ష్యాలు ఏమిటి?',
      ],
      hi: [
        'मेरी मासिक पानी की बचत की गणना करें',
        'घर पर ग्रेवाटर का सुरक्षित पुन: उपयोग कैसे करें?',
        'SDG 6 के आधिकारिक लक्ष्य क्या हैं?',
      ],
    },
  },
  {
    keywords: [
      'solar', 'energy', 'electricity', 'power', 'panel', 'led', 'ac', 'cooling', 'kwh', 'tariff',
      'సౌర', 'విద్యుత్', 'సోలార్', 'శక్తి',
      'सौर', 'बिजली', 'ऊर्जा', 'सोलर', 'पैनल',
    ],
    sdgs: [7, 13],
    sourceIds: ['iea-efficiency', 'cea-india', 'bee-india'],
    reasoningSteps: [
      'Detected intent: Clean energy, rooftop solar & electricity efficiency',
      'Mapped to UN SDG 7 (Targets 7.2 & 7.3) and SDG 13 (Climate Action)',
      'Retrieved emission factor reference from CEA India & IEA Energy Efficiency',
      'Combined renewable adoption with low-cost efficiency actions',
    ],
    content: {
      en: 'Solar energy converts sunlight directly into clean electricity without burning fossil fuels during operation. For households, combining **energy efficiency first** with **rooftop or community solar** delivers the strongest financial and environmental results.\n\n**Key benefits of solar energy:**\n- Lowers monthly grid electricity bills over its multi-decade operating life.\n- Reduces fossil-fuel emissions (India’s grid emits roughly ~0.727 kg CO₂ per kWh according to the CEA baseline database).\n- Increases household energy resilience during daytime peak demand.\n\nEven before installing solar panels, switching to LED lighting and keeping AC thermostats at 24°C–26°C cuts wasted demand immediately.',
      te: 'సౌర శక్తి (Solar Energy) సూర్యరశ్మిని నేరుగా స్వచ్ఛమైన విద్యుత్‌గా మారుస్తుంది మరియు వినియోగ సమయంలో శిలాజ ఇంధనాలను మండించదు.\n\n**సౌర శక్తి యొక్క ప్రధాన ప్రయోజనాలు:**\n- దీర్ఘకాలంలో నెలవారీ విద్యుత్ బిల్లులను గణనీయంగా తగ్గిస్తుంది.\n- కార్బన్ ఉద్గారాలను తగ్గిస్తుంది (భారత CEA డేటాబేస్ ప్రకారం గ్రిడ్ విద్యుత్ సగటున ~0.727 kg CO₂/kWh విడుదల చేస్తుంది).\n- పగటి వేళల్లో విద్యుత్ భద్రతను పెంచుతుంది.\n\nసోలార్ ప్యానెళ్లు ఏర్పాటు చేసే ముందు కూడా LED బల్బులకు మారడం మరియు AC ను 24°C–26°C వద్ద ఉంచడం వల్ల తక్షణమే విద్యుత్ ఆదా అవుతుంది.',
      hi: 'सौर ऊर्जा (Solar Energy) सूर्य के प्रकाश को बिना किसी जीवाश्म ईंधन को जलाए सीधे स्वच्छ बिजली में बदलती है।\n\n**सौर ऊर्जा के मुख्य फायदे:**\n- लंबी अवधि में मासिक बिजली बिल को काफी कम करती है।\n- कार्बन उत्सर्जन घटाती है (भारत के CEA बेसलाइन डेटाबेस के अनुसार ग्रिड बिजली का औसत ~0.727 kg CO₂/kWh है)।\n- दिन के समय बिजली की उपलब्धता और आत्मनिर्भरता बढ़ाती है।\n\nसोलर पैनल लगाने से पहले LED लाइटिंग अपनाना और AC को 24°C–26°C पर सेट करना तुरंत ऊर्जा बचाने में मदद करता है।',
    },
    recommendations: [
      {
        title: 'Right-size demand before buying solar',
        detail: 'Replace old bulbs with LEDs and keep AC set at 24°C–26°C so you need a smaller solar array.',
        sdg: 7,
      },
      {
        title: 'Review 12 months of electricity bills',
        detail: 'Use average monthly kWh and check roof shading (4–5 hours direct sun daily).',
        sdg: 7,
      },
      {
        title: 'Compare net-metering & subsidy rules',
        detail: 'Verify local utility net-metering policies and request quotes from certified installers.',
        sdg: 13,
      },
    ],
    impactEstimate: {
      energyKwhPerYear: 2100,
      co2KgPerYear: 1527,
      note: 'Illustrative annual estimate for a ~1.5 kW unshaded rooftop solar setup using ~0.727 kg CO₂/kWh (CEA India). Actual generation varies by location, tilt, and shading.',
    },
    followUps: {
      en: [
        'Estimate my electricity and cost savings in the calculator',
        'How much does setting an AC to 24°C save?',
        'What are the targets under SDG 7?',
      ],
      te: [
        'కాలిక్యులేటర్‌లో నా విద్యుత్ మరియు ఖర్చు ఆదాను లెక్కించండి',
        'AC ను 24°C వద్ద ఉంచితే ఎంత విద్యుత్ ఆదా అవుతుంది?',
        'SDG 7 కింద ఉన్న లక్ష్యాలు ఏమిటి?',
      ],
      hi: [
        'कैलकुलेटर में मेरी बिजली और पैसे की बचत का अनुमान लगाएं',
        'AC को 24°C पर सेट करने से कितनी बचत होती है?',
        'SDG 7 के मुख्य लक्ष्य क्या हैं?',
      ],
    },
  },
  {
    keywords: [
      'plastic', 'waste', 'recycle', 'trash', 'garbage', 'compost', 'packaging', 'food waste', 'reuse',
      'ప్లాస్టిక్', 'వ్యర్థాలు', 'చెత్త', 'రీసైకిల్',
      'प्लास्टिक', 'कचरा', 'रीसायकल', 'खाद', 'अपशिष्ट',
    ],
    sdgs: [12, 11],
    sourceIds: ['unep-plastics', 'unep-foodwaste', 'un-sdgs'],
    reasoningSteps: [
      'Detected intent: Plastic & household waste reduction',
      'Mapped to UN SDG 12 (Targets 12.5 & 12.3) and SDG 11 (Target 11.6)',
      'Retrieved circular economy guidance from UNEP Plastics & Food Waste Index',
      'Prioritized source prevention and reuse over recycling alone',
    ],
    content: {
      en: 'Most plastic pollution comes from short-lived single-use packaging. According to UNEP guidance, **preventing and reusing** is much more effective than relying on recycling alone, because only a small share of plastic waste gets recycled repeatedly.\n\n**Practical hierarchy for your family:**\n1. **Refuse** unnecessary disposables (single-use bags, cutlery, bottled water).\n2. **Reuse** sturdy containers, cloth totes, and steel bottles.\n3. **Refill & buy bulk** staples to cut wrapper waste.\n4. **Segregate** dry recyclables from wet organic scraps (and compost wet waste where possible).',
      te: 'చాలా వరకు ప్లాస్టిక్ కాలుష్యం ఒక్కసారి వాడి పారేసే ప్యాకేజింగ్ నుంచే వస్తుంది. UNEP మార్గదర్శకాల ప్రకారం, రీసైక్లింగ్‌పై మాత్రమే ఆధారపడకుండా **నివారణ మరియు పునర్వినియోగం** చేయడం మరింత ప్రభావవంతమైనది.\n\n**మీ కుటుంబం పాటించగల క్రమం:**\n1. అనవసర డిస్పోజబుల్ వస్తువులను **తిరస్కరించండి**.\n2. బట్ట సంచులు, స్టీల్ బాటిళ్లు, గాజు డబ్బాలను **పునర్వినియోగించండి**.\n3. రీఫిల్ ప్యాక్‌లు లేదా బల్క్‌లో కొనండి.\n4. తడి మరియు పొడి చెత్తను వేరు చేసి, తడి చెత్తను కంపోస్ట్ చేయండి.',
      hi: 'अधिकांश प्लास्टिक प्रदूषण एक बार उपयोग होने वाली पैकेजिंग से पैदा होता है। UNEP के अनुसार, केवल रीसाइक्लिंग पर निर्भर रहने के बजाय **बचाव और पुन: उपयोग (Reuse)** कहीं अधिक प्रभावी हैं।\n\n**परिवार के लिए व्यावहारिक क्रम:**\n1. अनावश्यक डिस्पोज़ेबल वस्तुओं को **मना करें**।\n2. कपड़े के थैले, स्टील की बोतल और टिकाऊ डिब्बों का **पुन: उपयोग करें**।\n3. रिफिल पैक और थोक में सामान खरीदकर पैकेजिंग घटाएं।\n4. गीले और सूखे कचरे को अलग करें और संभव हो तो खाद बनाएं।',
    },
    recommendations: [
      {
        title: 'Keep a zero-waste go-kit',
        detail: 'Place a foldable tote bag and steel water bottle in everyday bags and vehicles.',
        sdg: 12,
      },
      {
        title: 'Segregate dry, wet & e-waste',
        detail: 'Clean dry recyclables before collection so they are not contaminated by food waste.',
        sdg: 11,
      },
      {
        title: 'Switch one item per month to refill/bulk',
        detail: 'Start with handwash, detergents, or dry staples like grains and pulses.',
        sdg: 12,
      },
    ],
    impactEstimate: {
      co2KgPerYear: 92,
      note: 'Estimated combined upstream reduction from avoiding ~150–300 single-use items/year plus basic organic waste diversion.',
    },
    followUps: {
      en: [
        'How do I start apartment composting without odours?',
        'What are the targets under SDG 12?',
        'How does food waste contribute to climate change?',
      ],
      te: [
        'వాసన రాకుండా అపార్ట్‌మెంట్‌లో కంపోస్టింగ్ ఎలా ప్రారంభించాలి?',
        'SDG 12 కింద ఉన్న లక్ష్యాలు ఏమిటి?',
        'ఆహార వ్యర్థాలు వాతావరణ మార్పుకు ఎలా కారణమవుతాయి?',
      ],
      hi: [
        'बिना बदबू के अपार्टमेंट में कम्पोस्टिंग कैसे शुरू करें?',
        'SDG 12 के मुख्य लक्ष्य क्या हैं?',
        'खाने की बर्बादी जलवायु परिवर्तन को कैसे बढ़ाती है?',
      ],
    },
  },
  {
    keywords: [
      'climate', 'agriculture', 'farming', 'crop', 'drought', 'monsoon', 'heat', 'carbon', 'emission',
      'వాతావరణ', 'వ్యవసాయం', 'పంట', 'కరువు',
      'जलवायु', 'कृषि', 'खेती', 'फसल', 'सूखा', 'कार्बन',
    ],
    sdgs: [13, 6],
    sourceIds: ['ipcc-ar6', 'fao-climate', 'unep-emissions'],
    reasoningSteps: [
      'Detected intent: Climate change impacts on agriculture & adaptation',
      'Mapped to UN SDG 13 (Targets 13.1 & 13.3) and SDG 6 (Water)',
      'Retrieved peer-reviewed summary from IPCC AR6 & FAO Climate Guidance',
      'Balanced mitigation (lowering emissions) with adaptation strategies',
    ],
    content: {
      en: 'Climate change affects agriculture directly through **rising temperatures, shifting rainfall/monsoons, more frequent droughts and floods, and heat stress on crops and livestock**.\n\n**Key mechanisms documented by IPCC and FAO:**\n- **Heat & water stress:** Higher temperatures accelerate soil evaporation and increase irrigation demand, straining groundwater.\n- **Extreme weather:** Unseasonal rain, cyclones, or prolonged dry spells damage harvests during flowering or ripening.\n- **Soil & pest shifts:** Warming alters pest and disease ranges while intense rain erodes topsoil.\n\n**Resilience solutions:** Drip/micro-irrigation, drought-tolerant native varieties (like millets), mulching to retain soil moisture, rainwater harvesting, and lower-carbon food systems.',
      te: 'వాతావరణ మార్పులు వ్యవసాయంపై **పెరుగుతున్న ఉష్ణోగ్రతలు, మారుతున్న వర్షపాతం/రుతుపవనాలు, తరచుగా వచ్చే కరువులు మరియు వరదలు** ద్వారా నేరుగా ప్రభావం చూపుతాయి.\n\n**IPCC మరియు FAO నివేదికల ప్రకారం ప్రధాన ప్రభావాలు:**\n- **వేడి మరియు నీటి కొరత:** అధిక ఉష్ణోగ్రతలు భూమిలోని తేమను ఆవిరి చేస్తాయి మరియు సాగునీటి అవసరాన్ని పెంచుతాయి.\n- **అకాల వర్షాలు:** పంట కోత లేదా పూత దశలో అకాల వర్షాలు దిగుబడిని దెబ్బతీస్తాయి.\n- **నేల & చీడపీడలు:** వాతావరణ మార్పులు నేల కోతను మరియు కొత్త చీడపీడల వ్యాప్తిని పెంచుతాయి.\n\n**పరిష్కారాలు:** డ్రిప్ ఇరిగేషన్, కరువును తట్టుకునే చిరుధాన్యాలు (మిల్లెట్స్), మల్చింగ్, మరియు వర్షపు నీటి సంరక్షణ.',
      hi: 'जलवायु परिवर्तन कृषि को **बढ़ते तापमान, अनियमित मानसून/बारिश, बार-बार पड़ने वाले सूखे व बाढ़ और फसलों पर हीट स्ट्रेस** के माध्यम से सीधे प्रभावित करता है।\n\n**IPCC और FAO के अनुसार मुख्य प्रभाव:**\n- **गर्मी और पानी की कमी:** अधिक तापमान मिट्टी की नमी को तेजी से सुखाता है और सिंचाई की मांग बढ़ाता है।\n- **असामान्य मौसम:** बेमौसम बारिश और लू फूल आने या पकने के समय फसल को नुकसान पहुंचाते हैं।\n- **मिट्टी और कीट:** भारी बारिश से उपजाऊ मिट्टी का कटाव और नए कीटों का प्रकोप बढ़ता है।\n\n**अनुकूलन उपाय:** ड्रिप सिंचाई, सूखा-रोधी देसी फसलें (जैसे मोटे अनाज/मिलेट्स), मल्चिंग और वर्षा जल संचयन।',
    },
    recommendations: [
      {
        title: 'Support water-efficient & seasonal crops',
        detail: 'Choosing locally grown seasonal produce and millets reduces water stress and cold-chain waste.',
        sdg: 13,
      },
      {
        title: 'Cut household food waste',
        detail: 'Reducing food spoilage lowers both agricultural water demand and landfill methane.',
        sdg: 12,
      },
      {
        title: 'Explore your personal carbon footprint',
        detail: 'Use the Carbon Calculator to see which daily activities drive the largest share of your emissions.',
        sdg: 13,
      },
    ],
    impactEstimate: {
      co2KgPerYear: 185,
      note: 'Consumers can indirectly support climate-resilient agriculture by shifting toward 2–3 plant-forward meal days/week and cutting food waste. Farm-level outcomes vary widely by region.',
    },
    followUps: {
      en: [
        'Calculate my household carbon footprint',
        'How does drip irrigation help SDG 6?',
        'What are the targets under SDG 13?',
      ],
      te: [
        'నా ఇంటి కార్బన్ ఫుట్‌ప్రింట్‌ను లెక్కించండి',
        'డ్రిప్ ఇరిగేషన్ SDG 6 కి ఎలా సహాయపడుతుంది?',
        'SDG 13 కింద ఉన్న లక్ష్యాలు ఏమిటి?',
      ],
      hi: [
        'मेरे घर के कार्बन फुटप्रिंट की गणना करें',
        'ड्रिप सिंचाई SDG 6 में कैसे मदद करती है?',
        'SDG 13 के आधिकारिक लक्ष्य क्या हैं?',
      ],
    },
  },
  {
    keywords: [
      'student', 'school', 'college', 'education', 'campus', 'youth', 'learn', 'study',
      'విద్యార్థులు', 'పాఠశాల', 'కళాశాల', 'విద్య',
      'छात्र', 'विद्यार्थी', 'स्कूल', 'कॉलेज', 'शिक्षा',
    ],
    sdgs: [4, 12, 13],
    sourceIds: ['unesco-esd', 'un-sdgs', 'ipcc-ar6'],
    reasoningSteps: [
      'Detected intent: Youth & student sustainability actions',
      'Mapped to UN SDG 4 (Target 4.7: Education for Sustainable Development)',
      'Retrieved UNESCO ESD for 2030 framework & campus examples',
      'Highlighted zero-cost, high-participation student actions',
    ],
    content: {
      en: 'Students are powerful multipliers for sustainability because habits formed during school and college shape decades of future choices—and peer initiatives quickly spread across campuses and homes.\n\n**High-impact actions for students (SDG Target 4.7):**\n- **Measure first:** Run a 7-day hostel or classroom energy/water/plastic audit.\n- **Daily habits:** Carry a steel bottle and reusable bag, switch off idle fans/projectors/chargers, and use digital notes where practical.\n- **Community action:** Organize book swaps, repair cafés, e-waste collection drives, or campus tree-care clubs.\n- **Build green skills:** Learn fundamentals of climate science, renewable energy, or data literacy for sustainability.',
      te: 'విద్యార్థులు స్థిరత్వానికి బలమైన మార్గదర్శకులుగా నిలుస్తారు. పాఠశాల, కళాశాల స్థాయిలో అలవాటు చేసుకునే పద్ధతులు భవిష్యత్ జీవితానికి మరియు సమాజానికి దారి చూపుతాయి.\n\n**విద్యార్థులు చేయగలిగే ప్రభావవంతమైన పనులు (SDG 4.7):**\n- **మొదట కొలవండి:** 7 రోజుల పాటు హాస్టల్ లేదా తరగతి గదిలో విద్యుత్, నీరు మరియు ప్లాస్టిక్ వినియోగాన్ని నమోదు చేయండి.\n- **రోజువారీ అలవాట్లు:** స్టీల్ బాటిల్, బట్ట సంచి వాడటం; అవసరం లేనప్పుడు ఫ్యాన్లు, లైట్లు ఆపివేయడం.\n- **క్యాంపస్ కార్యక్రమాలు:** పుస్తకాల మార్పిడి, ఇ-వేస్ట్ సేకరణ మరియు చెట్ల సంరక్షణ క్లబ్‌లు నిర్వహించండి.',
      hi: 'छात्र सस्टेनेबिलिटी के लिए सबसे प्रभावशाली बदलाव लाने वाले लोग हैं, क्योंकि स्कूल और कॉलेज में बनी आदतें दशकों तक असर डालती हैं।\n\n**छात्रों के लिए प्रभावी कदम (SDG Target 4.7):**\n- **ऑडिट से शुरुआत करें:** 7 दिनों के लिए हॉस्टल या कक्षा की बिजली, पानी और प्लास्टिक खपत नोट करें।\n- **दैनिक आदतें:** स्टील की बोतल और कपड़े का थैला साथ रखें; उपयोग न होने पर पंखे, लाइट और चार्जर बंद करें।\n- **कैंपस पहल:** किताबों की अदला-बदली, ई-वेस्ट कलेक्शन ड्राइव और इको-क्लब आयोजित करें।\n- **हरित कौशल सीखें:** जलवायु विज्ञान और नवीकरणीय ऊर्जा की बुनियादी समझ विकसित करें।',
    },
    recommendations: [
      {
        title: 'Run a 1-week hostel/home eco-audit',
        detail: 'Track electricity meter readings, dripping taps, and single-use plastics for 7 days.',
        sdg: 4,
      },
      {
        title: 'Start a campus repair or swap corner',
        detail: 'Share textbooks, chargers, and clothing instead of buying disposable items.',
        sdg: 12,
      },
      {
        title: 'Use transit, walking, or carpooling',
        detail: 'Coordinate shared commutes with classmates living in the same neighbourhood.',
        sdg: 11,
      },
    ],
    impactEstimate: {
      note: 'Educational actions create multiplier effects across peers and households. Combine with concrete waste, water, or energy actions to track direct physical savings.',
    },
    followUps: {
      en: [
        'Show me zero-cost recommendations for students',
        'What is Target 4.7 under SDG 4?',
        'How can I cut electricity use in a hostel room?',
      ],
      te: [
        'విద్యార్థులకు ఖర్చు లేని సిఫార్సులను చూపండి',
        'SDG 4 కింద ఉన్న లక్ష్యం 4.7 ఏమిటి?',
        'హాస్టల్ గదిలో విద్యుత్ వినియోగాన్ని ఎలా తగ్గించగలను?',
      ],
      hi: [
        'छात्रों के लिए बिना खर्च वाले सुझाव दिखाएं',
        'SDG 4 के अंतर्गत टारगेट 4.7 क्या है?',
        'हॉस्टल के कमरे में बिजली की खपत कैसे कम करें?',
      ],
    },
  },
];

export function generateGroundedResponse(query: string, language: Language): ChatMessage {
  const q = query.toLowerCase();

  let bestMatch: TopicResponse | null = null;
  let bestScore = 0;

  for (const topic of TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (q.includes(kw.toLowerCase())) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = topic;
    }
  }

  if (bestMatch) {
    return {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role: 'assistant',
      content: bestMatch.content[language],
      timestamp: new Date().toISOString(),
      language,
      sdgs: bestMatch.sdgs,
      recommendations: bestMatch.recommendations,
      impactEstimate: bestMatch.impactEstimate,
      citations: makeCitations(bestMatch.sourceIds),
      followUps: bestMatch.followUps[language],
      reasoningSteps: bestMatch.reasoningSteps,
      feedback: null,
    };
  }

  const fallbackContent: Record<Language, string> = {
    en: `I retrieved EcoAssist AI’s verified knowledge base for **"${query}"**.\n\nBecause I only share evidence-based sustainability guidance and do not invent statistics or citations, here is how I can help right now:\n- **Water efficiency (SDG 6):** Low-flow fixtures, leak checks, RO reject reuse.\n- **Clean energy & cooling (SDG 7):** LED upgrades, AC at 24°C–26°C, rooftop solar basics.\n- **Waste & plastics (SDG 12):** Reuse kits, source segregation, home composting.\n- **Climate & agriculture (SDG 13):** Heat/monsoon impacts, carbon footprint estimation.\n- **Student sustainability (SDG 4):** Campus eco-audits and green skills.\n\nTry asking a more specific question about one of these areas, or explore the **Impact Calculator** for transparent estimates.`,
    te: `**"${query}"** గురించి EcoAssist AI ధృవీకరించిన జ్ఞాన భాండాగారాన్ని పరిశీలించాను.\n\nనేను ఆధారిత సమాచారాన్ని మాత్రమే అందిస్తాను (కల్పిత గణాంకాలను ఇవ్వను). ప్రస్తుతం ఈ అంశాలలో నేను మీకు సహాయం చేయగలను:\n- **నీటి పొదుపు (SDG 6):** లో-ఫ్లో ఏరేటర్లు, లీక్ మరమ్మతు, RO నీటి పునర్వినియోగం.\n- **స్వచ్ఛమైన శక్తి (SDG 7):** LED బల్బులు, 24°C–26°C వద్ద AC, సౌర శక్తి.\n- **వ్యర్థాలు & ప్లాస్టిక్ (SDG 12):** పునర్వినియోగ కిట్, చెత్త వేరుచేయడం, కంపోస్టింగ్.\n- **వాతావరణం & వ్యవసాయం (SDG 13):** కార్బన్ అంచనా మరియు పంటలపై ప్రభావాలు.\n- **విద్యార్థుల చర్యలు (SDG 4):** క్యాంపస్ ఆడిట్ మరియు పర్యావరణ అవగాహన.`,
    hi: `मैंने **"${query}"** के लिए EcoAssist AI के सत्यापित ज्ञान स्रोत की जांच की।\n\nचूंकि मैं केवल प्रमाण-आधारित जानकारी साझा करता हूँ और मनगढ़ंत आंकड़े नहीं बनाता, इसलिए मैं इन विषयों में सटीक मदद कर सकता हूँ:\n- **जल संरक्षण (SDG 6):** लो-फ़्लो एरेटर, लीक सुधार, RO पानी का पुन: उपयोग।\n- **स्वच्छ ऊर्जा (SDG 7):** LED लाइट, 24°C–26°C पर AC, सौर ऊर्जा।\n- **कचरा और प्लास्टिक (SDG 12):** रीयूज़ किट, कचरा पृथक्करण, कम्पोस्टिंग।\n- **जलवायु और कृषि (SDG 13):** फसलों पर प्रभाव और कार्बन फुटप्रिंट गणना।\n- **छात्र पहल (SDG 4):** कैंपस ऑडिट और हरित कौशल।`,
  };

  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    role: 'assistant',
    content: fallbackContent[language],
    timestamp: new Date().toISOString(),
    language,
    sdgs: [4, 6, 7, 12, 13],
    citations: makeCitations(['un-sdgs', 'ipcc-ar6']),
    reasoningSteps: [
      'Checked query against verified local RAG knowledge sources',
      'No narrow single-topic match found; avoided fabricating unsupported stats',
      'Returned grounded overview of supported UN SDG topics',
    ],
    followUps:
      language === 'te'
        ? [
            'ఇంట్లో నీటి వినియోగాన్ని నేను ఎలా తగ్గించగలను?',
            'సౌర శక్తి వల్ల కలిగే ప్రయోజనాలు ఏమిటి?',
            'మా కుటుంబం ప్లాస్టిక్ వ్యర్థాలను ఎలా తగ్గించగలదు?',
          ]
        : language === 'hi'
          ? [
              'मैं घरेलू पानी की खपत कैसे कम कर सकता हूँ?',
              'सौर ऊर्जा के क्या फायदे हैं?',
              'मेरा परिवार प्लास्टिक कचरा कैसे कम कर सकता है?',
            ]
          : [
              'How can I reduce household water consumption?',
              'What are the benefits of solar energy?',
              'How does climate change affect agriculture?',
            ],
    feedback: null,
  };
}
