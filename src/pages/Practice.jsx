import React, { useState } from 'react';
import { motion } from 'framer-motion';
import LESSONS from '../data/lessons';
import Flashcard from '../components/Flashcard';

const allItems = LESSONS.flatMap(l => l.items);

// SVG Icons
const BookIcon = () => (
  <svg width="24px" height="24px" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path fill="#F9EBB2" d="M56,62H10c-2.209,0-4-1.791-4-4s1.791-4,4-4h46V62z"/>
      <g>
        <path fill="#45AAB8" d="M6,4v49.537C7.062,52.584,8.461,52,10,52h2V2H8C6.896,2,6,2.896,6,4z"/>
        <path fill="#45AAB8" d="M56,2H14v50h42h2v-2V4C58,2.896,57.104,2,56,2z"/>
      </g>
      <g>
        <path fill="#394240" d="M60,52V4c0-2.211-1.789-4-4-4H8C5.789,0,4,1.789,4,4v54c0,3.313,2.687,6,6,6h49c0.553,0,1-0.447,1-1
          s-0.447-1-1-1h-1v-8C59.104,54,60,53.104,60,52z M6,4c0-1.104,0.896-2,2-2h4v50h-2c-1.539,0-2.938,0.584-4,1.537V4z M56,62H10
          c-2.209,0-4-1.791-4-4s1.791-4,4-4h46V62z M56,52H14V2h42c1.104,0,2,0.896,2,2v46v2H56z"/>
        <path fill="#394240" d="M43,26H23c-0.553,0-1,0.447-1,1s0.447,1,1,1h20c0.553,0,1-0.447,1-1S43.553,26,43,26z"/>
        <path fill="#394240" d="M49,20H23c-0.553,0-1,0.447-1,1s0.447,1,1,1h26c0.553,0,1-0.447,1-1S49.553,20,49,20z"/>
        <path fill="#394240" d="M23,16h12c0.553,0,1-0.447,1-1s-0.447-1-1-1H23c-0.553,0-1,0.447-1,1S22.447,16,23,16z"/>
      </g>
      <path opacity="0.2" fill="#231F20" d="M6,4v49.537C7.062,52.584,8.461,52,10,52h2V2H8C6.896,2,6,2.896,6,4z"/>
    </g>
  </svg>
);

const CheckmarkIcon = () => (
  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M8.71597 3.20277C8.98843 2.93241 9.43017 2.93241 9.70263 3.20277L11.5631 5.04893C11.7626 5.24692 11.8223 5.5447 11.7143 5.8034C11.6063 6.06209 11.352 6.23077 11.0698 6.23077H9.2093C5.99834 6.23077 3.39535 8.81374 3.39535 12C3.39535 15.1862 5.99857 17.7692 9.20956 17.7692H9.67442C10.0597 17.7692 10.3721 18.0792 10.3721 18.4615C10.3721 18.8439 10.0597 19.1538 9.67442 19.1538H9.20956C5.22801 19.1538 2 15.951 2 12C2 8.04904 5.22771 4.84615 9.2093 4.84615H9.38543L8.71597 4.18184C8.44351 3.91148 8.44351 3.47314 8.71597 3.20277Z" fill="white"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M13.6279 5.53846C13.6279 5.15611 13.9403 4.84615 14.3256 4.84615H14.7907C18.7723 4.84615 22 8.04904 22 12C22 15.951 18.7723 19.1538 14.7907 19.1538H14.6146L15.284 19.8182C15.5565 20.0885 15.5565 20.5269 15.284 20.7972C15.0116 21.0676 14.5698 21.0676 14.2974 20.7972L12.4369 18.9511C12.2374 18.7531 12.1777 18.4553 12.2857 18.1966C12.3937 17.9379 12.6481 17.7692 12.9302 17.7692H14.7907C18.0017 17.7692 20.6047 15.1863 20.6047 12C20.6047 8.81374 18.0017 6.23077 14.7907 6.23077H14.3256C13.9403 6.23077 13.6279 5.92081 13.6279 5.53846Z" fill="white"/>
    <g opacity="0.5">
      <path d="M5.48828 11.9999C5.48828 9.96072 7.1542 8.30762 9.20921 8.30762H14.7906C16.8456 8.30762 18.5115 9.96072 18.5115 11.9999C18.5115 14.0391 16.8456 15.6922 14.7906 15.6922H9.20921C7.1542 15.6922 5.48828 14.0391 5.48828 11.9999Z" fill="white"/>
    </g>
  </svg>
);

const HourglassIcon = () => (
  <svg width="24px" height="24px" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <g>
      <rect x="94.465" y="8.688" fill="#8DE0A8" width="322.826" height="46.59"/>
      <rect x="94.465" y="456.734" fill="#8DE0A8" width="322.826" height="46.59"/>
    </g>
    <g>
      <rect x="94.465" y="8.688" fill="#7BC690" width="65.344" height="46.59"/>
      <rect x="94.465" y="456.734" fill="#7BC690" width="65.344" height="46.59"/>
    </g>
    <path fill="#CFDCE5" d="M125.326,456.728v-65.95c-0.775-66.267,47.83-121.329,111.314-130.702
      c-62.984-9.301-111.322-63.573-111.322-129.141V55.272h261.1v74.101c0.775,66.267-47.83,121.329-111.314,130.704
      c62.984,9.301,111.322,63.573,111.322,129.141v67.511H125.326z"/>
    <path fill="#BAC6CC" d="M272.55,260.075c-62.984-9.301-111.322-63.573-111.322-129.141V55.272h-35.91v75.662
      c0,65.568,48.339,119.842,111.322,129.141c-63.483,9.374-112.087,64.436-111.313,130.702v65.95h35.91v-65.95
      C160.462,324.512,209.066,269.45,272.55,260.075z"/>
    <path fill="#FCD577" d="M364.759,456.728c0-60.137-48.75-108.887-108.887-108.887s-108.887,48.75-108.887,108.887"/>
    <path fill="#EAC36E" d="M272.09,349.044c-5.291-0.79-10.706-1.204-16.217-1.204c-60.137,0-108.887,48.75-108.887,108.887
      h32.434C179.42,402.103,219.646,356.876,272.09,349.044z"/>
    <polygon fill="#FCD577" points="204.411,138.986 220.447,247.235 246.133,219.604 276.483,247.817 318.203,202.938 
      287.854,174.725 313.54,147.095 "/>
    <circle cx="306.968" cy="407.167" r="8.688"/>
    <circle cx="293.068" cy="430.335" r="8.688"/>
    <circle cx="319.907" cy="429.176" r="8.688"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="24px" height="24px" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <g>
      <rect x="78.819" y="179.128" fill="#CCCCCC" width="56.453" height="153.733"/>
      <rect x="37.124" y="200.842" fill="#CCCCCC" width="41.69" height="110.304"/>
    </g>
    <g>
      <rect x="135.272" y="241.67" fill="#FFFFFF" width="244.934" height="28.66"/>
      <rect x="10.199" y="241.67" fill="#FFFFFF" width="26.925" height="28.66"/>
      <rect x="474.875" y="241.67" fill="#FFFFFF" width="26.925" height="28.66"/>
    </g>
    <g>
      <rect x="380.206" y="179.128" fill="#CCCCCC" width="52.982" height="153.733"/>
      <rect x="433.181" y="200.842" fill="#CCCCCC" width="41.69" height="110.304"/>
    </g>
  </svg>
);

const SpeakerIcon = () => (
  <svg width="24px" height="24px" viewBox="0 -12 104 104" xmlns="http://www.w3.org/2000/svg">
    <path d="M15,53 L2.99942248,53 C1.34288718,53 0,51.6526814 0,49.9999809 L0,26.0000191 L0,26.0000191 C0,24.3431543 1.34435073,23 2.99942248,23 L15,23" fill="#FFFFFF"/>
    <path d="M41.1547359,0.941677165 C43.2784166,-0.827905208 45,-0.0318034532 45,2.72842698 L45,73.0157762 C45,75.7721532 43.2793189,76.5728602 41.1547359,74.802526 L15,53.0087794 L15,22.7354238 L41.1547359,0.941677165 Z" fill="#B4DAF3"/>
    <path d="M73,75.1369725 C88.5904175,70.0307768 99.8510697,55.363628 99.8510697,38.0664131 C99.8510697,20.7738776 88.5965095,6.10998553 73.0126522,1" fill="none" stroke="#263238" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M67,61.4633961 C77.3361812,58.7887497 84.9700853,49.3994824 84.9700853,38.2272212 C84.9700853,27.0673922 77.3531613,17.6865911 67.0344952,15" fill="none" stroke="#263238" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M60,48 L60,48 C60.7092383,48 61.4012316,47.9261654 62.0687127,47.7857633 C66.5989154,46.8328525 70,42.8136092 70,38 C70,33.1154054 66.4978654,29.0487782 61.8675653,28.1740873 C61.2625401,28.0597945 60.6382529,28 60,28" fill="none" stroke="#263238" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ShuffleIcon = () => (
  <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3,8H5.28a6,6,0,0,1,4.51,2.05L13.21,14A6,6,0,0,0,17.72,16H21" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
    <polyline points="19 14 21 16 19 18" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
    <path d="M21,8H17.72a6,6,0,0,0-4.51,2.05L9.79,14A6,6,0,0,1,5.28,16H3" fill="none" stroke="#2ca9bc" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
    <polyline points="19 6 21 8 19 10" fill="none" stroke="#2ca9bc" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
  </svg>
);

const LightbulbIcon = () => (
  <svg width="24px" height="24px" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <path d="M28 58c0 2.2 1.8 4 4 4s4-1.8 4-4h-8" fill="#616466"/>
    <path d="M24.9 48H39c.8-4.3 3.5-8.5 6.3-12.9C48.6 30 52 24.7 52 19.6C52 9.9 43 2 32 2S12 9.9 12 19.6c0 5.1 3.4 10.4 6.6 15.5c2.8 4.4 5.5 8.6 6.3 12.9" fill="#ffce31"/>
    <path fill="#616466" d="M25.9 51.8h12.3v1.8H25.9z"/>
    <path fill="#616466" d="M26.9 55.5h10.3v1.8H26.9z"/>
  </svg>
);

export default function Practice({ lang }) {
  const [idx, setIdx] = useState(0);

  function play(text) {
    if (!window.speechSynthesis) return alert(lang === 'fa' ? 'تلفظ پشتیبانی نمی‌شود' : 'Speech not supported');
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN';
    u.rate = 0.8;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  function next() {
    setIdx(i => (i + 1) % allItems.length);
  }
  
  function prev() {
    setIdx(i => (i - 1 + allItems.length) % allItems.length);
  }

  function shuffle() {
    setIdx(Math.floor(Math.random() * allItems.length));
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-gray-900 to-red-600 dark:from-white dark:to-red-400 bg-clip-text text-transparent mb-4">
            {lang === 'fa' ? 'تمرین رایگان' : 'Free Practice'}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {lang === 'fa' 
              ? 'تمام کلمات را مرور کنید و تمرین کنید'
              : 'Review and practice all words'
            }
          </p>
        </motion.div>

        {/* Flashcard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <Flashcard item={allItems[idx]} lang={lang} onPlay={play} />
        </motion.div>

        {/* Progress Indicator */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-gray-600 dark:text-gray-400">
              {lang === 'fa' ? 'پیشرفت' : 'Progress'}
            </span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">
              {idx + 1} / {allItems.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="h-2 rounded-full bg-gradient-to-r from-red-500 to-pink-500 transition-all duration-300"
              style={{ width: `${((idx + 1) / allItems.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Controls */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          <button 
            onClick={prev}
            disabled={idx === 0}
            className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl font-bold border-2 border-gray-200 dark:border-gray-700 hover:border-red-400 dark:hover:border-red-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 disabled:hover:scale-100 shadow-lg"
          >
            {lang === 'fa' ? '← قبلی' : '← Previous'}
          </button>
          
          <button 
            onClick={shuffle}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:scale-105 transition-transform duration-300 shadow-lg flex items-center gap-2"
          >
            <ShuffleIcon />
            {lang === 'fa' ? 'تصادفی' : 'Shuffle'}
          </button>
          
          <button 
            onClick={() => play(allItems[idx].cn)}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-bold hover:scale-105 transition-transform duration-300 shadow-lg flex items-center gap-2"
          >
            <SpeakerIcon />
            {lang === 'fa' ? 'تلفظ' : 'Pronounce'}
          </button>
          
          <button 
            onClick={next}
            disabled={idx === allItems.length - 1}
            className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl font-bold border-2 border-gray-200 dark:border-gray-700 hover:border-red-400 dark:hover:border-red-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 disabled:hover:scale-100 shadow-lg"
          >
            {lang === 'fa' ? 'بعدی →' : 'Next →'}
          </button>
        </motion.div>

        {/* Stats Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur rounded-3xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <h3 className="font-black text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <ChartIcon />
            {lang === 'fa' ? 'آمار تمرین' : 'Practice Stats'}
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { 
                label: { fa: 'کل کلمات', en: 'Total Words' }, 
                value: allItems.length,
                icon: <BookIcon />
              },
              { 
                label: { fa: 'مرور شده', en: 'Reviewed' }, 
                value: idx + 1,
                icon: <CheckmarkIcon />
              },
              { 
                label: { fa: 'باقیمانده', en: 'Remaining' }, 
                value: allItems.length - idx - 1,
                icon: <HourglassIcon />
              },
              { 
                label: { fa: 'درصد', en: 'Progress' }, 
                value: `${Math.round(((idx + 1) / allItems.length) * 100)}%`,
                icon: <ChartIcon />
              }
            ].map((stat, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-2xl">
                <div className="flex justify-center mb-2">
                  {stat.icon}
                </div>
                <div className="text-2xl font-black text-gray-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label[lang]}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800"
        >
          <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-3 flex items-center gap-2">
            <LightbulbIcon />
            {lang === 'fa' ? 'نکته تمرین' : 'Practice Tip'}
          </h3>
          <p className="text-blue-800 dark:text-blue-200">
            {lang === 'fa'
              ? 'برای یادگیری بهتر، هر کلمه را چند بار با صدای بلند تکرار کنید و سپس به کلمه بعدی بروید.'
              : 'For better learning, repeat each word out loud several times before moving to the next one.'
            }
          </p>
        </motion.div>
      </div>
    </div>
  );
}