"use client";

import { useState, useRef } from "react";
import { Mic, Square, Play, Volume2, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

const practicePhrases = [
  {
    korean: "안녕하세요",
    romanization: "annyeonghaseyo",
    english: "Hello",
    difficulty: "Easy",
  },
  {
    korean: "감사합니다",
    romanization: "gamsahamnida",
    english: "Thank you",
    difficulty: "Easy",
  },
  {
    korean: "도서관이 어디에 있어요?",
    romanization: "doseogwan-i eodi-e isseoyo?",
    english: "Where is the library?",
    difficulty: "Medium",
  },
  {
    korean: "만나서 반가워요",
    romanization: "mannaseo bangawoyo",
    english: "Nice to meet you",
    difficulty: "Easy",
  },
];

export default function SpeakingPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [selectedPhrase, setSelectedPhrase] = useState(practicePhrases[0]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [transcript, setTranscript] = useState<string>("");
  const recognitionRef = useRef<any>(null);

  const playPronunciation = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ko-KR";
    window.speechSynthesis.speak(utterance);
  };

  const handleRecord = () => {
    if (isRecording) {
      // Stop recording
      setIsRecording(false);
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    } else {
      // Start recording
      setIsRecording(true);
      setFeedback(null);
      setTranscript("");

      // Initialize speech recognition
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        alert(
          "Speech recognition is not supported in this browser. Please use Chrome or Edge."
        );
        setIsRecording(false);
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.lang = "ko-KR";
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = async (event: any) => {
        const speechResult = event.results[0][0].transcript;
        setTranscript(speechResult);
        setIsAnalyzing(true);

        try {
          // Send to Gemini for analysis
          const response = await fetch("/api/speech/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              transcript: speechResult,
              targetPhrase: selectedPhrase.korean,
              romanization: selectedPhrase.romanization,
            }),
          });

          const data = await response.json();

          if (response.ok) {
            setFeedback(data.feedback);
          } else {
            setFeedback(
              "Sorry, I couldn't analyze your pronunciation. Please try again!"
            );
          }
        } catch (error) {
          setFeedback(
            "Connection error. Please check your internet and try again."
          );
        } finally {
          setIsAnalyzing(false);
        }
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsRecording(false);
        setFeedback(
          "Recording error. Please make sure your microphone is working and try again."
        );
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 korean-pattern">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#9575CD] to-[#FF6B9D] rounded-2xl mb-4">
            <Mic className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white drop-shadow-lg mb-3">
            Speaking Practice
          </h1>
          <p className="text-lg text-white font-medium drop-shadow-md">
            Practice your Korean pronunciation with instant feedback 🎤
          </p>
        </div>

        {/* Practice Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8 border-t-4 border-[#9575CD]">
          {/* Current Phrase */}
          <div className="text-center mb-8">
            <div className="inline-block px-4 py-1 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-sm font-semibold text-purple-700 mb-6">
              {selectedPhrase.difficulty}
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              {selectedPhrase.korean}
            </h2>
            <p className="text-2xl text-gray-700 italic mb-2">
              {selectedPhrase.romanization}
            </p>
            <p className="text-xl text-gray-800 font-medium">
              "{selectedPhrase.english}"
            </p>
          </div>

          {/* Listen Button */}
          <div className="flex justify-center mb-8">
            <button
              onClick={() => playPronunciation(selectedPhrase.korean)}
              className="flex items-center space-x-2 bg-gradient-to-r from-[#003478] to-[#9575CD] text-white px-8 py-4 rounded-xl hover:shadow-lg transition">
              <Volume2 className="w-6 h-6" />
              <span className="text-lg font-semibold">
                Listen to Pronunciation
              </span>
            </button>
          </div>

          {/* Recording Control */}
          <div className="flex flex-col items-center space-y-6">
            <button
              onClick={handleRecord}
              disabled={isAnalyzing}
              className={`w-32 h-32 rounded-full flex items-center justify-center transition-all transform ${
                isRecording
                  ? "bg-gradient-to-r from-red-500 to-pink-500 animate-pulse scale-110"
                  : "bg-gradient-to-r from-[#9575CD] to-[#FF6B9D] hover:scale-105"
              } shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed`}>
              {isRecording ? (
                <Square className="w-16 h-16 text-white" />
              ) : (
                <Mic className="w-16 h-16 text-white" />
              )}
            </button>
            <p className="text-lg font-semibold text-gray-700">
              {isRecording
                ? "Recording... Click to stop"
                : isAnalyzing
                ? "Analyzing your pronunciation..."
                : "Click to start recording"}
            </p>
          </div>

          {/* Transcript Display */}
          {transcript && (
            <div className="mt-6 p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
              <p className="text-sm font-semibold text-gray-700 mb-1">
                🎤 You said:
              </p>
              <p className="text-lg text-gray-900">{transcript}</p>
            </div>
          )}

          {/* Analyzing Loader */}
          {isAnalyzing && (
            <div className="mt-6 flex items-center justify-center space-x-3 p-6 bg-purple-50 rounded-xl">
              <Loader2 className="w-6 h-6 text-purple-600 animate-spin" />
              <p className="text-gray-700 font-medium">
                AI is analyzing your pronunciation...
              </p>
            </div>
          )}

          {/* Feedback */}
          {feedback && !isAnalyzing && (
            <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border-l-4 border-green-500">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">
                📊 Pronunciation Feedback
              </h3>
              <div className="prose prose-sm max-w-none">
                <ReactMarkdown
                  components={{
                    h2: ({ children }) => (
                      <h2 className="text-base font-bold text-[#003478] mt-4 mb-2 flex items-center gap-2">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-sm font-bold text-gray-800 mt-3 mb-2">
                        {children}
                      </h3>
                    ),
                    p: ({ children }) => (
                      <p className="text-gray-700 mb-2 leading-relaxed">
                        {children}
                      </p>
                    ),
                    ul: ({ children }) => (
                      <ul className="list-none ml-0 space-y-2 my-3">
                        {children}
                      </ul>
                    ),
                    li: ({ children }) => (
                      <li className="text-gray-700 ml-0 flex items-start">
                        <span className="mr-2">•</span>
                        <span>{children}</span>
                      </li>
                    ),
                    hr: () => (
                      <hr className="my-4 border-t-2 border-gray-200" />
                    ),
                    strong: ({ children }) => (
                      <strong className="font-bold text-gray-900">
                        {children}
                      </strong>
                    ),
                  }}>
                  {feedback}
                </ReactMarkdown>
              </div>
            </div>
          )}
        </div>

        {/* Practice Phrases List */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            More Phrases to Practice
          </h3>
          <div className="space-y-3">
            {practicePhrases.map((phrase, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedPhrase(phrase)}
                className={`w-full text-left p-4 rounded-xl transition ${
                  selectedPhrase === phrase
                    ? "bg-gradient-to-r from-[#9575CD] to-[#FF6B9D] text-white"
                    : "bg-gray-50 hover:bg-gray-100"
                }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p
                      className={`font-bold text-lg ${
                        selectedPhrase === phrase
                          ? "text-white"
                          : "text-gray-900"
                      }`}>
                      {phrase.korean}
                    </p>
                    <p
                      className={`text-sm ${
                        selectedPhrase === phrase
                          ? "text-white/80"
                          : "text-gray-600"
                      }`}>
                      {phrase.english}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playPronunciation(phrase.korean);
                    }}
                    className="p-2 hover:bg-white/20 rounded-lg transition">
                    <Play className="w-5 h-5" />
                  </button>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg border-t-4 border-purple-500">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              💡 Speaking Tips
            </h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Listen carefully to native pronunciation</li>
              <li>• Practice slowly at first</li>
              <li>• Record yourself and compare</li>
              <li>• Focus on problem sounds</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border-t-4 border-pink-500">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              🎯 How It Works
            </h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Choose a phrase to practice</li>
              <li>• Listen to native pronunciation</li>
              <li>• Record your voice</li>
              <li>• Get instant feedback</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
