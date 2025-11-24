"use client";

import { useState } from "react";
import {
  Search,
  BookOpen,
  Volume2,
  Star,
  Copy,
  Check,
  Loader2,
} from "lucide-react";

interface DictionaryEntry {
  query: string;
  translation: string;
  romanization: string;
  translationRomanization?: string;
  source: string;
  target: string;
  isKorean: boolean;
}

export default function DictionaryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [result, setResult] = useState<DictionaryEntry | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/dictionary/search?q=${encodeURIComponent(searchTerm)}`
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to search");
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to search dictionary"
      );
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const playAudio = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = result?.isKorean ? "ko-KR" : "en-US";
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] korean-pattern">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#C60C30] to-[#FF6B9D] rounded-2xl mb-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 drop-shadow-lg">
            Korean Dictionary
          </h1>
          <p className="text-lg text-white font-medium drop-shadow-md">
            English ↔ Korean translations powered by MyMemory AI
          </p>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8 border-t-4 border-[#C60C30]">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search Korean or English..."
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#C60C30] focus:border-transparent outline-none text-lg text-gray-900 placeholder:text-gray-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !searchTerm.trim()}
            className="mt-4 w-full py-3 bg-gradient-to-r from-[#C60C30] to-[#FF6B9D] text-white rounded-xl font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? (
              <span className="flex items-center justify-center">
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Searching...
              </span>
            ) : (
              "Search"
            )}
          </button>

          {/* Quick Search Tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm text-gray-600 mr-2">Try:</span>
            {["안녕하세요", "감사합니다", "library", "friend", "school"].map(
              (tag, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSearchTerm(tag);
                  }}
                  className="px-3 py-1 bg-gradient-to-r from-red-100 to-pink-100 text-gray-700 rounded-full text-sm hover:from-[#C60C30] hover:to-[#FF6B9D] hover:text-white transition">
                  {tag}
                </button>
              )
            )}
          </div>
        </form>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6">
            <p className="font-semibold">Error: {error}</p>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition border-l-4 border-[#FF6B9D]">
            <div className="space-y-6">
              {/* Original Word/Query */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <p className="text-sm text-gray-500 font-medium">
                    {result.isKorean ? "🇰🇷 Korean" : "🇺🇸 English"}
                  </p>
                  <div className="flex-1 border-t border-gray-300"></div>
                </div>
                <div className="flex items-center space-x-3">
                  <h2 className="text-4xl font-bold text-gray-900">
                    {result.query}
                  </h2>
                  <button
                    onClick={() => playAudio(result.query)}
                    className="p-2 bg-gradient-to-r from-[#C60C30] to-[#FF6B9D] text-white rounded-lg hover:shadow-lg transition">
                    <Volume2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => copyToClipboard(result.query)}
                    className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                    {copied ? (
                      <Check className="w-5 h-5 text-green-600" />
                    ) : (
                      <Copy className="w-5 h-5" />
                    )}
                  </button>
                  <button className="p-2 text-yellow-500 hover:text-yellow-600 transition">
                    <Star className="w-5 h-5" />
                  </button>
                </div>
                {result.isKorean && result.romanization && (
                  <p className="text-lg text-gray-600 italic mt-2 font-medium">
                    {result.romanization}
                  </p>
                )}
              </div>

              {/* Arrow Divider */}
              <div className="flex items-center justify-center">
                <div className="flex-1 border-t border-gray-300"></div>
                <div className="px-4 py-2 bg-gradient-to-r from-[#C60C30] to-[#FF6B9D] text-white rounded-full font-semibold text-sm shadow-lg">
                  {result.isKorean ? "🇰🇷 → 🇺🇸" : "🇺🇸 → 🇰🇷"}
                </div>
                <div className="flex-1 border-t border-gray-300"></div>
              </div>

              {/* Translation Result */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <p className="text-sm text-gray-500 font-medium">
                    {result.target === "ko-KR" ? "🇰🇷 Korean" : "🇺🇸 English"}{" "}
                    Translation
                  </p>
                  <div className="flex-1 border-t border-gray-300"></div>
                </div>
                <div className="flex items-center space-x-3">
                  <h2 className="text-4xl font-bold text-[#C60C30]">
                    {result.translation}
                  </h2>
                  <button
                    onClick={() => playAudio(result.translation)}
                    className="p-2 bg-gradient-to-r from-[#003478] to-[#9575CD] text-white rounded-lg hover:shadow-lg transition">
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>
                {result.translationRomanization && (
                  <p className="text-lg text-gray-600 italic mt-2 font-medium">
                    {result.translationRomanization}
                  </p>
                )}
              </div>

              {/* Tags */}
              <div className="flex gap-2 pt-2">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {result.source === "ko-KR" ? "Korean" : "English"} →{" "}
                  {result.target === "ko-KR" ? "Korean" : "English"}
                </span>
                <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  Powered by MyMemory
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!result && !loading && !error && (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Start searching
            </h3>
            <p className="text-gray-600">
              Enter a Korean or English word to get instant translation
            </p>
          </div>
        )}

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-3">🔍</div>
            <h3 className="font-bold text-gray-900 mb-2">
              Instant Translation
            </h3>
            <p className="text-sm text-gray-600">
              Real-time translation with MyMemory AI
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-3">🔊</div>
            <h3 className="font-bold text-gray-900 mb-2">
              Audio Pronunciation
            </h3>
            <p className="text-sm text-gray-600">
              Listen to native pronunciation
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-3">📝</div>
            <h3 className="font-bold text-gray-900 mb-2">Romanization</h3>
            <p className="text-sm text-gray-600">
              Learn correct pronunciation spelling
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
