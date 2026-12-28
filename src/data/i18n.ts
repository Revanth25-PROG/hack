import type { Language, PageId } from '../types';

export const LANGUAGE_OPTIONS: { code: Language; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
];

export const UI_COPY: Record<
  Language,
  {
    tagline: string;
    greetingMorning: string;
    greetingSubtitle: string;
    newConversation: string;
    searchPlaceholder: string;
    nav: Record<PageId, string>;
    suggestedQuestions: string[];
    chatPlaceholder: string;
    send: string;
    clearChat: string;
  }
> = {
  en: {
    tagline: 'Environmental Intelligence',
    greetingMorning: 'Good morning',
    greetingSubtitle: 'Make your everyday actions more sustainable.',
    newConversation: 'New Conversation',
    searchPlaceholder: 'Search SDGs, actions, sources...',
    nav: {
      overview: 'Overview',
      assistant: 'AI Assistant',
      sdgs: 'SDG Explorer',
      recommendations: 'Recommendations',
      calculator: 'Impact Calculator',
      sustainability: 'My Sustainability',
      history: 'Conversation History',
      sources: 'Knowledge Sources',
      settings: 'Settings',
    },
    suggestedQuestions: [
      'How can I reduce household water consumption?',
      'What are the benefits of solar energy?',
      'How can my family reduce plastic waste?',
      'How does climate change affect agriculture?',
      'What can students do to support sustainability?',
    ],
    chatPlaceholder:
      'Ask about water saving, solar energy, plastic waste, climate impacts, or UN SDGs...',
    send: 'Send',
    clearChat: 'Clear conversation',
  },
  te: {
    tagline: 'పర్యావరణ మేధస్సు వేదిక',
    greetingMorning: 'శుభోదయం',
    greetingSubtitle: 'మీ రోజువారీ పనులను మరింత స్థిరమైనవిగా చేయండి.',
    newConversation: 'కొత్త సంభాషణ',
    searchPlaceholder: 'SDGలు, చర్యలు, మూలాలను వెతకండి...',
    nav: {
      overview: 'అవలోకనం',
      assistant: 'AI సహాయకుడు',
      sdgs: 'SDG అన్వేషణ',
      recommendations: 'సిఫార్సులు',
      calculator: 'ప్రభావ కాలిక్యులేటర్',
      sustainability: 'నా స్థిరత్వ ప్రయాణం',
      history: 'సంభాషణల చరిత్ర',
      sources: 'జ్ఞాన మూలాలు',
      settings: 'సెట్టింగ్‌లు',
    },
    suggestedQuestions: [
      'ఇంట్లో నీటి వినియోగాన్ని నేను ఎలా తగ్గించగలను?',
      'సౌర శక్తి వల్ల కలిగే ప్రయోజనాలు ఏమిటి?',
      'మా కుటుంబం ప్లాస్టిక్ వ్యర్థాలను ఎలా తగ్గించగలదు?',
      'వాతావరణ మార్పులు వ్యవసాయాన్ని ఎలా ప్రభావితం చేస్తాయి?',
      'స్థిరత్వం కోసం విద్యార్థులు ఏమి చేయగలరు?',
    ],
    chatPlaceholder:
      'నీటి పొదుపు, సౌర శక్తి, ప్లాస్టిక్ వ్యర్థాలు లేదా UN SDGల గురించి అడగండి...',
    send: 'పంపండి',
    clearChat: 'సంభాషణను క్లియర్ చేయండి',
  },
  hi: {
    tagline: 'पर्यावरण बुद्धिमत्ता मंच',
    greetingMorning: 'सुप्रभात',
    greetingSubtitle: 'अपने रोज़मर्रा के कार्यों को अधिक टिकाऊ बनाएं।',
    newConversation: 'नई बातचीत',
    searchPlaceholder: 'SDG, सुझाव और स्रोत खोजें...',
    nav: {
      overview: 'अवलोकन',
      assistant: 'AI सहायक',
      sdgs: 'SDG एक्सप्लोरर',
      recommendations: 'सुझाव',
      calculator: 'प्रभाव कैलकुलेटर',
      sustainability: 'मेरी सस्टेनेबिलिटी',
      history: 'बातचीत का इतिहास',
      sources: 'ज्ञान स्रोत',
      settings: 'सेटिंग्स',
    },
    suggestedQuestions: [
      'मैं घरेलू पानी की खपत कैसे कम कर सकता हूँ?',
      'सौर ऊर्जा के क्या फायदे हैं?',
      'मेरा परिवार प्लास्टिक कचरा कैसे कम कर सकता है?',
      'जलवायु परिवर्तन कृषि को कैसे प्रभावित करता है?',
      'छात्र सस्टेनेबिलिटी के लिए क्या कर सकते हैं?',
    ],
    chatPlaceholder:
      'जल संरक्षण, सौर ऊर्जा, प्लास्टिक कचरा, जलवायु प्रभाव या UN SDGs के बारे में पूछें...',
    send: 'भेजें',
    clearChat: 'बातचीत साफ करें',
  },
};
