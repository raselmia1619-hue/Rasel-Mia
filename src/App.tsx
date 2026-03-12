/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Home, 
  BookOpen, 
  Clock, 
  MessageSquare, 
  Settings, 
  Moon, 
  Sun, 
  Compass, 
  Heart, 
  Search,
  ChevronRight,
  User,
  Bell,
  Calendar,
  Book,
  Mic,
  Send,
  Volume2,
  Copy,
  Share2,
  RotateCcw,
  StickyNote,
  Play,
  Pause,
  Plus,
  Trash2,
  Library
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { UserProfile, Madhab, PrayerTimes, Surah, Ayah, Note, HadithCollection } from './types';
import { translations, Language } from './translations';

// --- Components ---

const BottomNav = ({ activeTab, setActiveTab, t }: { activeTab: string, setActiveTab: (tab: string) => void, t: any }) => {
  const tabs = [
    { id: 'home', icon: Home, label: t.home },
    { id: 'quran', icon: BookOpen, label: t.quran },
    { id: 'prayer', icon: Clock, label: t.prayer },
    { id: 'dhikr', icon: Heart, label: t.dhikr },
    { id: 'mufti', icon: MessageSquare, label: t.mufti },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-navy-surface border-t border-gold-rich/20 px-4 py-2 flex justify-around items-center z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center p-2 transition-colors ${
            activeTab === tab.id ? 'text-gold-rich' : 'text-ivory-white/50'
          }`}
        >
          <tab.icon size={24} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
          <span className="text-[10px] mt-1 font-medium uppercase tracking-wider">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

const Header = ({ title, showProfile = true }: { title: string, showProfile?: boolean }) => (
  <header className="sticky top-0 bg-navy-dark/80 backdrop-blur-md px-6 py-4 flex justify-between items-center z-40 border-b border-gold-rich/10">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center shadow-lg shadow-gold-rich/20">
        <Moon className="text-navy-dark fill-navy-dark" size={20} />
      </div>
      <h1 className="text-xl font-bold text-gold-rich tracking-tight font-amiri">{title}</h1>
    </div>
    {showProfile && (
      <div className="flex gap-4">
        <button className="text-ivory-white/70 hover:text-gold-rich transition-colors">
          <Bell size={22} />
        </button>
        <button className="text-ivory-white/70 hover:text-gold-rich transition-colors">
          <User size={22} />
        </button>
      </div>
    )}
  </header>
);

// --- Modules ---

const HomeModule = ({ user, t }: { user: UserProfile, t: any }) => {
  const [hijriDate, setHijriDate] = useState('12 Ramadan 1447');
  const [gregorianDate, setGregorianDate] = useState('Thursday, 12 March 2026');

  return (
    <div className="p-6 space-y-6 pb-24 islamic-pattern min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1"
      >
        <p className="text-ivory-white/60 text-sm font-medium">{t.greeting},</p>
        <h2 className="text-3xl font-bold text-ivory-white">{user.name || t.appName}</h2>
      </motion.div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-4 rounded-2xl border-l-4 border-gold-rich">
          <p className="text-[10px] uppercase tracking-widest text-gold-rich font-bold">{t.hijriDate}</p>
          <p className="text-lg font-bold mt-1">{hijriDate}</p>
        </div>
        <div className="glass-card p-4 rounded-2xl border-l-4 border-sage-soft">
          <p className="text-[10px] uppercase tracking-widest text-sage-soft font-bold">{t.gregorian}</p>
          <p className="text-sm font-medium mt-1 leading-tight">{gregorianDate}</p>
        </div>
      </div>

      {/* Ayah of the Day */}
      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="glass-card p-6 rounded-3xl relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <BookOpen size={80} className="text-gold-rich" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-gold-rich animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-gold-rich">{t.ayahOfDay}</span>
          </div>
          <p className="text-2xl text-right font-quran leading-relaxed mb-4 text-ivory-white">
            فَإِنَّ مَعَ الْعُسْرِ يُسْرًا
          </p>
          <p className="text-sm text-ivory-white/80 italic leading-relaxed">
            "For indeed, with hardship [will be] ease."
          </p>
          <p className="text-[10px] mt-3 text-gold-rich/70 font-bold uppercase tracking-widest">Surah Ash-Sharh [94:5]</p>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: Compass, label: t.qiblaFinder.split(' ')[0], color: 'bg-blue-500/20 text-blue-400' },
          { icon: Heart, label: t.dhikr, color: 'bg-rose-500/20 text-rose-400' },
          { icon: Calendar, label: 'Events', color: 'bg-amber-500/20 text-amber-400' },
          { icon: Book, label: 'Library', color: 'bg-emerald-500/20 text-emerald-400' },
        ].map((item, i) => (
          <button key={i} className="flex flex-col items-center gap-2">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.color} border border-white/5 shadow-lg`}>
              <item.icon size={24} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-tighter text-ivory-white/60">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Prayer Times Widget */}
      <div className="glass-card rounded-3xl overflow-hidden">
        <div className="bg-gold-rich/10 px-6 py-3 border-b border-gold-rich/10 flex justify-between items-center">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-rich">{t.nextPrayer}: Dhuhr</span>
          <span className="text-xs font-bold text-ivory-white/60">In 2h 15m</span>
        </div>
        <div className="p-4 grid grid-cols-5 gap-2">
          {[t.fajr, t.dhuhr, t.asr, t.maghrib, t.isha].map((p, i) => (
            <div key={p} className={`flex flex-col items-center p-2 rounded-xl transition-colors ${i === 1 ? 'bg-gold-rich/20 border border-gold-rich/30' : ''}`}>
              <span className="text-[10px] text-ivory-white/40 font-bold uppercase mb-1">{p}</span>
              <span className={`text-xs font-bold ${i === 1 ? 'text-gold-rich' : 'text-ivory-white'}`}>
                {['05:12', '12:34', '15:45', '18:12', '19:45'][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const QuranModule = ({ t }: { t: any }) => {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [playingSurah, setPlayingSurah] = useState<number | null>(null);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    fetch('https://api.alquran.cloud/v1/surah')
      .then(res => res.json())
      .then(data => {
        setSurahs(data.data);
        setLoading(false);
      });
  }, []);

  const toggleTilwat = (surahNumber: number) => {
    if (playingSurah === surahNumber) {
      audioRef.current?.pause();
      setPlayingSurah(null);
    } else {
      if (audioRef.current) {
        audioRef.current.src = `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${surahNumber}.mp3`;
        audioRef.current.play();
        setPlayingSurah(surahNumber);
      }
    }
  };

  return (
    <div className="p-6 pb-24 space-y-4">
      <audio ref={audioRef} onEnded={() => setPlayingSurah(null)} />
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory-white/40" size={20} />
        <input 
          type="text" 
          placeholder={t.searchPlaceholder} 
          className="w-full bg-navy-surface border border-gold-rich/20 rounded-2xl py-4 pl-12 pr-4 text-ivory-white focus:outline-none focus:border-gold-rich transition-colors"
        />
      </div>

      <div className="flex gap-4 mb-6 overflow-x-auto pb-2 no-scrollbar">
        {[t.surah, t.juz, t.bookmarks, t.lastRead].map((tab) => (
          <button key={tab} className="px-6 py-2 rounded-full bg-navy-surface border border-gold-rich/10 text-xs font-bold whitespace-nowrap hover:bg-gold-rich hover:text-navy-dark transition-all">
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {loading ? (
          Array(10).fill(0).map((_, i) => (
            <div key={i} className="h-20 bg-navy-surface/50 rounded-2xl animate-pulse" />
          ))
        ) : (
          surahs.map((surah) => (
            <motion.div 
              key={surah.number}
              whileTap={{ scale: 0.98 }}
              className="w-full glass-card p-4 rounded-2xl flex items-center justify-between group hover:border-gold-rich/50 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold-rich/10 border border-gold-rich/20 flex items-center justify-center text-gold-rich font-bold text-sm">
                  {surah.number}
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-ivory-white group-hover:text-gold-rich transition-colors">{surah.englishName}</h3>
                  <p className="text-[10px] text-ivory-white/40 uppercase tracking-widest font-bold">
                    {surah.revelationType} • {surah.numberOfAyahs} Ayahs
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => toggleTilwat(surah.number)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    playingSurah === surah.number ? 'bg-gold-rich text-navy-dark' : 'bg-navy-dark border border-gold-rich/20 text-gold-rich'
                  }`}
                >
                  {playingSurah === surah.number ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <button className="w-10 h-10 rounded-full bg-navy-dark border border-gold-rich/20 flex items-center justify-center text-gold-rich hover:bg-gold-rich hover:text-navy-dark transition-all">
                  <StickyNote size={18} />
                </button>
                <div className="text-right ml-2">
                  <p className="text-xl font-amiri text-gold-rich">{surah.name}</p>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

const PrayerModule = () => {
  return (
    <div className="p-6 pb-24 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-bold text-gold-rich font-amiri">Qibla Finder</h2>
        <p className="text-ivory-white/60 text-sm">Rotate your phone to find the Kaaba</p>
      </div>

      <div className="flex justify-center py-10">
        <div className="relative w-64 h-64 rounded-full border-4 border-gold-rich/20 flex items-center justify-center shadow-2xl shadow-gold-rich/10">
          <div className="absolute inset-0 rounded-full border border-gold-rich/5 animate-ping" />
          <Compass size={120} className="text-gold-rich" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold-rich text-navy-dark px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            Mecca
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-ivory-white flex items-center gap-2">
          <Clock size={20} className="text-gold-rich" />
          Prayer Times
        </h3>
        <div className="space-y-3">
          {[
            { name: 'Fajr', time: '05:12 AM', status: 'Passed' },
            { name: 'Sunrise', time: '06:34 AM', status: 'Passed' },
            { name: 'Dhuhr', time: '12:34 PM', status: 'Current', active: true },
            { name: 'Asr', time: '03:45 PM', status: 'Upcoming' },
            { name: 'Maghrib', time: '06:12 PM', status: 'Upcoming' },
            { name: 'Isha', time: '07:45 PM', status: 'Upcoming' },
          ].map((p) => (
            <div key={p.name} className={`glass-card p-4 rounded-2xl flex justify-between items-center ${p.active ? 'border-gold-rich bg-gold-rich/5' : ''}`}>
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${p.active ? 'bg-gold-rich animate-pulse' : 'bg-ivory-white/20'}`} />
                <span className={`font-bold ${p.active ? 'text-gold-rich' : 'text-ivory-white'}`}>{p.name}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-ivory-white/80">{p.time}</span>
                <Bell size={16} className={p.active ? 'text-gold-rich' : 'text-ivory-white/30'} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AskMuftiModule = ({ t }: { t: any }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: t.askMuftiGreeting }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const model = ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: `You are "Mufti AI", a knowledgeable Islamic scholar assistant. 
          1. Always begin responses with "Bismillah" or relevant Islamic greeting.
          2. Cite specific Quran verses (Surah name + Ayah number) and provide Arabic text + translation.
          3. Cite specific Hadith (book name + hadith number + grading).
          4. Mention scholars or madhab for Fiqh matters.
          5. Present all 4 madhab opinions for controversial matters.
          6. Always say "Allahu A'lam" when uncertain.
          7. NEVER issue fatawa on extremely sensitive modern issues.
          8. Respond in the same language the user writes in.
          9. Tone: Respectful, scholarly, compassionate.
          10. Aqeedah: Sunni Ash'ari/Maturidi.`,
        }
      });

      const response = await model;
      setMessages(prev => [...prev, { role: 'bot', text: response.text || 'I apologize, I could not process that request. Allahu A\'lam.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: 'An error occurred while connecting to the knowledge base. Please try again later.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
        {messages.map((msg, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] p-4 rounded-2xl shadow-lg ${
              msg.role === 'user' 
                ? 'bg-gold-rich text-navy-dark font-bold rounded-tr-none' 
                : 'glass-card text-ivory-white rounded-tl-none border-l-4 border-gold-rich'
            }`}>
              {msg.role === 'bot' && (
                <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/10">
                  <div className="w-6 h-6 rounded-full gold-gradient flex items-center justify-center">
                    <Moon size={12} className="text-navy-dark fill-navy-dark" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold-rich">Mufti AI</span>
                </div>
              )}
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              {msg.role === 'bot' && (
                <div className="flex gap-3 mt-4 pt-2 border-t border-white/5">
                  <button className="text-ivory-white/40 hover:text-gold-rich transition-colors"><Copy size={14} /></button>
                  <button className="text-ivory-white/40 hover:text-gold-rich transition-colors"><Share2 size={14} /></button>
                  <button className="text-ivory-white/40 hover:text-gold-rich transition-colors"><Volume2 size={14} /></button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="glass-card p-4 rounded-2xl rounded-tl-none flex gap-2 items-center">
              <span className="w-2 h-2 bg-gold-rich rounded-full animate-bounce" />
              <span className="w-2 h-2 bg-gold-rich rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 bg-gold-rich rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-navy-surface border-t border-gold-rich/10">
        <div className="flex gap-2">
          <button className="w-12 h-12 rounded-xl bg-navy-dark border border-gold-rich/20 flex items-center justify-center text-gold-rich hover:bg-gold-rich hover:text-navy-dark transition-all">
            <Mic size={20} />
          </button>
          <div className="flex-1 relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t.askMuftiPlaceholder} 
              className="w-full h-12 bg-navy-dark border border-gold-rich/20 rounded-xl px-4 text-sm text-ivory-white focus:outline-none focus:border-gold-rich transition-all"
            />
            <button 
              onClick={handleSend}
              disabled={loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-navy-dark disabled:opacity-50"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
        <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar pb-1">
          {['Is this Halal?', 'Find a Dua', 'Explain Ayah', 'Hadith on Patience'].map(q => (
            <button 
              key={q}
              onClick={() => setInput(q)}
              className="px-3 py-1 rounded-lg bg-navy-dark border border-white/5 text-[10px] font-bold text-ivory-white/60 whitespace-nowrap hover:border-gold-rich/30 transition-all"
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const SettingsModule = ({ user, setUser, t }: { user: UserProfile, setUser: (u: UserProfile) => void, t: any }) => {
  return (
    <div className="p-6 pb-24 space-y-8">
      <div className="flex flex-col items-center gap-4 py-6">
        <div className="w-24 h-24 rounded-full border-2 border-gold-rich p-1">
          <div className="w-full h-full rounded-full bg-navy-surface flex items-center justify-center overflow-hidden">
            <User size={48} className="text-gold-rich" />
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold text-ivory-white">{user.name || t.appName}</h2>
          <p className="text-xs text-gold-rich font-bold uppercase tracking-widest">{user.madhab} Madhab</p>
        </div>
      </div>

      <div className="space-y-6">
        <section className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-ivory-white/40 ml-2">{t.settings}</h3>
          <div className="glass-card rounded-2xl overflow-hidden divide-y divide-white/5">
            <button 
              onClick={() => setUser({ ...user, language: user.language === 'en' ? 'bn' : 'en' })}
              className="w-full px-4 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded bg-gold-rich/20 flex items-center justify-center text-gold-rich text-[10px] font-bold">
                  {user.language.toUpperCase()}
                </div>
                <span className="text-sm font-medium">Language / ভাষা</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gold-rich font-bold">{user.language === 'en' ? 'English' : 'বাংলা'}</span>
                <ChevronRight size={14} className="text-ivory-white/20" />
              </div>
            </button>
            {[
              { icon: User, label: t.editProfile, value: user.name },
              { icon: Book, label: t.madhabSelection, value: user.madhab },
              { icon: Volume2, label: t.azanSound, value: 'Makkah' },
              { icon: Moon, label: t.theme, value: 'Dark Mode' },
            ].map((item) => (
              <button key={item.label} className="w-full px-4 py-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <item.icon size={18} className="text-gold-rich" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-ivory-white/40">{item.value}</span>
                  <ChevronRight size={14} className="text-ivory-white/20" />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-ivory-white/40 ml-2">{t.support}</h3>
          <div className="glass-card rounded-2xl overflow-hidden divide-y divide-white/5">
            {[
              { icon: Heart, label: t.donate },
              { icon: Share2, label: t.share },
              { icon: RotateCcw, label: t.restore },
            ].map((item) => (
              <button key={item.label} className="w-full px-4 py-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <item.icon size={18} className="text-gold-rich" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                <ChevronRight size={14} className="text-ivory-white/20" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const HadithModule = ({ t }: { t: any }) => {
  const collections: HadithCollection[] = [
    { id: 'bukhari', name: t.bukhari, totalHadith: 7563, description: 'The most authentic collection of Hadith.' },
    { id: 'muslim', name: t.muslim, totalHadith: 7500, description: 'Second most authentic collection.' },
    { id: 'abudawud', name: t.abudawud, totalHadith: 5274, description: 'Focuses on legal rulings (Fiqh).' },
    { id: 'tirmidhi', name: t.tirmidhi, totalHadith: 4400, description: 'Includes detailed grading of Hadith.' },
    { id: 'nasai', name: t.nasai, totalHadith: 5758, description: 'Known for its rigorous selection criteria.' },
    { id: 'ibnmajah', name: t.ibnmajah, totalHadith: 4341, description: 'Covers a wide range of topics.' },
  ];

  return (
    <div className="p-6 pb-24 space-y-6">
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory-white/40" size={20} />
        <input 
          type="text" 
          placeholder={t.searchPlaceholder} 
          className="w-full bg-navy-surface border border-gold-rich/20 rounded-2xl py-4 pl-12 pr-4 text-ivory-white focus:outline-none focus:border-gold-rich transition-colors"
        />
      </div>

      <h2 className="text-xl font-bold text-gold-rich font-amiri">{t.hadithCollections}</h2>

      <div className="grid grid-cols-1 gap-4">
        {collections.map((col) => (
          <motion.button 
            key={col.id}
            whileTap={{ scale: 0.98 }}
            className="w-full glass-card p-5 rounded-2xl text-left hover:border-gold-rich/50 transition-all group"
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg text-ivory-white group-hover:text-gold-rich transition-colors">{col.name}</h3>
              <span className="text-[10px] bg-gold-rich/10 text-gold-rich px-2 py-1 rounded-full font-bold">
                {col.totalHadith} Hadiths
              </span>
            </div>
            <p className="text-sm text-ivory-white/60 leading-relaxed">{col.description}</p>
            <div className="mt-4 flex justify-end">
              <ChevronRight size={18} className="text-gold-rich/40 group-hover:text-gold-rich transition-colors" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

const NotesModule = ({ t }: { t: any }) => {
  const [notes, setNotes] = useState<Note[]>([
    { id: '1', title: 'Reflection on Surah Al-Kahf', content: 'The story of the people of the cave teaches us about the power of faith and Allah\'s protection.', timestamp: Date.now(), reference: 'Surah 18' },
  ]);

  return (
    <div className="p-6 pb-24 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gold-rich font-amiri">{t.notes}</h2>
        <button className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-navy-dark shadow-lg shadow-gold-rich/20">
          <Plus size={20} />
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <StickyNote size={64} className="text-ivory-white/10" />
          <p className="text-ivory-white/40">{t.noNotes}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notes.map((note) => (
            <div key={note.id} className="glass-card p-5 rounded-2xl space-y-3 relative group">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-ivory-white">{note.title}</h3>
                <button className="text-ivory-white/20 hover:text-red-400 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
              <p className="text-sm text-ivory-white/70 leading-relaxed">{note.content}</p>
              <div className="flex justify-between items-center pt-2 border-t border-white/5">
                <span className="text-[10px] text-gold-rich font-bold uppercase tracking-widest">{note.reference}</span>
                <span className="text-[10px] text-ivory-white/30">{new Date(note.timestamp).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const DhikrModule = ({ t }: { t: any }) => {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [selectedDhikr, setSelectedDhikr] = useState('SubhanAllah');

  const dhikrs = [
    { name: 'SubhanAllah', arabic: 'سُবْحَانَ ٱللَّٰهِ', translation: t.language === 'bn' ? 'আল্লাহর মহিমা' : 'Glory be to Allah' },
    { name: 'Alhamdulillah', arabic: 'ٱلْحَمْدُ لِلَّٰهِ', translation: t.language === 'bn' ? 'আল্লাহর প্রশংসা' : 'Praise be to Allah' },
    { name: 'Allahu Akbar', arabic: 'ٱللَّٰهُ أَكْبَرُ', translation: t.language === 'bn' ? 'আল্লাহ সর্বশ্রেষ্ঠ' : 'Allah is the Greatest' },
    { name: 'La ilaha illallah', arabic: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ', translation: t.language === 'bn' ? 'আল্লাহ ছাড়া কোনো উপাস্য নেই' : 'There is no god but Allah' },
  ];

  const handleIncrement = () => {
    setCount(prev => prev + 1);
    if (navigator.vibrate) navigator.vibrate(50);
  };

  const handleReset = () => setCount(0);

  return (
    <div className="p-6 pb-24 space-y-8 flex flex-col items-center">
      <div className="w-full space-y-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {dhikrs.map((d) => (
            <button 
              key={d.name}
              onClick={() => { setSelectedDhikr(d.name); handleReset(); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedDhikr === d.name ? 'bg-gold-rich text-navy-dark' : 'bg-navy-surface border border-white/5 text-ivory-white/60'
              }`}
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>

      <div className="text-center space-y-4 py-6">
        <h2 className="text-4xl font-amiri text-gold-rich">{dhikrs.find(d => d.name === selectedDhikr)?.arabic}</h2>
        <p className="text-ivory-white/60 italic">{dhikrs.find(d => d.name === selectedDhikr)?.translation}</p>
      </div>

      <div className="relative w-64 h-64 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="110"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            className="text-white/5"
          />
          <circle
            cx="128"
            cy="128"
            r="110"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={2 * Math.PI * 110}
            strokeDashoffset={2 * Math.PI * 110 * (1 - Math.min(count / target, 1))}
            strokeLinecap="round"
            className="text-gold-rich transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-6xl font-bold text-ivory-white">{count}</span>
          <span className="text-sm font-bold text-gold-rich/50 uppercase tracking-widest mt-2">{t.target}: {target}</span>
        </div>
      </div>

      <div className="flex gap-6">
        <button 
          onClick={handleReset}
          className="w-16 h-16 rounded-full bg-navy-surface border border-white/10 flex items-center justify-center text-ivory-white/40 hover:text-gold-rich transition-all"
        >
          <RotateCcw size={24} />
        </button>
        <button 
          onClick={handleIncrement}
          className="w-24 h-24 rounded-full gold-gradient shadow-xl shadow-gold-rich/20 flex items-center justify-center text-navy-dark active:scale-95 transition-all"
        >
          <span className="text-2xl font-black">{t.tap}</span>
        </button>
        <button 
          onClick={() => setTarget(prev => prev === 33 ? 99 : 33)}
          className="w-16 h-16 rounded-full bg-navy-surface border border-white/10 flex items-center justify-center text-ivory-white/40 hover:text-gold-rich transition-all font-bold text-xs"
        >
          {target}
        </button>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState<UserProfile>({
    name: 'Abdullah',
    madhab: 'Hanafi',
    language: 'English'
  });
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-navy-dark flex flex-col items-center justify-center z-[100] islamic-pattern">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-center space-y-8"
        >
          <div className="relative">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-48 h-48 rounded-full border border-gold-rich/20 flex items-center justify-center"
            >
              <div className="w-40 h-40 rounded-full border border-gold-rich/40 flex items-center justify-center" />
            </motion.div>
            <div className="absolute inset-0 flex items-center justify-center">
              <h1 className="text-6xl font-amiri text-gold-rich drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]">
                بِسْمِ اللَّهِ
              </h1>
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter text-ivory-white">FAITHFUL SOUL</h2>
            <p className="text-gold-rich text-xs font-bold uppercase tracking-[0.3em]">Your Islamic Companion</p>
          </div>
        </motion.div>
      </div>
    );
  }

  const renderModule = () => {
    const t = translations[user.language as Language] || translations.en;
    switch (activeTab) {
      case 'home': return <HomeModule user={user} t={t} />;
      case 'quran': return <QuranModule t={t} />;
      case 'prayer': return <PrayerModule />;
      case 'hadith': return <HadithModule t={t} />;
      case 'notes': return <NotesModule t={t} />;
      case 'mufti': return <AskMuftiModule t={t} />;
      case 'settings': return <SettingsModule user={user} setUser={setUser} t={t} />;
      default: return <HomeModule user={user} t={t} />;
    }
  };

  const getTitle = () => {
    const t = translations[user.language as Language] || translations.en;
    switch (activeTab) {
      case 'home': return t.appName;
      case 'quran': return t.quran;
      case 'prayer': return t.prayer;
      case 'hadith': return t.hadithCollections;
      case 'notes': return t.notes;
      case 'mufti': return t.mufti;
      case 'settings': return t.settings;
      default: return t.appName;
    }
  };

  const tabs = [
    { id: 'home', icon: Home, label: translations[user.language as Language]?.home || 'Home' },
    { id: 'quran', icon: BookOpen, label: translations[user.language as Language]?.quran || 'Quran' },
    { id: 'hadith', icon: Library, label: translations[user.language as Language]?.hadithCollections.split(' ')[0] || 'Hadith' },
    { id: 'notes', icon: StickyNote, label: translations[user.language as Language]?.notes || 'Notes' },
    { id: 'mufti', icon: MessageSquare, label: translations[user.language as Language]?.mufti || 'Ask Mufti' },
  ];

  return (
    <div className="min-h-screen bg-navy-dark text-ivory-white font-nunito selection:bg-gold-rich selection:text-navy-dark">
      <Header title={getTitle()} />
      <main className="max-w-md mx-auto relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderModule()}
          </motion.div>
        </AnimatePresence>
      </main>
      
      <nav className="fixed bottom-0 left-0 right-0 bg-navy-surface border-t border-gold-rich/20 px-2 py-2 flex justify-around items-center z-50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center p-2 transition-colors ${
              activeTab === tab.id ? 'text-gold-rich' : 'text-ivory-white/50'
            }`}
          >
            <tab.icon size={20} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
            <span className="text-[8px] mt-1 font-bold uppercase tracking-wider">{tab.label}</span>
          </button>
        ))}
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center p-2 transition-colors ${
            activeTab === 'settings' ? 'text-gold-rich' : 'text-ivory-white/50'
          }`}
        >
          <Settings size={20} strokeWidth={activeTab === 'settings' ? 2.5 : 2} />
          <span className="text-[8px] mt-1 font-bold uppercase tracking-wider">Settings</span>
        </button>
      </nav>
    </div>
  );
}
