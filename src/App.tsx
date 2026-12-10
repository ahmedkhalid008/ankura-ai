import React, { useState, useEffect } from 'react';

import {
  Mic,
  Camera,
  CloudRain,
  Calendar,
  MapPin,
  ShieldCheck,
  AlertTriangle,
  Send,
  Volume2,
  CheckCircle2,
  User,
  Home,
  Sparkles,
  ArrowRight,
  Droplets,
  Wind,
  Sun,
  Layers,
  PlaySquare,
  Store,
  Satellite,
  Wallet,
  Calculator,
  Radar,
  PhoneCall,
  Search,
  PlusCircle,
  Tractor
} from 'lucide-react';

type Tab =
  | 'dashboard'
  | 'assistant'
  | 'doctor'
  | 'agritube'
  | 'bazar'
  | 'satellite'
  | 'khata'
  | 'fertilizer'
  | 'radar'
  | 'planner'
  | 'weather';

interface FarmerProfile {
  name: string;
  district: string;
  landSize: string;
  bighaCount: number;
  soilType: string;
  primaryCrop: string;
}

interface ExpenseEntry {
  id: number;
  title: string;
  category: string;
  amount: number;
  date: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [showProfileModal, setShowProfileModal] = useState(false);

  const [profile, setProfile] = useState<FarmerProfile>({
    name: 'আব্দুল করিম',
    district: 'গাজীপুর (AEZ-28)',
    landSize: '২ বিঘা (৬৬ শতাংশ)',
    bighaCount: 2,
    soilType: 'দোআঁশ মাটি (Loam)',
    primaryCrop: 'বোরো ধান (BRRI dhan89)'
  });

  // 1. AI Assistant State
  const [chatInput, setChatInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: `আসসালামু আলাইকুম ${profile.name} ভাই! ${profile.district} অঞ্চলের ${profile.soilType}-তে আপনার ফসলের যেকোনো সমস্যা বা পরামর্শের জন্য প্রশ্ন করুন।`,
      source: 'BARC & DAE Knowledge Base'
    }
  ]);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].sender === 'ai') {
        return [
          {
            sender: 'ai',
            text: `আসসালামু আলাইকুম ${profile.name} ভাই! ${profile.district} অঞ্চলের ${profile.soilType}-তে আপনার ফসলের যেকোনো সমস্যা বা পরামর্শের জন্য প্রশ্ন করুন।`,
            source: 'BARC & DAE Knowledge Base'
          }
        ];
      }
      return prev;
    });
  }, [profile.name, profile.district, profile.soilType]);

  // 2. Crop Doctor State
  const [selectedSample, setSelectedSample] = useState<'rice' | 'tomato' | 'potato' | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<null | {
    crop: string;
    disease: string;
    confidence: number;
    severity: string;
    organic: string;
    chemical: string;
    source: string;
    lowConfidence?: boolean;
  }>(null);

  // 3. AgriTube State (Agriculture-Only Video Filter)
  const [tubeSearch, setTubeSearch] = useState('ধান চাষ ও রোগ দমন');
  const [tubeCategory, setTubeCategory] = useState<'all' | 'disease' | 'fertilizer' | 'modern'>('all');
  const [tubeError, setTubeError] = useState('');
  const [activeVideoId, setActiveVideoId] = useState('h6fcK_fRYaI');

  const curatedAgriVideos = [
    {
      id: 'h6fcK_fRYaI',
      title: 'আধুনিক পদ্ধতিতে বোরো ধান চাষ ও সুষম সার ব্যবস্থাপনা | কৃষি তথ্য সার্ভিস (AIS)',
      channel: 'কৃষি তথ্য সার্ভিস (AIS Bangladesh)',
      category: 'fertilizer',
      duration: '০৮:৪৫'
    },
    {
      id: 'ysz5S6PUM-U',
      title: 'ধানের পাতা পোড়া (BLB) ও বাদামি দাগ রোগ দমনের কার্যকর উপায় | BRRI নির্দেশিকা',
      channel: 'BRRI Rice Knowledge Bank',
      category: 'disease',
      duration: '০৬:২০'
    },
    {
      id: 'jNQXAC9IVRw',
      title: 'টমেটো ও আলুর নাবি ধ্বসা (Late Blight) রোগ প্রতিরোধে জৈব ও নিরাপদ বালাইনাশক',
      channel: 'BARI Krishi Projukti',
      category: 'disease',
      duration: '০৭:১৫'
    },
    {
      id: 'aqz-KE-bpKQ',
      title: 'সরিষা ও ভুট্টার উচ্চফলনশীল জাত চাষ করে বিঘাপ্রতি দ্বিগুণ লাভের কৌশল',
      channel: 'Deepto Krishi',
      category: 'modern',
      duration: '১০:১০'
    }
  ];

  const handleTubeSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const agriKeywords = ['ধান', 'ফসল', 'সার', 'রোগ', 'পোকা', 'মাটি', 'বীজ', 'চাষ', 'কৃষি', 'টমেটো', 'আলু', 'সবজি', 'rice', 'crop', 'soil', 'farming'];
    const isAgri = agriKeywords.some((kw) => tubeSearch.toLowerCase().includes(kw));
    if (!isAgri) {
      setTubeError('AgriTube গার্ডরেইল: শুধুমাত্র কৃষি, ফসল, মাটি ও রোগবালাই বিষয়ক ভিডিও অনুসন্ধান করা যাবে।');
      return;
    }
    setTubeError('');
  };

  // 4. Krishi Khata (Voice/Text Expense Ledger) State
  const [expenses, setExpenses] = useState<ExpenseEntry[]>([
    { id: 1, title: 'উন্নত মানের বোরো ধানের বীজ ক্রয়', category: 'বীজ', amount: 1800, date: '০২ ডিসেম্বর' },
    { id: 2, title: 'জমি চাষ ও পাওয়ার টিলার ভাড়া', category: 'যন্ত্র ও শ্রম', amount: 3200, date: '০৫ ডিসেম্বর' },
    { id: 3, title: 'ইউরিয়া ও টিএসপি সার প্রয়োগ', category: 'সার', amount: 2450, date: '০৯ ডিসেম্বর' }
  ]);
  const [khataInput, setKhataInput] = useState('');

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!khataInput.trim()) return;
    const numMatch = khataInput.match(/\d+/);
    const parsedAmount = numMatch ? parseInt(numMatch[0], 10) : 1000;
    const cat = khataInput.includes('সার')
      ? 'সার'
      : khataInput.includes('বীজ')
      ? 'বীজ'
      : khataInput.includes('সেচ') || khataInput.includes('পানি')
      ? 'সেচ'
      : 'অন্যান্য কৃষি খরচ';

    setExpenses((prev) => [
      {
        id: Date.now(),
        title: khataInput,
        category: cat,
        amount: parsedAmount,
        date: 'আজ'
      },
      ...prev
    ]);
    setKhataInput('');
  };

  // 5. BARC Smart Fertilizer Calculator State
  const [fertCrop, setFertCrop] = useState<'boro' | 'potato' | 'mustard'>('boro');
  const fertPerBigha = {
    boro: { name: 'বোরো ধান (BRRI dhan89)', urea: 36, tsp: 14, mop: 18, gypsum: 12, zinc: 1.5 },
    potato: { name: 'আলু (BARI Alu-25)', urea: 42, tsp: 28, mop: 34, gypsum: 15, zinc: 2.0 },
    mustard: { name: 'সরিষা (BARI Sarisha-14)', urea: 28, tsp: 20, mop: 12, gypsum: 18, zinc: 1.0 }
  }[fertCrop];

  // 6. Crop Planner State
  const [selectedSeason, setSelectedSeason] = useState<'Rabi' | 'Kharif-1' | 'Kharif-2'>('Rabi');

  // Native Bangla TTS
  const speakBangla = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'bn-BD';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const generateLocalizedReply = (question: string) => {
    return `${profile.name} ভাই, আপনার "${question}" প্রশ্নের প্রেক্ষিতে (${profile.district} অঞ্চলের ${profile.soilType} ও ${profile.landSize} জমির তথ্য অনুযায়ী): BARC গাইডলাইন অনুযায়ী সুষম সার প্রয়োগ করুন এবং আগামী ২৪ ঘণ্টায় বৃষ্টির সম্ভাবনা থাকায় এখন কীটনাশক স্প্রে করা থেকে বিরত থাকুন।`;
  };

  const handleVoiceInput = () => {
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).SpeechRecognition ||
      (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'bn-BD';
        recognition.interimResults = false;
        setIsListening(true);

        recognition.onresult = (event: any) => {
          const spokenText = event.results[0][0].transcript;
          setIsListening(false);
          const aiReply = generateLocalizedReply(spokenText);
          setMessages((prev) => [
            ...prev,
            { sender: 'user', text: spokenText, source: 'Live Voice Input (bn-BD)' },
            { sender: 'ai', text: aiReply, source: 'BARC & DAE Regional Guide' }
          ]);
          speakBangla(aiReply);
        };

        recognition.onerror = () => {
          setIsListening(false);
          runFallbackVoiceDemo();
        };
        recognition.onend = () => setIsListening(false);
        recognition.start();
        return;
      } catch {
        setIsListening(false);
      }
    }
    runFallbackVoiceDemo();
  };

  const runFallbackVoiceDemo = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      const demoQ = 'আমার ধানের পাতা হলুদ হয়ে আগা শুকিয়ে যাচ্ছে, কী করব?';
      const aiReply = `আপনার ${profile.district}-এর ${profile.soilType} ও বর্তমান আর্দ্র আবহাওয়া অনুযায়ী এটি "ব্যাকটেরিয়াল লিফ ব্লাইট" বা নাইট্রোজেনের অভাব হতে পারে। প্রথমে জমির পানি শুকিয়ে ৭ দিন পর বিঘাপ্রতি ৫ কেজি পটাশ সার উপরিপ্রয়োগ করুন।`;
      setMessages((prev) => [
        ...prev,
        { sender: 'user', text: demoQ, source: 'Simulated Voice (bn-BD)' },
        { sender: 'ai', text: aiReply, source: 'BRRI Rice Doctor & DAE Manual' }
      ]);
      speakBangla(aiReply);
    }, 1000);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const q = chatInput;
    setChatInput('');
    const aiReply = generateLocalizedReply(q);
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: q, source: 'Text Input' },
      { sender: 'ai', text: aiReply, source: 'BARC Fertilizer Recommendation Guide' }
    ]);
  };

  const runSimulatedScan = (cropKey: 'rice' | 'tomato' | 'potato') => {
    setSelectedSample(cropKey);
    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      setIsScanning(false);
      if (cropKey === 'rice') {
        setScanResult({
          crop: 'ধান (Rice - Oryza sativa)',
          disease: 'পাতায় দাগ রোগ (Brown Spot)',
          confidence: 92,
          severity: 'মাঝারি (Moderate — ২২% পাতা আক্রান্ত)',
          organic: 'আক্রান্ত পাতা সংগ্রহ করে নষ্ট করুন এবং সুষম জৈব সার প্রয়োগ করুন।',
          chemical: 'ম্যানকোজেব গ্রুপের ছত্রাকনাশক (২ গ্রাম/লিটার পানিতে মিশিয়ে বিকেলে স্প্রে করুন)।',
          source: 'BRRI & DAE Plant Protection Guide'
        });
      } else if (cropKey === 'tomato') {
        setScanResult({
          crop: 'টমেটো (Tomato)',
          disease: 'নাবি ধ্বসা রোগ (Late Blight)',
          confidence: 88,
          severity: 'উচ্চ (Severe — ৩৮% পাতা আক্রান্ত)',
          organic: 'আক্রান্ত গাছের নিচের পাতা ছাঁটাই করুন এবং জমিতে পানি জমতে দেবেন না।',
          chemical: 'মেটালাক্সিল + ম্যানকোজেব (২ গ্রাম/লিটার পানিতে ৭ দিন পরপর ২ বার স্প্রে)।',
          source: 'BARI Vegetable Disease Manual'
        });
      } else {
        setScanResult({
          crop: 'আলু (Potato)',
          disease: 'আগাম ধ্বসা বা পটাশিয়াম ঘাটতি (Differential)',
          confidence: 64,
          severity: 'প্রাথমিক (Mild — ১২% পাতা আক্রান্ত)',
          organic: 'নিশ্চিত হওয়ার জন্য নিকটস্থ উপ-সহকারী কৃষি কর্মকর্তার (SAAO) সাথে যোগাযোগ করুন।',
          chemical: 'কনফিডেন্স ৭০%-এর নিচে হওয়ায় সরাসরি রাসায়নিক সুপারিশ স্থগিত রাখা হয়েছে।',
          source: 'Safety Guardrail Triggered (<70% Confidence)',
          lowConfidence: true
        });
      }
    }, 800);
  };

  const seasonPlans = {
    Rabi: [
      {
        crop: 'বোরো ধান (BRRI dhan89)',
        suitability: '৯৬% উপযুক্ত',
        window: 'রোপণ: পৌষ – মাঘ | কর্তন: বৈশাখ',
        yield: '২৮–৩০ মণ / বিঘা',
        profit: 'আনুমানিক লাভ: ২২,৫০০ টাকা/বিঘা'
      },
      {
        crop: 'সরিষা (BARI Sarisha-14)',
        suitability: '৯১% উপযুক্ত',
        window: 'বপন: কার্তিক – অগ্রহায়ণ | কর্তন: মাঘ',
        yield: '৬–৭ মণ / বিঘা',
        profit: 'আনুমানিক লাভ: ১৪,০০০ টাকা/বিঘা'
      }
    ],
    'Kharif-1': [
      {
        crop: 'আউশ ধান (BRRI dhan48)',
        suitability: '৯৪% উপযুক্ত',
        window: 'বপন: চৈত্র – বৈশাখ | কর্তন: শ্রাবণ',
        yield: '১৮–২০ মণ / বিঘা',
        profit: 'আনুমানিক লাভ: ১৫,২০০ টাকা/বিঘা'
      },
      {
        crop: 'পাট (BJRI Deshi Pat-8)',
        suitability: '৮৯% উপযুক্ত',
        window: 'বপন: চৈত্র – বৈশাখ | কর্তন: আষাঢ়',
        yield: '১০–১২ মণ / বিঘা',
        profit: 'আনুমানিক লাভ: ১৬,৫০০ টাকা/বিঘা'
      }
    ],
    'Kharif-2': [
      {
        crop: 'আমন ধান (BRRI dhan87)',
        suitability: '৯৫% উপযুক্ত',
        window: 'রোপণ: আষাঢ় – শ্রাবণ | কর্তন: অগ্রহায়ণ',
        yield: '২২–২৪ মণ / বিঘা',
        profit: 'আনুমানিক লাভ: ১৮,৮০০ টাকা/বিঘা'
      },
      {
        crop: 'মাসকলাই (BARI Mash-3)',
        suitability: '৮৭% উপযুক্ত',
        window: 'বপন: ভাদ্র – আশ্বিন | কর্তন: অগ্রহায়ণ',
        yield: '৪–৫ মণ / বিঘা',
        profit: 'আনুমানিক লাভ: ১১,০০০ টাকা/বিঘা'
      }
    ]
  };

  const navItems: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: 'হোম', icon: Home },
    { id: 'assistant', label: 'AI সহায়ক', icon: Mic },
    { id: 'doctor', label: 'ফসল ডাক্তার', icon: Camera },
    { id: 'agritube', label: 'AgriTube', icon: PlaySquare },
    { id: 'bazar', label: 'বাজারদর', icon: Store },
    { id: 'satellite', label: 'স্যাটেলাইট', icon: Satellite },
    { id: 'khata', label: 'কৃষি খাতা', icon: Wallet },
    { id: 'fertilizer', label: 'সার হিসাব', icon: Calculator },
    { id: 'radar', label: 'রোগ রাডার', icon: Radar },
    { id: 'planner', label: 'পরিকল্পনা', icon: Calendar },
    { id: 'weather', label: 'আবহাওয়া', icon: CloudRain }
  ];

  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const estimatedGrossRevenue = profile.bighaCount * 34000;
  const netEstimatedProfit = estimatedGrossRevenue - totalExpense;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Header with Static Imported Official Brand Logo */}
      <header className="bg-emerald-950 text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 cursor-pointer shrink-0"
          >
            <div className="bg-white px-2.5 py-1 rounded-xl shadow-sm border border-emerald-400/30 flex items-center justify-center">
              <img
                src={"/logo.jpeg"}
                alt="ANKURA AI Logo"
                className="h-9 w-auto object-contain"
              />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight tracking-tight">
                ANKURA AI <span className="text-emerald-300 text-xs font-medium">(অঙ্কুর AI)</span>
              </h1>
              <p className="text-[11px] text-emerald-200 hidden sm:flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {profile.district} • {profile.soilType}
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowProfileModal(!showProfileModal)}
            className="bg-emerald-800 hover:bg-emerald-700 px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-2 border border-emerald-600 transition shrink-0"
          >
            <User className="w-4 h-4 text-emerald-300" />
            <span>{profile.name} ({profile.bighaCount} বিঘা)</span>
          </button>
        </div>

        {/* Scrollable Feature Pill Navigation Bar */}
        <div className="bg-emerald-900/90 border-t border-emerald-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {navItems.map((nav) => {
              const Icon = nav.icon;
              const active = activeTab === nav.id;
              return (
                <button
                  key={nav.id}
                  onClick={() => setActiveTab(nav.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition shrink-0 ${
                    active
                      ? 'bg-emerald-400 text-slate-950 shadow-sm'
                      : 'text-emerald-100 hover:bg-emerald-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{nav.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Dynamic Farmer Profile Context Drawer */}
      {showProfileModal && (
        <div className="bg-emerald-900 text-white border-b border-emerald-700 shadow-inner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                <Layers className="w-4 h-4" /> কৃষক ও জমির তথ্য পরিবর্তন করুন (সব মডিউলে স্বয়ংক্রিয়ভাবে আপডেট হবে)
              </h2>
              <button
                onClick={() => setShowProfileModal(false)}
                className="text-xs bg-emerald-400 text-slate-950 font-bold hover:bg-emerald-300 px-3.5 py-1.5 rounded-lg"
              >
                সেভ ও বন্ধ করুন
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="text-emerald-200 block mb-1 font-medium">কৃষকের নাম</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full bg-emerald-950 border border-emerald-700 rounded-xl p-2.5 text-white"
                />
              </div>
              <div>
                <label className="text-emerald-200 block mb-1 font-medium">জেলা ও অঞ্চল (AEZ)</label>
                <select
                  value={profile.district}
                  onChange={(e) => setProfile({ ...profile, district: e.target.value })}
                  className="w-full bg-emerald-950 border border-emerald-700 rounded-xl p-2.5 text-white"
                >
                  <option value="গাজীপুর (AEZ-28)">গাজীপুর (AEZ-28)</option>
                  <option value="বগুড়া (AEZ-4)">বগুড়া (AEZ-4)</option>
                  <option value="যশোর (AEZ-11)">যশোর (AEZ-11)</option>
                  <option value="সিলেট (AEZ-20)">সিলেট (AEZ-20)</option>
                  <option value="রংপুর (AEZ-3)">রংপুর (AEZ-3)</option>
                  <option value="কুমিল্লা (AEZ-19)">কুমিল্লা (AEZ-19)</option>
                </select>
              </div>
              <div>
                <label className="text-emerald-200 block mb-1 font-medium">মাটির ধরন</label>
                <select
                  value={profile.soilType}
                  onChange={(e) => setProfile({ ...profile, soilType: e.target.value })}
                  className="w-full bg-emerald-950 border border-emerald-700 rounded-xl p-2.5 text-white"
                >
                  <option value="দোআঁশ মাটি (Loam)">দোআঁশ মাটি (Loam)</option>
                  <option value="এঁটেল মাটি (Clay)">এঁটেল মাটি (Clay)</option>
                  <option value="বেলে দোআঁশ (Sandy Loam)">বেলে দোআঁশ (Sandy Loam)</option>
                </select>
              </div>
              <div>
                <label className="text-emerald-200 block mb-1 font-medium">জমির পরিমাণ (বিঘা)</label>
                <select
                  value={profile.bighaCount}
                  onChange={(e) => {
                    const b = Number(e.target.value);
                    setProfile({
                      ...profile,
                      bighaCount: b,
                      landSize: `${b} বিঘা (${b * 33} শতাংশ)`
                    });
                  }}
                  className="w-full bg-emerald-950 border border-emerald-700 rounded-xl p-2.5 text-white"
                >
                  <option value={1}>১ বিঘা (৩৩ শতাংশ)</option>
                  <option value={2}>২ বিঘা (৬৬ শতাংশ)</option>
                  <option value={3}>৩ বিঘা (১ একর)</option>
                  <option value={5}>৫ বিঘা (১.৬৫ একর)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* ==================== 1. DASHBOARD ==================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div
                onClick={() => setActiveTab('weather')}
                className="lg:col-span-7 bg-gradient-to-br from-teal-900 via-emerald-900 to-emerald-950 text-white rounded-3xl p-6 shadow-lg cursor-pointer hover:shadow-xl transition flex flex-col justify-between"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full font-semibold">
                        আজকের আবহাওয়া ও কৃষি সতর্কতা
                      </span>
                      <span className="text-xs text-emerald-200 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {profile.district}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-3 mt-4">
                      <span className="text-4xl sm:text-5xl font-bold">২৮°C</span>
                      <span className="text-sm text-emerald-200">বৃষ্টির সম্ভাবনা ৮০% (৪৫ মি.মি.)</span>
                    </div>
                  </div>
                  <CloudRain className="w-14 h-14 text-sky-300 shrink-0" />
                </div>

                <div className="mt-5 bg-amber-400/20 border border-amber-300/40 rounded-2xl p-3.5 text-xs sm:text-sm flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <span>
                    <strong>Unified AI পরামর্শ ({profile.name}):</strong> {profile.district} অঞ্চলে আগামী ২৪ ঘণ্টায় ভারী বৃষ্টির সম্ভাবনা আছে। আজ জমিতে সেচ ও কীটনাশক স্প্রে বন্ধ রাখুন।
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <button
                  onClick={() => setActiveTab('assistant')}
                  className="bg-white border-2 border-emerald-600 rounded-3xl p-5 text-left shadow-sm hover:bg-emerald-50/70 transition flex items-center gap-4"
                >
                  <div className="bg-emerald-100 w-12 h-12 rounded-2xl flex items-center justify-center text-emerald-700 shrink-0">
                    <Mic className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-base">AI কৃষি অ্যাসিস্ট্যান্ট</h3>
                    <p className="text-xs text-slate-600 mt-0.5">বাংলায় কথা বলে কৃষি পরামর্শ নিন</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-emerald-700 shrink-0" />
                </button>

                <button
                  onClick={() => setActiveTab('doctor')}
                  className="bg-white border-2 border-amber-500 rounded-3xl p-5 text-left shadow-sm hover:bg-amber-50/70 transition flex items-center gap-4"
                >
                  <div className="bg-amber-100 w-12 h-12 rounded-2xl flex items-center justify-center text-amber-700 shrink-0">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-base">AI ফসল ডাক্তার</h3>
                    <p className="text-xs text-slate-600 mt-0.5">পাতার ছবি দিয়ে রোগ ও প্রতিকার জানুন</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-amber-600 shrink-0" />
                </button>
              </div>
            </div>

            {/* Quick Access Grid for All 6 Smart Modules */}
            <div>
              <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">
                স্মার্ট কৃষি টুলস ও ইন্টেলিজেন্স মডিউলসমূহ
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div
                  onClick={() => setActiveTab('agritube')}
                  className="bg-white border border-slate-200 hover:border-red-500 rounded-2xl p-5 shadow-sm cursor-pointer transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-red-100 text-red-700 p-2.5 rounded-xl">
                      <PlaySquare className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-bold bg-red-50 text-red-700 px-2.5 py-0.5 rounded-full">
                      100% Agri-Filtered
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900">AgriTube (কৃষি ভিডিও টিউটোরিয়াল)</h3>
                  <p className="text-xs text-slate-600">
                    শুধুমাত্র AIS, BARI ও BRRI অনুমোদিত বাংলা কৃষি প্রশিক্ষণ ভিডিও।
                  </p>
                </div>

                <div
                  onClick={() => setActiveTab('bazar')}
                  className="bg-white border border-slate-200 hover:border-emerald-500 rounded-2xl p-5 shadow-sm cursor-pointer transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-emerald-100 text-emerald-700 p-2.5 rounded-xl">
                      <Store className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-bold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">
                      DAM Live Rates
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900">AgriBazar (দৈনিক বাজারদর)</h3>
                  <p className="text-xs text-slate-600">
                    মধ্যস্বত্বভোগী এড়াতে জেলাভিত্তিক পাইকারি দাম ও বিক্রির সেরা সময়।
                  </p>
                </div>

                <div
                  onClick={() => setActiveTab('satellite')}
                  className="bg-white border border-slate-200 hover:border-sky-500 rounded-2xl p-5 shadow-sm cursor-pointer transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-sky-100 text-sky-700 p-2.5 rounded-xl">
                      <Satellite className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-bold bg-sky-50 text-sky-700 px-2.5 py-0.5 rounded-full">
                      Sentinel-2 NDVI
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900">Satellite Field Health Watch</h3>
                  <p className="text-xs text-slate-600">
                    স্যাটেলাইট ইমেজ দিয়ে খালি চোখে ধরার আগেই ফসলের চাপ ও পানির ঘাটতি শনাক্ত।
                  </p>
                </div>

                <div
                  onClick={() => setActiveTab('khata')}
                  className="bg-white border border-slate-200 hover:border-indigo-500 rounded-2xl p-5 shadow-sm cursor-pointer transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-indigo-100 text-indigo-700 p-2.5 rounded-xl">
                      <Wallet className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-bold bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full">
                      Voice ROI Ledger
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900">কৃষি খাতা (খরচ ও লাভের হিসাব)</h3>
                  <p className="text-xs text-slate-600">
                    সার, বীজ ও সেচের খরচ লিখে রাখুন এবং প্রতি মণ ধানের উৎপাদন খরচ জানুন।
                  </p>
                </div>

                <div
                  onClick={() => setActiveTab('fertilizer')}
                  className="bg-white border border-slate-200 hover:border-teal-500 rounded-2xl p-5 shadow-sm cursor-pointer transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-teal-100 text-teal-700 p-2.5 rounded-xl">
                      <Calculator className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-bold bg-teal-50 text-teal-700 px-2.5 py-0.5 rounded-full">
                      BARC AEZ Formula
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900">স্মার্ট সার ক্যালকুলেটর</h3>
                  <p className="text-xs text-slate-600">
                    জমির মাপ ও মাটির ধরন অনুযায়ী ইউরিয়া, টিএসপি ও এমওপি সারের নিখুঁত কেজি হিসাব।
                  </p>
                </div>

                <div
                  onClick={() => setActiveTab('radar')}
                  className="bg-white border border-slate-200 hover:border-orange-500 rounded-2xl p-5 shadow-sm cursor-pointer transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-orange-100 text-orange-700 p-2.5 rounded-xl">
                      <Radar className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-bold bg-orange-50 text-orange-700 px-2.5 py-0.5 rounded-full">
                      5 km Early Warning
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900">Community Pest Radar & যন্ত্র</h3>
                  <p className="text-xs text-slate-600">
                    আশেপাশের ৫ কি.মি. জমিতে ছড়িয়ে পড়া রোগের আগাম সতর্কতা ও কৃষি কর্মকর্তা যোগাযোগ।
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 2. AGRITUBE (AGRI-ONLY YOUTUBE) ==================== */}
        {activeTab === 'agritube' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <PlaySquare className="w-6 h-6 text-red-600" /> AgriTube — শুধুমাত্র যাচাইকৃত কৃষি ভিডিও
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    সাধারণ ইউটিউবের অপ্রাসঙ্গিক ভিডিও ব্লক করে শুধুমাত্র AIS, BARI, BRRI ও কৃষি বিশেষজ্ঞদের ভিডিও দেখানো হয়।
                  </p>
                </div>

                <form onSubmit={handleTubeSearch} className="flex gap-2 w-full md:w-96">
                  <input
                    type="text"
                    value={tubeSearch}
                    onChange={(e) => setTubeSearch(e.target.value)}
                    placeholder="ফসল বা রোগের নাম লিখুন (যেমন: ধান, টমেটো)..."
                    className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm"
                  />
                  <button
                    type="submit"
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <Search className="w-4 h-4" /> খুঁজুন
                  </button>
                </form>
              </div>

              {tubeError && (
                <div className="bg-amber-50 border border-amber-300 text-amber-900 text-xs p-3 rounded-xl flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{tubeError}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'সব কৃষি ভিডিও' },
                  { id: 'disease', label: 'রোগ ও পোকা দমন' },
                  { id: 'fertilizer', label: 'সার ও মাটি ব্যবস্থাপনা' },
                  { id: 'modern', label: 'আধুনিক লাভজনক চাষ' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setTubeCategory(cat.id as any)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                      tubeCategory === cat.id
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-red-50'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-slate-900 rounded-3xl overflow-hidden shadow-md">
                <div className="aspect-video w-full">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?rel=0`}
                    title="AgriTube Verified Player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="p-4 text-white flex items-center justify-between text-xs">
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-1 rounded-full font-semibold">
                    Verified Agri-Channel Only
                  </span>
                  <span className="text-slate-400">No Distracting Recommendations</span>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                {curatedAgriVideos
                  .filter((v) => tubeCategory === 'all' || v.category === tubeCategory)
                  .map((video) => (
                    <div
                      key={video.id}
                      onClick={() => setActiveVideoId(video.id)}
                      className={`p-4 rounded-2xl border cursor-pointer transition flex items-start gap-3 ${
                        activeVideoId === video.id
                          ? 'bg-red-50 border-red-400'
                          : 'bg-white border-slate-200 hover:border-red-300'
                      }`}
                    >
                      <img
                        src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                        alt={video.title}
                        className="w-28 h-16 object-cover rounded-xl shrink-0 bg-slate-200"
                      />
                      <div className="space-y-1">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2">
                          {video.title}
                        </h4>
                        <p className="text-[11px] text-emerald-700 font-semibold">{video.channel}</p>
                        <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                          সময়: {video.duration}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 3. AGRIBAZAR (MARKET INTELLIGENCE) ==================== */}
        {activeTab === 'bazar' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Store className="w-6 h-6 text-emerald-700" /> AgriBazar — দৈনিক পাইকারি বাজারদর ({profile.district})
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  কৃষি বিপণন অধিদপ্তর (DAM)-এর পাইকারি দর ও ৭ দিনের মূল্য প্রবণতা বিশ্লেষণ
                </p>
              </div>
              <span className="bg-emerald-100 text-emerald-900 text-xs font-bold px-3.5 py-1.5 rounded-full">
                আপডেট: আজ সকাল ৯:০০টা
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  crop: 'বোরো ধান (মিনিকেট / BRRI-89)',
                  localPrice: '১,৩২০ টাকা / মণ',
                  wholesalePrice: '১,৪৫০ টাকা / মণ',
                  trend: '+৬.৫% বাড়তির দিকে',
                  advice: '৩–৪ দিন অপেক্ষা করে সরাসরি পাইকারি আড়তে বিক্রি করলে মণে ১৩০ টাকা বেশি পাবেন।',
                  badgeColor: 'bg-emerald-100 text-emerald-800'
                },
                {
                  crop: 'আলু (ডায়মন্ড / কার্ডিনাল)',
                  localPrice: '৩৮ টাকা / কেজি',
                  wholesalePrice: '৪৪ টাকা / কেজি',
                  trend: 'স্থিতিশীল (Stable)',
                  advice: 'বর্তমান বাজারদর লাভজনক—পর্যায়ক্রমে হিমাগার থেকে বের করে বিক্রি শুরু করুন।',
                  badgeColor: 'bg-sky-100 text-sky-800'
                },
                {
                  crop: 'পাকা টমেটো (হাইব্রিড)',
                  localPrice: '৪৫ টাকা / কেজি',
                  wholesalePrice: '৫৬ টাকা / কেজি',
                  trend: '+১২% চাহিদা বেশি',
                  advice: 'ঢাকা ও বিভাগীয় পাইকারি বাজারে চাহিদা বেশি—সমবায় ট্রাকে পাঠালে সর্বোচ্চ লাভ হবে।',
                  badgeColor: 'bg-amber-100 text-amber-800'
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-slate-900 text-base">{item.crop}</h3>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${item.badgeColor}`}>
                      {item.trend}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                      <span className="text-slate-500 block">স্থানীয় হাট দর</span>
                      <strong className="text-slate-900 text-sm">{item.localPrice}</strong>
                    </div>
                    <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200">
                      <span className="text-emerald-700 block">পাইকারি আড়ত দর</span>
                      <strong className="text-emerald-950 text-sm">{item.wholesalePrice}</strong>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed">
                    <strong>AI বিক্রয় পরামর্শ:</strong> {item.advice}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 4. SATELLITE NDVI WATCH ==================== */}
        {activeTab === 'satellite' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-slate-900 text-white rounded-3xl p-6 shadow-md space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs text-sky-300 font-semibold">Sentinel-2 (10m Resolution)</span>
                  <h2 className="text-lg font-bold">স্যাটেলাইট ফসল স্বাস্থ্য ম্যাপ ({profile.district})</h2>
                </div>
                <Satellite className="w-8 h-8 text-sky-400" />
              </div>

              <div className="grid grid-cols-4 gap-2 p-3 bg-slate-950 rounded-2xl border border-slate-800">
                {[
                  { zone: 'A1', ndvi: '0.82', status: 'সুস্থ', color: 'bg-emerald-600' },
                  { zone: 'A2', ndvi: '0.79', status: 'সুস্থ', color: 'bg-emerald-600' },
                  { zone: 'A3', ndvi: '0.76', status: 'সুস্থ', color: 'bg-emerald-500' },
                  { zone: 'A4', ndvi: '0.54', status: 'পানির চাপ', color: 'bg-amber-500' },
                  { zone: 'B1', ndvi: '0.84', status: 'সুস্থ', color: 'bg-emerald-600' },
                  { zone: 'B2', ndvi: '0.41', status: 'রোগ/ঘাটতি', color: 'bg-red-500' },
                  { zone: 'B3', ndvi: '0.77', status: 'সুস্থ', color: 'bg-emerald-500' },
                  { zone: 'B4', ndvi: '0.61', status: 'হালকা চাপ', color: 'bg-amber-500' }
                ].map((cell) => (
                  <div
                    key={cell.zone}
                    className={`${cell.color} rounded-xl p-3 text-center text-white shadow-inner`}
                  >
                    <div className="text-xs font-bold">জোন {cell.zone}</div>
                    <div className="text-[11px] opacity-90">NDVI: {cell.ndvi}</div>
                    <div className="text-[10px] mt-0.5 bg-black/25 rounded px-1">{cell.status}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 text-xs pt-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-500" /> সবুজ: সুস্থ ফসল (NDVI &gt; 0.70)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-amber-500" /> হলুদ: আর্দ্রতা ঘাটতি
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500" /> লাল: রোগ/সার ঘাটতির ঝুঁকি
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-lg">স্যাটেলাইট বিশ্লেষণ ও করণীয়</h3>
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-xs sm:text-sm space-y-1">
                <strong className="text-red-900">১. উত্তর-পশ্চিম অংশে (জোন B2) ক্লোরোফিল কমে গেছে (NDVI 0.41):</strong>
                <p className="text-slate-700">
                  খালি চোখে পাতা হলুদ হওয়ার আগেই স্যাটেলাইটে নাইট্রোজেন ঘাটতি বা প্রাথমিক পোকার আক্রমণ ধরা পড়েছে। আজই জোন B2 সরেজমিনে পরীক্ষা করে ফসল ডাক্তারে পাতার ছবি তুলুন।
                </p>
              </div>
              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 text-xs sm:text-sm space-y-1">
                <strong className="text-sky-900">২. গড় জমির স্বাস্থ্য স্কোর: ৭৮% (ভালো)</strong>
                <p className="text-slate-700">
                  আপনার {profile.landSize} জমির ৮০% অংশে গাছের বৃদ্ধি স্বাভাবিক রয়েছে। পরবর্তী স্যাটেলাইট আপডেট পাওয়া যাবে ৩ দিন পর।
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 5. KRISHI KHATA (FARM LEDGER & ROI) ==================== */}
        {activeTab === 'khata' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                <h2 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-indigo-600" /> ডিজিটাল কৃষি খাতা ({profile.landSize})
                </h2>

                <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
                  <div className="bg-red-50 border border-red-200 p-3 rounded-2xl">
                    <span className="text-red-700 block">মোট খরচ</span>
                    <strong className="text-red-950 text-sm">{totalExpense.toLocaleString()} ৳</strong>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl">
                    <span className="text-emerald-700 block">সম্ভাব্য বিক্রি</span>
                    <strong className="text-emerald-950 text-sm">{estimatedGrossRevenue.toLocaleString()} ৳</strong>
                  </div>
                  <div className="bg-indigo-50 border border-indigo-200 p-3 rounded-2xl">
                    <span className="text-indigo-700 block">নিট লাভ</span>
                    <strong className="text-indigo-950 text-sm">{netEstimatedProfit.toLocaleString()} ৳</strong>
                  </div>
                </div>

                <form onSubmit={handleAddExpense} className="space-y-2.5 pt-2">
                  <label className="text-xs font-semibold text-slate-700 block">
                    নতুন খরচ যোগ করুন (যেমন: "পটাশ সার বাবদ ৯৫০ টাকা"):
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={khataInput}
                      onChange={(e) => setKhataInput(e.target.value)}
                      placeholder="খরচের বিবরণ ও টাকা লিখুন..."
                      className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm"
                    />
                    <button
                      type="submit"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1"
                    >
                      <PlusCircle className="w-4 h-4" /> যোগ
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
              <h3 className="font-bold text-slate-900 text-base">সাম্প্রতিক খরচের তালিকা</h3>
              <div className="space-y-2.5">
                {expenses.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm"
                  >
                    <div>
                      <div className="font-bold text-slate-900">{item.title}</div>
                      <span className="text-[11px] text-slate-500">
                        ক্যাটাগরি: {item.category} • {item.date}
                      </span>
                    </div>
                    <span className="font-bold text-red-700 bg-red-50 px-3 py-1 rounded-full border border-red-200">
                      - {item.amount.toLocaleString()} ৳
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 6. BARC SMART FERTILIZER CALCULATOR ==================== */}
        {activeTab === 'fertilizer' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                  <Calculator className="w-6 h-6 text-teal-700" /> BARC সুষম সার ক্যালকুলেটর
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  অঞ্চল: <strong>{profile.district}</strong> | মাটি: <strong>{profile.soilType}</strong> | মোট জমি:{' '}
                  <strong>{profile.landSize}</strong>
                </p>
              </div>

              <div className="flex gap-2">
                {[
                  { id: 'boro', label: 'বোরো ধান' },
                  { id: 'potato', label: 'আলু' },
                  { id: 'mustard', label: 'সরিষা' }
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setFertCrop(c.id as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                      fertCrop === c.id
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
              {[
                { name: 'ইউরিয়া (Urea)', kg: fertPerBigha.urea * profile.bighaCount, note: '৩ কিস্তিতে উপরিপ্রয়োগ' },
                { name: 'টিএসপি (TSP)', kg: fertPerBigha.tsp * profile.bighaCount, note: 'শেষ চাষের সময় সম্পূর্ণ' },
                { name: 'এমওপি / পটাশ (MoP)', kg: fertPerBigha.mop * profile.bighaCount, note: '২ কিস্তিতে প্রয়োগ' },
                { name: 'জিপসাম (Gypsum)', kg: fertPerBigha.gypsum * profile.bighaCount, note: 'জমি তৈরির সময়' },
                { name: 'দস্তা / জিংক (Zinc)', kg: fertPerBigha.zinc * profile.bighaCount, note: 'চারা রোপণের আগে' }
              ].map((f, i) => (
                <div key={i} className="bg-teal-50/70 border border-teal-200 rounded-2xl p-4 space-y-1">
                  <span className="text-xs font-semibold text-teal-800 block">{f.name}</span>
                  <div className="text-2xl font-extrabold text-teal-950">{f.kg} কেজি</div>
                  <span className="text-[11px] text-slate-600 block">{f.note}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 7. COMMUNITY PEST RADAR & KRISHI JONTRO ==================== */}
        {activeTab === 'radar' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h2 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <Radar className="w-6 h-6 text-orange-600" /> Community Pest Radar (৫ কি.মি. সতর্কতা)
              </h2>
              <p className="text-xs text-slate-600">
                আপনার <strong>{profile.district}</strong> এলাকার ৫ কি.মি. ব্যাসার্ধে অন্য কৃষকদের ফসল ডাক্তার স্ক্যানে শনাক্ত হওয়া রোগ:
              </p>

              <div className="space-y-3">
                <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-xs space-y-1">
                  <div className="flex justify-between font-bold text-red-900">
                    <span>⚠️ ধানের বাদামি দাগ রোগ (Brown Spot)</span>
                    <span>দূরত্ব: ২.৪ কি.মি. উত্তর</span>
                  </div>
                  <p className="text-slate-700">
                    গত ২৪ ঘণ্টায় ৪টি জমিতে শনাক্ত হয়েছে। আগাম সতর্কতা হিসেবে জমির আইল পরিষ্কার রাখুন।
                  </p>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs space-y-1">
                  <div className="flex justify-between font-bold text-amber-900">
                    <span>⚠️ টমেটোর নাবি ধ্বসা (Late Blight)</span>
                    <span>দূরত্ব: ৪.১ কি.মি. পূর্ব</span>
                  </div>
                  <p className="text-slate-700">
                    কুয়াশাচ্ছন্ন আবহাওয়ায় দ্রুত ছড়াতে পারে—আগাম ছত্রাকনাশক প্রস্তুতি রাখুন।
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h2 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <Tractor className="w-6 h-6 text-emerald-700" /> নিকটস্থ কৃষি কর্মকর্তা ও যন্ত্রপাতি ডিরেক্টরি
              </h2>
              <div className="space-y-3 text-xs">
                {[
                  {
                    role: 'উপ-সহকারী কৃষি কর্মকর্তা (SAAO)',
                    name: 'মোঃ সাইফুল ইসলাম (ব্লক-বি, ' + profile.district + ')',
                    phone: '০১৭০০-০০০০০১',
                    tag: 'সরকারি পরামর্শ (ফ্রি)'
                  },
                  {
                    role: 'কম্বাইন হারভেস্টার ভাড়া কেন্দ্র',
                    name: 'মাটির সাথী এগ্রো মেশিনারি সার্ভিস',
                    phone: '০১৮০০-০০০০০২',
                    tag: 'ভর্তুকি মূল্যে বুকিং'
                  },
                  {
                    role: 'নিকটস্থ হিমাগার (Cold Storage)',
                    name: 'পদ্মা মাল্টিপারপাস কোল্ড স্টোরেজ (৩.৫ কি.মি.)',
                    phone: '০১৯০০-০০০০০৩',
                    tag: '১২০ বস্তা খালি আছে'
                  }
                ].map((c, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-emerald-700">{c.role}</span>
                      <div className="font-bold text-slate-900 text-sm">{c.name}</div>
                      <span className="text-[11px] text-slate-500">{c.tag}</span>
                    </div>
                    <a
                      href={`tel:${c.phone}`}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 rounded-xl font-bold flex items-center gap-1.5 shrink-0"
                    >
                      <PhoneCall className="w-3.5 h-3.5" /> কল করুন
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 8. AI ASSISTANT ==================== */}
        {activeTab === 'assistant' && (
          <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden flex flex-col h-[72vh]">
            <div className="bg-emerald-50 border-b border-emerald-200 px-5 py-3 text-xs sm:text-sm text-emerald-900 flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" /> RAG সক্রিয়: BARC & DAE কৃষি তথ্যভাণ্ডার
              </span>
              <span className="bg-white px-2.5 py-0.5 rounded-full border border-emerald-200 text-xs font-medium">
                {profile.name} • {profile.district} • {profile.soilType}
              </span>
            </div>

            <div className="flex-1 p-5 space-y-4 overflow-y-auto bg-slate-50/50">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl text-sm max-w-[85%] ${
                    m.sender === 'user'
                      ? 'bg-emerald-800 text-white ml-auto rounded-br-none'
                      : 'bg-white border border-slate-200 text-slate-800 mr-auto rounded-bl-none shadow-sm'
                  }`}
                >
                  <p className="leading-relaxed">{m.text}</p>
                  <div className="mt-2.5 pt-2 border-t border-black/10 flex items-center justify-between text-[11px] opacity-80">
                    <span>সূত্র: {m.source}</span>
                    {m.sender === 'ai' && (
                      <button
                        onClick={() => speakBangla(m.text)}
                        className="flex items-center gap-1 text-emerald-700 font-semibold hover:underline"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> অডিও শুনুন
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row gap-2.5">
              <button
                onClick={handleVoiceInput}
                className={`px-5 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition shrink-0 ${
                  isListening ? 'bg-red-600 text-white animate-pulse' : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                }`}
              >
                <Mic className="w-4 h-4" />
                {isListening ? 'শুনছি... বাংলায় বলুন' : 'বাংলায় কথা বলুন (Voice)'}
              </button>

              <form onSubmit={handleSendChat} className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="এখানে বাংলায় আপনার কৃষি প্রশ্ন লিখুন..."
                  className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white px-5 rounded-xl flex items-center justify-center gap-1.5 text-sm font-semibold"
                >
                  <Send className="w-4 h-4" /> পাঠান
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ==================== 9. AI CROP DOCTOR ==================== */}
        {activeTab === 'doctor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4 h-fit">
              <h2 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <Camera className="w-5 h-5 text-amber-600" /> AI ফসল ডাক্তার (Leaf Diagnosis)
              </h2>
              <div className="space-y-3">
                <button
                  onClick={() => runSimulatedScan('rice')}
                  className={`w-full p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                    selectedSample === 'rice' ? 'bg-emerald-800 text-white' : 'bg-slate-50 hover:bg-emerald-50'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm">🌾 ধানের পাতা (Rice Leaf)</div>
                    <div className="text-xs opacity-80">বাদামি দাগ রোগের নমুনা (92% Confidence)</div>
                  </div>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => runSimulatedScan('tomato')}
                  className={`w-full p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                    selectedSample === 'tomato' ? 'bg-emerald-800 text-white' : 'bg-slate-50 hover:bg-emerald-50'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm">🍅 টমেটো পাতা (Tomato Leaf)</div>
                    <div className="text-xs opacity-80">নাবি ধ্বসা রোগের নমুনা (88% Confidence)</div>
                  </div>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => runSimulatedScan('potato')}
                  className={`w-full p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                    selectedSample === 'potato' ? 'bg-emerald-800 text-white' : 'bg-slate-50 hover:bg-emerald-50'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm">🥔 আলুর পাতা (Potato Leaf)</div>
                    <div className="text-xs opacity-80">কম কনফিডেন্স (&lt;70%) সেফটি গার্ডরেইল ডেমো</div>
                  </div>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              {!scanResult && !isScanning && (
                <div className="bg-white border border-dashed border-slate-300 rounded-3xl p-10 text-center text-slate-500 space-y-2">
                  <Camera className="w-10 h-10 mx-auto text-slate-400" />
                  <p className="text-sm font-semibold">বাম পাশ থেকে একটি নমুনা পাতা নির্বাচন করুন</p>
                </div>
              )}

              {isScanning && (
                <div className="bg-white border border-emerald-200 rounded-3xl p-12 text-center space-y-3">
                  <Sparkles className="w-10 h-10 text-emerald-600 mx-auto animate-spin" />
                  <p className="text-base font-bold text-emerald-900">AI পাতার রোগ ও তীব্রতা বিশ্লেষণ করছে...</p>
                </div>
              )}

              {scanResult && !isScanning && (
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <div>
                      <span className="text-xs font-semibold text-slate-500">{scanResult.crop}</span>
                      <h3 className="text-xl font-bold text-slate-900">{scanResult.disease}</h3>
                    </div>
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                        scanResult.lowConfidence ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      AI Confidence: {scanResult.confidence}%
                    </span>
                  </div>

                  <div className="text-xs sm:text-sm bg-slate-50 p-3 rounded-2xl border border-slate-200">
                    <strong>তীব্রতা (Severity):</strong> {scanResult.severity}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200">
                      <strong className="text-emerald-900 block mb-1.5">১. জৈব ও পরিচর্যা প্রতিকার:</strong>
                      <p className="text-slate-700">{scanResult.organic}</p>
                    </div>
                    <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200">
                      <strong className="text-amber-900 block mb-1.5">২. অনুমোদিত ব্যবস্থাপনা:</strong>
                      <p className="text-slate-700">{scanResult.chemical}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== 10. CROP PLANNER ==================== */}
        {activeTab === 'planner' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-bold text-slate-900 text-lg">স্মার্ট ফসল ও লাভজনকতা পরিকল্পনা</h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  কৃষক: <strong>{profile.name}</strong> | অঞ্চল: <strong>{profile.district}</strong> | জমি:{' '}
                  <strong>{profile.landSize}</strong>
                </p>
              </div>
              <div className="flex gap-2">
                {(['Rabi', 'Kharif-1', 'Kharif-2'] as const).map((season) => (
                  <button
                    key={season}
                    onClick={() => setSelectedSeason(season)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                      selectedSeason === season
                        ? 'bg-emerald-800 text-white border-emerald-800'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {season === 'Rabi' ? 'রবি মৌসুম' : season === 'Kharif-1' ? 'খরিপ-১' : 'খরিপ-২'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {seasonPlans[selectedSeason].map((item, idx) => (
                <div key={idx} className="bg-white border border-emerald-200 rounded-3xl p-6 shadow-sm space-y-3">
                  <div className="flex justify-between items-center gap-2">
                    <h3 className="font-bold text-emerald-950 text-base">{item.crop}</h3>
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                      {item.suitability}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{item.window}</p>
                  <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                      <span className="text-slate-500 block">সম্ভাব্য ফলন</span>
                      <strong className="text-slate-900">{item.yield}</strong>
                    </div>
                    <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 text-emerald-900">
                      <span className="text-emerald-700 block">আর্থিক সম্ভাবনা</span>
                      <strong>{item.profit}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 11. WEATHER & RISK ==================== */}
        {activeTab === 'weather' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 shadow-md flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-slate-400">{profile.district}</p>
                  <h2 className="text-2xl font-bold mt-1">২৮°C • ভারী বৃষ্টি</h2>
                </div>
                <CloudRain className="w-12 h-12 text-sky-400" />
              </div>
              <div className="grid grid-cols-3 gap-3 mt-6 text-center text-xs">
                <div className="bg-white/10 rounded-2xl p-3">
                  <Droplets className="w-5 h-5 mx-auto text-sky-300 mb-1" />
                  <span className="block text-slate-300">বৃষ্টিপাত</span>
                  <strong>৪৫ মি.মি.</strong>
                </div>
                <div className="bg-white/10 rounded-2xl p-3">
                  <Wind className="w-5 h-5 mx-auto text-teal-300 mb-1" />
                  <span className="block text-slate-300">বাতাস</span>
                  <strong>১৮ কি.মি./ঘ.</strong>
                </div>
                <div className="bg-white/10 rounded-2xl p-3">
                  <Sun className="w-5 h-5 mx-auto text-amber-300 mb-1" />
                  <span className="block text-slate-300">আর্দ্রতা</span>
                  <strong>৮৪%</strong>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-bold text-slate-900 text-lg">AI কৃষি আবহাওয়া নির্দেশিকা ({profile.district})</h3>
              <div className="bg-amber-50 border border-amber-300 rounded-2xl p-5 text-xs sm:text-sm space-y-1.5">
                <strong className="text-amber-900 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" /> স্প্রে সতর্কতা (Spraying Alert)
                </strong>
                <p className="text-slate-700">
                  আগামী ৬ ঘণ্টার মধ্যে বৃষ্টির সম্ভাবনা ৮০%। এখন বালাইনাশক স্প্রে করলে ওষুধ ধুয়ে নষ্ট হয়ে যাবে। আগামীকাল সকাল ৮টা–১১টার মধ্যে স্প্রে করুন।
                </p>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-xs sm:text-sm space-y-1.5">
                <strong className="text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" /> সেচ ও নিষ্কাশন পরামর্শ
                </strong>
                <p className="text-slate-700">
                  প্রাকৃতিক বৃষ্টিতে জমির আর্দ্রতা পূরণ হবে—সেচ পাম্প বন্ধ রাখুন এবং নিচু জমির অতিরিক্ত পানি বের হওয়ার নালা পরিষ্কার রাখুন।
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}