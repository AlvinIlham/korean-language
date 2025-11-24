"use client";

import { BookOpen } from "lucide-react";

const categories = [
  {
    title: "Campus Life",
    icon: "🎓",
    color: "from-blue-500 to-indigo-500",
    phrases: [
      {
        korean: "도서관이 어디에 있어요?",
        romanization: "doseogwan-i eodi-e isseoyo?",
        english: "Where is the library?",
      },
      {
        korean: "이 수업은 몇 시에 시작해요?",
        romanization: "i sueob-eun myeot si-e sijakaeyo?",
        english: "What time does this class start?",
      },
      {
        korean: "과제가 언제까지예요?",
        romanization: "gwajega eonjekkajiyeyo?",
        english: "When is the assignment due?",
      },
    ],
  },
  {
    title: "Daily Conversations",
    icon: "💬",
    color: "from-pink-500 to-red-500",
    phrases: [
      {
        korean: "오늘 날씨가 좋아요",
        romanization: "oneul nalssiga joayo",
        english: "The weather is nice today",
      },
      {
        korean: "배고파요",
        romanization: "baegoparayo",
        english: "I'm hungry",
      },
      {
        korean: "도와주세요",
        romanization: "dowajuseyo",
        english: "Please help me",
      },
    ],
  },
  {
    title: "Food & Restaurant",
    icon: "🍜",
    color: "from-orange-500 to-red-500",
    phrases: [
      {
        korean: "메뉴 좀 주세요",
        romanization: "menyu jom juseyo",
        english: "Please give me the menu",
      },
      {
        korean: "맛있어요!",
        romanization: "masisseoyo!",
        english: "It's delicious!",
      },
      {
        korean: "계산서 주세요",
        romanization: "gyesanseo juseyo",
        english: "Check please",
      },
    ],
  },
  {
    title: "Shopping",
    icon: "🛍️",
    color: "from-purple-500 to-pink-500",
    phrases: [
      {
        korean: "이거 얼마예요?",
        romanization: "igeo eolmayeyo?",
        english: "How much is this?",
      },
      {
        korean: "더 큰 사이즈 있어요?",
        romanization: "deo keun saijeu isseoyo?",
        english: "Do you have a bigger size?",
      },
      {
        korean: "카드로 결제할게요",
        romanization: "kadeuro gyeoljehalgeyo",
        english: "I'll pay by card",
      },
    ],
  },
  {
    title: "Transportation",
    icon: "🚇",
    color: "from-green-500 to-teal-500",
    phrases: [
      {
        korean: "이 버스 어디로 가요?",
        romanization: "i beoseu eodiro gayo?",
        english: "Where does this bus go?",
      },
      {
        korean: "여기서 내릴게요",
        romanization: "yeogiseo naerilgeyo",
        english: "I'll get off here",
      },
      {
        korean: "택시 좀 불러주세요",
        romanization: "taeksi jom bulleojuseyo",
        english: "Please call a taxi",
      },
    ],
  },
  {
    title: "Emergency",
    icon: "🚨",
    color: "from-red-600 to-orange-600",
    phrases: [
      {
        korean: "도와주세요!",
        romanization: "dowajuseyo!",
        english: "Help me!",
      },
      {
        korean: "병원이 어디예요?",
        romanization: "byeongwon-i eodiyeyo?",
        english: "Where is the hospital?",
      },
      {
        korean: "경찰을 불러주세요",
        romanization: "gyeongchareul bulleojuseyo",
        english: "Please call the police",
      },
    ],
  },
];

export default function PhrasebookPage() {
  const playPronunciation = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ko-KR";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 korean-pattern">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#FF6B9D] to-[#C60C30] rounded-2xl mb-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Korean Phrasebook
          </h1>
          <p className="text-lg text-gray-800 font-medium">
            Essential phrases for daily life in Korea 🇰🇷
          </p>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border-t-4 border-[#FF6B9D] hover:shadow-xl transition">
              {/* Category Header */}
              <div
                className={`bg-gradient-to-r ${category.color} p-6 text-white`}>
                <div className="text-4xl mb-2">{category.icon}</div>
                <h2 className="text-2xl font-bold">{category.title}</h2>
              </div>

              {/* Phrases */}
              <div className="p-6 space-y-4">
                {category.phrases.map((phrase, pIdx) => (
                  <div
                    key={pIdx}
                    className="group cursor-pointer"
                    onClick={() => playPronunciation(phrase.korean)}>
                    <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-4 rounded-xl hover:from-[#FF6B9D] hover:to-[#C60C30] hover:text-white transition">
                      <p className="font-bold text-lg mb-1 group-hover:text-white">
                        {phrase.korean}
                      </p>
                      <p className="text-sm italic text-gray-700 mb-1 group-hover:text-white font-medium">
                        {phrase.romanization}
                      </p>
                      <p className="text-sm text-gray-800 group-hover:text-white font-medium">
                        "{phrase.english}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tip */}
        <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg text-center border-l-4 border-[#FF6B9D]">
          <h3 className="text-xl font-bold text-gray-900 mb-3">💡 Pro Tip</h3>
          <p className="text-gray-600">
            Click on any phrase to hear the pronunciation! Practice speaking
            along to improve your accent.
          </p>
        </div>
      </div>
    </div>
  );
}
