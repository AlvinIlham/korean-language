"use client";

import { GraduationCap } from "lucide-react";

const grammarLessons = [
  {
    title: "Particles (조사)",
    level: "Beginner",
    color: "from-blue-500 to-indigo-500",
    topics: [
      {
        name: "은/는 (Topic Marker)",
        explanation:
          "Used to mark the topic of a sentence. Use 은 after consonants, 는 after vowels.",
        examples: [
          { korean: "저는 학생이에요", english: "I am a student" },
          { korean: "이것은 책이에요", english: "This is a book" },
        ],
      },
      {
        name: "이/가 (Subject Marker)",
        explanation:
          "Marks the subject of a sentence. Use 이 after consonants, 가 after vowels.",
        examples: [
          { korean: "비가 와요", english: "It's raining" },
          { korean: "친구가 있어요", english: "I have friends" },
        ],
      },
    ],
  },
  {
    title: "Honorifics (존댓말)",
    level: "Beginner",
    color: "from-purple-500 to-pink-500",
    topics: [
      {
        name: "-요 Polite Form",
        explanation:
          "Add 요 at the end to make sentences polite. Most commonly used in everyday situations.",
        examples: [
          { korean: "먹어요", english: "I eat (polite)" },
          { korean: "가요", english: "I go (polite)" },
        ],
      },
      {
        name: "-습니다/ㅂ니다 Formal",
        explanation:
          "Very formal ending used in formal situations or presentations.",
        examples: [
          { korean: "감사합니다", english: "Thank you (formal)" },
          { korean: "안녕하십니까", english: "Hello (very formal)" },
        ],
      },
    ],
  },
  {
    title: "Verb Conjugation",
    level: "Intermediate",
    color: "from-orange-500 to-red-500",
    topics: [
      {
        name: "Present Tense",
        explanation:
          "Remove 다 from dictionary form and add appropriate ending.",
        examples: [
          { korean: "먹다 → 먹어요", english: "to eat → eating" },
          { korean: "하다 → 해요", english: "to do → doing" },
        ],
      },
      {
        name: "Past Tense",
        explanation: "Add -았/었/였 before 요.",
        examples: [
          { korean: "먹었어요", english: "ate" },
          { korean: "갔어요", english: "went" },
        ],
      },
    ],
  },
  {
    title: "Sentence Structure",
    level: "Beginner",
    color: "from-green-500 to-teal-500",
    topics: [
      {
        name: "Basic Word Order",
        explanation: "Korean follows Subject-Object-Verb (SOV) order.",
        examples: [
          { korean: "저는 밥을 먹어요", english: "I eat rice (I-rice-eat)" },
          { korean: "학생이 책을 읽어요", english: "Student reads book" },
        ],
      },
    ],
  },
];

export default function GrammarPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 korean-pattern">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Korean Grammar Lessons
          </h1>
          <p className="text-lg text-gray-800 font-medium">
            Master Korean grammar step by step 📚
          </p>
        </div>

        {/* Grammar Lessons */}
        <div className="space-y-8">
          {grammarLessons.map((lesson, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Lesson Header */}
              <div
                className={`bg-gradient-to-r ${lesson.color} p-6 text-white`}>
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">{lesson.title}</h2>
                  <span className="px-4 py-1 bg-white/20 rounded-full text-sm font-semibold">
                    {lesson.level}
                  </span>
                </div>
              </div>

              {/* Topics */}
              <div className="p-6 space-y-6">
                {lesson.topics.map((topic, tIdx) => (
                  <div key={tIdx} className="border-l-4 border-[#C5E1A5] pl-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {topic.name}
                    </h3>
                    <p className="text-gray-800 mb-4 leading-relaxed font-medium">
                      {topic.explanation}
                    </p>

                    {/* Examples */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-gray-800">
                        📝 Examples:
                      </h4>
                      {topic.examples.map((example, eIdx) => (
                        <div
                          key={eIdx}
                          className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
                          <p className="text-lg font-bold text-gray-900 mb-1">
                            {example.korean}
                          </p>
                          <p className="text-gray-700 font-medium">
                            {example.english}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Study Tips */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg border-t-4 border-green-500">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              📌 Study Tips
            </h3>
            <ul className="text-sm text-gray-800 space-y-2 font-medium">
              <li>• Practice each grammar point with example sentences</li>
              <li>• Write your own sentences using the patterns</li>
              <li>• Review regularly to reinforce learning</li>
              <li>• Use grammar in real conversations</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border-t-4 border-purple-500">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              💡 Learning Path
            </h3>
            <ul className="text-sm text-gray-800 space-y-2 font-medium">
              <li>• Start with basic particles</li>
              <li>• Master honorifics early</li>
              <li>• Learn sentence structure</li>
              <li>• Progress to verb conjugations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
