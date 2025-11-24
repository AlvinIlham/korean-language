import Link from "next/link";
import {
  BookOpen,
  MessageSquare,
  Mic,
  FileText,
  GraduationCap,
  Award,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] korean-pattern">
      {/* Hero Section with Korean Aesthetic */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fadeIn">
          <div className="inline-block mb-6">
            <div className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-[#C60C30] via-[#003478] to-[#9575CD] bg-clip-text text-transparent">
              한국어 Learning
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Learn Korean for Campus Life
          </h1>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto font-medium drop-shadow-md">
            Your comprehensive platform for mastering Korean as an international
            student
            <span className="block mt-2 text-[#FF6B9D] font-bold text-2xl">
              🇰🇷 Made with Seoul vibes
            </span>
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              href="/dictionary"
              className="bg-gradient-to-r from-[#C60C30] to-[#FF6B9D] text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200">
              🚀 Start Learning
            </Link>
            <Link
              href="/auth/login"
              className="bg-white text-[#003478] px-8 py-4 rounded-xl font-semibold border-2 border-[#003478] hover:bg-[#003478] hover:text-white transition-all duration-200">
              Sign In
            </Link>
          </div>
        </div>

        {/* Features Grid with Korean Design */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
          {/* Dictionary */}
          <Link
            href="/dictionary"
            className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-[#C60C30]">
            <div className="bg-gradient-to-br from-red-50 to-pink-50 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <BookOpen className="w-8 h-8 text-[#C60C30]" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-[#C60C30] transition-colors">
              Dictionary
            </h3>
            <p className="text-gray-700 leading-relaxed font-medium">
              English ↔ Korean dictionary with romanization, examples, and
              bookmarks
            </p>
          </Link>

          {/* AI Tutor */}
          <Link
            href="/ai-tutor"
            className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-[#003478]">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-8 h-8 text-[#003478]" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-[#003478] transition-colors">
              AI Tutor - Salsa 🎵
            </h3>
            <p className="text-gray-700 leading-relaxed font-medium">
              Chat with Salsa, your AI tutor powered by Gemini! Get corrections,
              practice conversations, and learn Korean in a fun way
            </p>
          </Link>

          {/* Speaking Practice */}
          <Link
            href="/speaking"
            className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-[#9575CD]">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Mic className="w-8 h-8 text-[#9575CD]" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-[#9575CD] transition-colors">
              Speaking Practice
            </h3>
            <p className="text-gray-700 leading-relaxed font-medium">
              Record your voice and get instant feedback on pronunciation
            </p>
          </Link>

          {/* Phrasebook */}
          <Link
            href="/phrasebook"
            className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-[#FF6B9D]">
            <div className="bg-gradient-to-br from-pink-50 to-red-50 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FileText className="w-8 h-8 text-[#FF6B9D]" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-[#FF6B9D] transition-colors">
              Phrasebook
            </h3>
            <p className="text-gray-700 leading-relaxed font-medium">
              Essential phrases for campus, dorm, immigration, and daily life
            </p>
          </Link>

          {/* Grammar */}
          <Link
            href="/grammar"
            className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-[#C5E1A5]">
            <div className="bg-gradient-to-br from-green-50 to-lime-50 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-green-600 transition-colors">
              Grammar Lessons
            </h3>
            <p className="text-gray-700 leading-relaxed font-medium">
              Learn Korean grammar with simple explanations and examples
            </p>
          </Link>

          {/* Progress */}
          <Link
            href="/progress"
            className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-[#FFD700]">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Award className="w-8 h-8 text-yellow-600" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-yellow-600 transition-colors">
              Your Progress
            </h3>
            <p className="text-gray-700 leading-relaxed font-medium">
              Track your learning journey and maintain your streak
            </p>
          </Link>
        </div>
      </section>

      {/* Why Choose Us Section - Korean Theme */}
      <section className="bg-gradient-to-r from-[#003478] to-[#0052A5] py-20 mt-16 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            Why Learn Korean With Us?
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="text-center transform hover:scale-105 transition-transform">
              <div className="text-6xl mb-6">🎓</div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                Built for Students
              </h3>
              <p className="text-white/90 leading-relaxed font-medium">
                Focused on practical Korean for campus life and daily situations
                in South Korea
              </p>
            </div>
            <div className="text-center transform hover:scale-105 transition-transform">
              <div className="text-6xl mb-6">🤖</div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                AI-Powered by Gemini
              </h3>
              <p className="text-white/90 leading-relaxed font-medium">
                Get instant feedback with Google's latest Gemini 1.5 Flash model
              </p>
            </div>
            <div className="text-center transform hover:scale-105 transition-transform">
              <div className="text-6xl mb-6">💯</div>
              <h3 className="text-2xl font-bold mb-4 text-white">100% Free</h3>
              <p className="text-white/90 leading-relaxed font-medium">
                All features available for free. No hidden costs or
                subscriptions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Korean Culture Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">
            Experience Korean Culture 🇰🇷
          </h2>
          <p className="text-lg text-gray-800 max-w-3xl mx-auto mb-8 font-medium">
            Learn not just the language, but immerse yourself in Korean culture,
            traditions, and modern K-lifestyle. From campus slang to formal
            expressions, we've got you covered!
          </p>
          <div className="flex justify-center gap-4 text-4xl">
            <span title="K-Pop">🎵</span>
            <span title="K-Drama">📺</span>
            <span title="Korean Food">🍜</span>
            <span title="Traditional">🏯</span>
            <span title="Modern Seoul">🌃</span>
          </div>
        </div>
      </section>
    </div>
  );
}
