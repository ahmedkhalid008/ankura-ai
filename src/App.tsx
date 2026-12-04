import React, { useState, useEffect } from 'react';
import {
  Sprout,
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
  Info,
  ArrowRight,
  Droplets,
  Wind,
  Sun,
  Layers,
  TrendingUp
} from 'lucide-react';

type Tab = 'dashboard' | 'assistant' | 'doctor' | 'planner' | 'weather';

interface FarmerProfile {
  name: string;
  district: string;
  landSize: string;
  soilType: string;
  primaryCrop: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [showProfileModal, setShowProfileModal] = useState(false);

  const [profile, setProfile] = useState<FarmerProfile>({
    name: 'আব্দুল করিম',
    district: 'গাজীপুর (AEZ-28)',
    landSize: '২ বিঘা (৬৬ শতাংশ)',
    soilType: 'দোআঁশ মাটি (Loam)',
    primaryCrop: 'বোরো ধান (BRRI dhan89)'
  });

  // Assistant State
  const [chatInput, setChatInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: `আসসালামু আলাইকুম ${profile.name} ভাই! ${profile.district} অঞ্চলের ${profile.soilType}-তে আপনার ফসলের যেকোনো সমস্যা বা পরামর্শের জন্য প্রশ্ন করুন।`,
      source: 'BARC & DAE Knowledge Base'
    }
  ]);

  // Keep greeting synced when farmer changes name/district/soil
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

  // Crop Doctor State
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

  // Crop Planner State
  const [selectedSeason, setSelectedSeason] = useState<'Rabi' | 'Kharif-1' | 'Kharif-2'>('Rabi');

  // Text-to-Speech (Browser Native Bangla Voice)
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
    return `${profile.name} ভাই, আপনার "${question}" প্রশ্নের প্রেক্ষিতে (${profile.district} অঞ্চলের ${profile.soilType} ও ${profile.landSize} জমির তথ্য অনুযায়ী): সুষম মাত্রায় জৈব ও রাসায়নিক সার ব্যবহার করুন এবং আগামী ২৪ ঘণ্টায় বৃষ্টির সম্ভাবনা থাকায় এখন কীটনাশক স্প্রে করা থেকে বিরত থাকুন।`;
  };

  // Real Browser Web Speech API + Automatic Fallback Demo
  const handleVoiceInput = () => {
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).SpeechRecognition ||
      (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'bn-BD';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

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

        recognition.onend = () => {
          setIsListening(false);
        };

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
      const aiReply = `আপনার ${profile.district}-এর ${profile.soilType} ও বর্তমান আর্দ্র আবহাওয়া অনুযায়ী এটি "ব্যাকটেরিয়াল লিফ ব্লাইট (পাতা পোড়া রোগ)" অথবা নাইট্রোজেনের অভাব হতে পারে। প্রথমে জমির পানি শুকিয়ে ৭ দিন পর বিঘাপ্রতি ৫ কেজি পটাশ সার উপরিপ্রয়োগ করুন।`;
      setMessages((prev) => [
        ...prev,
        { sender: 'user', text: demoQ, source: 'Simulated Voice (bn-BD)' },
        { sender: 'ai', text: aiReply, source: 'BRRI Rice Doctor & DAE Manual' }
      ]);
      speakBangla(aiReply);
    }, 1200);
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
    }, 900);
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
    { id: 'dashboard', label: 'হোম ড্যাশবোর্ড', icon: Home },
    { id: 'assistant', label: 'AI সহায়ক', icon: Mic },
    { id: 'doctor', label: 'ফসল ডাক্তার', icon: Camera },
    { id: 'planner', label: 'ফসল পরিকল্পনা', icon: Calendar },
    { id: 'weather', label: 'আবহাওয়া ও ঝুঁকি', icon: CloudRain }
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Prototype Compliance Banner */}
      <div className="bg-amber-400 text-slate-950 text-xs font-semibold px-4 py-1.5 text-center flex items-center justify-center gap-2">
        <Info className="w-4 h-4 shrink-0" />
        <span>Aethermind 2026 Round 1 Static UI Prototype (Client-Side Interactive Demo — Team মাটির সাথী)</span>
      </div>

      {/* Responsive Top Navigation Bar */}
      <header className="bg-emerald-950 text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 cursor-pointer shrink-0"
          >
            <div className="bg-emerald-500/20 p-2 rounded-xl border border-emerald-400/30">
              <Sprout className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold leading-tight tracking-tight">
                ANKURA AI <span className="text-emerald-300 text-sm font-medium">(অঙ্কুর AI)</span>
              </h1>
              <p className="text-[11px] text-emerald-200 hidden sm:flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {profile.district} • {profile.soilType}
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1.5 bg-emerald-900/70 p-1.5 rounded-2xl border border-emerald-800">
            {navItems.map((nav) => {
              const Icon = nav.icon;
              const active = activeTab === nav.id;
              return (
                <button
                  key={nav.id}
                  onClick={() => setActiveTab(nav.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                    active
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-emerald-100 hover:bg-emerald-800/80'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{nav.label}</span>
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => setShowProfileModal(!showProfileModal)}
            className="bg-emerald-800 hover:bg-emerald-700 px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-2 border border-emerald-600 transition shrink-0"
          >
            <User className="w-4 h-4 text-emerald-300" />
            <span>{profile.name}</span>
          </button>
        </div>
      </header>

      {/* Dynamic Farmer Profile Context Drawer (Now includes Name + Area + Soil + Land Size) */}
      {showProfileModal && (
        <div className="bg-emerald-900 text-white border-b border-emerald-700 shadow-inner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                <Layers className="w-4 h-4" /> কৃষক ও জমির তথ্য পরিবর্তন করুন (Dynamic Farm Context)
              </h2>
              <button
                onClick={() => setShowProfileModal(false)}
                className="text-xs bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 px-3.5 py-1.5 rounded-lg"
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
                  className="w-full bg-emerald-950 border border-emerald-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-400"
                  placeholder="আপনার নাম লিখুন"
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
                <label className="text-emerald-200 block mb-1 font-medium">জমির পরিমাণ</label>
                <select
                  value={profile.landSize}
                  onChange={(e) => setProfile({ ...profile, landSize: e.target.value })}
                  className="w-full bg-emerald-950 border border-emerald-700 rounded-xl p-2.5 text-white"
                >
                  <option value="১ বিঘা (৩৩ শতাংশ)">১ বিঘা (৩৩ শতাংশ)</option>
                  <option value="২ বিঘা (৬৬ শতাংশ)">২ বিঘা (৬৬ শতাংশ)</option>
                  <option value="৫ বিঘা (১.৬৫ একর)">৫ বিঘা (১.৬৫ একর)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Responsive Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-10">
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
                  <div className="bg-emerald-100 w-14 h-14 rounded-2xl flex items-center justify-center text-emerald-700 shrink-0">
                    <Mic className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-base sm:text-lg">AI কৃষি অ্যাসিস্ট্যান্ট</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      বাংলায় কথা বলে বা লিখে যেকোনো কৃষি পরামর্শ নিন
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-emerald-700 shrink-0" />
                </button>

                <button
                  onClick={() => setActiveTab('doctor')}
                  className="bg-white border-2 border-amber-500 rounded-3xl p-5 text-left shadow-sm hover:bg-amber-50/70 transition flex items-center gap-4"
                >
                  <div className="bg-amber-100 w-14 h-14 rounded-2xl flex items-center justify-center text-amber-700 shrink-0">
                    <Camera className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-base sm:text-lg">AI ফসল ডাক্তার</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      আক্রান্ত পাতার ছবি তুলে রোগ ও অনুমোদিত প্রতিকার জানুন
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-amber-600 shrink-0" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div
                onClick={() => setActiveTab('planner')}
                className="md:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm cursor-pointer hover:border-emerald-500 transition"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="bg-emerald-100 p-2 rounded-xl text-emerald-800">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                      স্মার্ট ফসল পরিকল্পনা ও লাভজনকতা (রবি মৌসুম)
                    </h3>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400" />
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                  <strong>{profile.name}</strong>-এর <strong>{profile.district}</strong> অঞ্চলের{' '}
                  <strong>{profile.soilType}</strong> ও <strong>{profile.landSize}</strong> জমির জন্য{' '}
                  <span className="text-emerald-700 font-bold">BRRI dhan89</span> এবং{' '}
                  <span className="text-emerald-700 font-bold">BARI Sarisha-14</span> সবচেয়ে উপযুক্ত।
                </p>
              </div>

              <div className="md:col-span-5 bg-emerald-50 border border-emerald-200 rounded-3xl p-6 flex flex-col justify-center gap-3">
                <div className="flex items-center gap-2.5 text-emerald-900 font-bold text-sm sm:text-base">
                  <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0" />
                  <span>Evidence-Based কৃষি নিরাপত্তা</span>
                </div>
                <p className="text-xs sm:text-sm text-emerald-900/80 leading-relaxed">
                  সব কৃষি পরামর্শ <strong>BARC</strong> ও <strong>কৃষি সম্প্রসারণ অধিদপ্তর (DAE)</strong>-এর অনুমোদিত গাইডলাইন দ্বারা যাচাইকৃত।
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'assistant' && (
          <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden flex flex-col h-[74vh]">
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
                  className={`p-4 rounded-2xl text-sm sm:text-base max-w-[85%] sm:max-w-[75%] ${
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

            <div className="p-4 bg-white border-t border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={handleVoiceInput}
                  className={`px-5 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition shrink-0 ${
                    isListening
                      ? 'bg-red-600 text-white animate-pulse'
                      : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                  {isListening ? 'শুনছি... বাংলায় কথা বলুন' : 'বাংলায় কথা বলুন (Voice)'}
                </button>

                <form onSubmit={handleSendChat} className="flex-1 flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="এখানে বাংলায় আপনার কৃষি প্রশ্ন লিখুন..."
                    className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                  />
                  <button
                    type="submit"
                    className="bg-slate-900 hover:bg-slate-800 text-white px-5 rounded-xl flex items-center justify-center gap-1.5 text-sm font-semibold"
                  >
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">পাঠান</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'doctor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4 h-fit">
              <h2 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <Camera className="w-5 h-5 text-amber-600" /> AI ফসল ডাক্তার (Leaf Diagnosis)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                প্রোটোটাইপ ডেমো দেখতে নিচের যেকোনো একটি নমুনা ফসলের পাতা নির্বাচন করে AI রোগ নির্ণয় পরীক্ষা করুন:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 pt-1">
                <button
                  onClick={() => runSimulatedScan('rice')}
                  className={`p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                    selectedSample === 'rice'
                      ? 'bg-emerald-800 text-white border-emerald-800'
                      : 'bg-slate-50 hover:bg-emerald-50 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm">🌾 ধানের পাতা (Rice Leaf)</div>
                    <div className={`text-xs mt-0.5 ${selectedSample === 'rice' ? 'text-emerald-200' : 'text-slate-500'}`}>
                      বাদামি দাগ রোগের নমুনা (High Confidence)
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  onClick={() => runSimulatedScan('tomato')}
                  className={`p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                    selectedSample === 'tomato'
                      ? 'bg-emerald-800 text-white border-emerald-800'
                      : 'bg-slate-50 hover:bg-emerald-50 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm">🍅 টমেটো পাতা (Tomato Leaf)</div>
                    <div className={`text-xs mt-0.5 ${selectedSample === 'tomato' ? 'text-emerald-200' : 'text-slate-500'}`}>
                      নাবি ধ্বসা রোগের নমুনা (Severe Case)
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  onClick={() => runSimulatedScan('potato')}
                  className={`p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                    selectedSample === 'potato'
                      ? 'bg-emerald-800 text-white border-emerald-800'
                      : 'bg-slate-50 hover:bg-emerald-50 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm">🥔 আলুর পাতা (Potato Leaf)</div>
                    <div className={`text-xs mt-0.5 ${selectedSample === 'potato' ? 'text-emerald-200' : 'text-slate-500'}`}>
                      কম কনফিডেন্স (&lt;70%) সেফটি গার্ডরেইল ডেমো
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              {!scanResult && !isScanning && (
                <div className="bg-white border border-dashed border-slate-300 rounded-3xl p-10 text-center text-slate-500 space-y-2">
                  <Camera className="w-10 h-10 mx-auto text-slate-400" />
                  <p className="text-sm font-semibold">বাম পাশ থেকে একটি নমুনা পাতা নির্বাচন করুন</p>
                  <p className="text-xs">AI রোগের ধরন, তীব্রতা এবং BARC/DAE অনুমোদিত প্রতিকার দেখাবে।</p>
                </div>
              )}

              {isScanning && (
                <div className="bg-white border border-emerald-200 rounded-3xl p-12 text-center space-y-3 shadow-sm">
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
                        scanResult.lowConfidence
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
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
                      <p className="text-slate-700 leading-relaxed">{scanResult.organic}</p>
                    </div>
                    <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200">
                      <strong className="text-amber-900 block mb-1.5">২. অনুমোদিত ব্যবস্থাপনা:</strong>
                      <p className="text-slate-700 leading-relaxed">{scanResult.chemical}</p>
                    </div>
                  </div>

                  <div className="bg-red-50 border border-red-200 rounded-2xl p-3.5 text-xs text-red-900 flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>সতর্কতা:</strong> কীটনাশক বা রাসায়নিক ব্যবহারের পূর্বে নিকটস্থ উপ-সহকারী কৃষি কর্মকর্তার পরামর্শ নিন। ({scanResult.source})
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'planner' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-bold text-slate-900 text-lg">স্মার্ট ফসল ও লাভজনকতা পরিকল্পনা</h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  কৃষক: <strong>{profile.name}</strong> | অঞ্চল: <strong>{profile.district}</strong> | মাটি:{' '}
                  <strong>{profile.soilType}</strong> | জমি: <strong>{profile.landSize}</strong>
                </p>
              </div>

              <div className="flex gap-2">
                {(['Rabi', 'Kharif-1', 'Kharif-2'] as const).map((season) => (
                  <button
                    key={season}
                    onClick={() => setSelectedSeason(season)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition ${
                      selectedSeason === season
                        ? 'bg-emerald-800 text-white border-emerald-800'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50'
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
                    <h3 className="font-bold text-emerald-950 text-base sm:text-lg">{item.crop}</h3>
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full shrink-0">
                      {item.suitability}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600">{item.window}</p>
                  <div className="grid grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                      <span className="text-slate-500 block text-xs">সম্ভাব্য ফলন</span>
                      <strong className="text-slate-900">{item.yield}</strong>
                    </div>
                    <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 text-emerald-900">
                      <span className="text-emerald-700 block text-xs">আর্থিক সম্ভাবনা</span>
                      <strong>{item.profit}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'weather' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 shadow-md flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-slate-400">{profile.district}</p>
                  <h2 className="text-2xl sm:text-3xl font-bold mt-1">২৮°C • ভারী বৃষ্টি</h2>
                </div>
                <CloudRain className="w-12 h-12 text-sky-400" />
              </div>
              <div className="grid grid-cols-3 gap-3 mt-6 text-center text-xs sm:text-sm">
                <div className="bg-white/10 rounded-2xl p-3">
                  <Droplets className="w-5 h-5 mx-auto text-sky-300 mb-1" />
                  <span className="block text-slate-300 text-xs">বৃষ্টিপাত</span>
                  <strong>৪৫ মি.মি.</strong>
                </div>
                <div className="bg-white/10 rounded-2xl p-3">
                  <Wind className="w-5 h-5 mx-auto text-teal-300 mb-1" />
                  <span className="block text-slate-300 text-xs">বাতাস</span>
                  <strong>১৮ কি.মি./ঘ.</strong>
                </div>
                <div className="bg-white/10 rounded-2xl p-3">
                  <Sun className="w-5 h-5 mx-auto text-amber-300 mb-1" />
                  <span className="block text-slate-300 text-xs">আর্দ্রতা</span>
                  <strong>৮৪%</strong>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-bold text-slate-900 text-lg">AI কৃষি আবহাওয়া নির্দেশিকা ({profile.district})</h3>
              <div className="bg-amber-50 border border-amber-300 rounded-2xl p-5 text-xs sm:text-sm space-y-1.5">
                <strong className="text-amber-900 flex items-center gap-2 text-sm sm:text-base">
                  <AlertTriangle className="w-5 h-5 text-amber-600" /> স্প্রে সতর্কতা (Spraying Alert)
                </strong>
                <p className="text-slate-700 leading-relaxed">
                  আগামী ৬ ঘণ্টার মধ্যে বৃষ্টির সম্ভাবনা ৮০%। এখন বালাইনাশক স্প্রে করলে ওষুধ ধুয়ে নষ্ট হয়ে যাবে। আগামীকাল সকাল ৮টা–১১টার মধ্যে স্প্রে করুন।
                </p>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-xs sm:text-sm space-y-1.5">
                <strong className="text-emerald-900 flex items-center gap-2 text-sm sm:text-base">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" /> সেচ ও নিষ্কাশন পরামর্শ
                </strong>
                <p className="text-slate-700 leading-relaxed">
                  প্রাকৃতিক বৃষ্টিতে জমির আর্দ্রতা পূরণ হবে—সেচ পাম্প বন্ধ রাখুন এবং নিচু জমির অতিরিক্ত পানি বের হওয়ার নালা পরিষ্কার রাখুন।
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile-Only Bottom Navigation Bar */}
      <nav className="md:hidden bg-white border-t border-slate-200 px-2 py-2 flex justify-around items-center fixed bottom-0 left-0 right-0 z-30 shadow-lg">
        {navItems.map((nav) => {
          const Icon = nav.icon;
          const active = activeTab === nav.id;
          return (
            <button
              key={nav.id}
              onClick={() => setActiveTab(nav.id)}
              className={`flex flex-col items-center px-2.5 py-1 rounded-xl text-[11px] font-semibold transition ${
                active ? 'text-emerald-800 bg-emerald-50' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 mb-0.5 ${active ? 'text-emerald-700' : ''}`} />
              <span>{nav.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}