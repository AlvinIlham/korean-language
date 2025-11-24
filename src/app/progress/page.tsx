"use client";

import { Award, TrendingUp, Target, Calendar, Flame } from "lucide-react";

export default function ProgressPage() {
  const stats = {
    streak: 7,
    wordsLearned: 234,
    lessonsCompleted: 15,
    studyHours: 12,
  };

  const recentActivity = [
    {
      date: "Nov 25",
      activity: "Completed Grammar Lesson: Particles",
      points: 50,
    },
    {
      date: "Nov 24",
      activity: "Dictionary: Learned 15 new words",
      points: 30,
    },
    { date: "Nov 24", activity: "AI Tutor: 20 min conversation", points: 40 },
    { date: "Nov 23", activity: "Speaking Practice: 10 phrases", points: 35 },
  ];

  const achievements = [
    {
      title: "First Steps",
      desc: "Complete your first lesson",
      unlocked: true,
      icon: "🎯",
    },
    {
      title: "Word Master",
      desc: "Learn 100 words",
      unlocked: true,
      icon: "📚",
    },
    {
      title: "Chatterbox",
      desc: "Chat for 1 hour with AI",
      unlocked: true,
      icon: "💬",
    },
    {
      title: "Streak Master",
      desc: "7-day streak",
      unlocked: true,
      icon: "🔥",
    },
    {
      title: "Grammar Guru",
      desc: "Complete 10 grammar lessons",
      unlocked: false,
      icon: "✨",
    },
    { title: "Polyglot", desc: "Learn 500 words", unlocked: false, icon: "🌟" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 korean-pattern">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl mb-4">
            <Award className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Your Progress
          </h1>
          <p className="text-lg text-gray-800 font-medium">
            Track your Korean learning journey 📊
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-t-4 border-orange-500">
            <Flame className="w-12 h-12 mx-auto mb-3 text-orange-500" />
            <p className="text-4xl font-bold text-gray-900 mb-1">
              {stats.streak}
            </p>
            <p className="text-gray-600 font-medium">Day Streak 🔥</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-t-4 border-blue-500">
            <Target className="w-12 h-12 mx-auto mb-3 text-blue-500" />
            <p className="text-4xl font-bold text-gray-900 mb-1">
              {stats.wordsLearned}
            </p>
            <p className="text-gray-600 font-medium">Words Learned</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-t-4 border-green-500">
            <TrendingUp className="w-12 h-12 mx-auto mb-3 text-green-500" />
            <p className="text-4xl font-bold text-gray-900 mb-1">
              {stats.lessonsCompleted}
            </p>
            <p className="text-gray-600 font-medium">Lessons Done</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-t-4 border-purple-500">
            <Calendar className="w-12 h-12 mx-auto mb-3 text-purple-500" />
            <p className="text-4xl font-bold text-gray-900 mb-1">
              {stats.studyHours}
            </p>
            <p className="text-gray-600 font-medium">Study Hours</p>
          </div>
        </div>

        {/* Recent Activity & Achievements */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Recent Activity */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              📅 Recent Activity
            </h2>
            <div className="space-y-4">
              {recentActivity.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">{item.date}</p>
                    <p className="font-semibold text-gray-900">
                      {item.activity}
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1 rounded-full font-bold text-sm">
                    +{item.points} XP
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              🏆 Achievements
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl text-center border-2 transition ${
                    achievement.unlocked
                      ? "bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-400"
                      : "bg-gray-50 border-gray-200 opacity-60"
                  }`}>
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <p className="font-bold text-sm text-gray-900 mb-1">
                    {achievement.title}
                  </p>
                  <p className="text-xs text-gray-600">{achievement.desc}</p>
                  {achievement.unlocked && (
                    <div className="mt-2 text-xs font-semibold text-yellow-600">
                      Unlocked! ✓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Study Goals */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            🎯 Weekly Goals
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-gray-700">
                  Daily Practice (5/7 days)
                </span>
                <span className="font-bold text-[#C60C30]">71%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#C60C30] to-[#FF6B9D]"
                  style={{ width: "71%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-gray-700">
                  Learn 50 new words (34/50)
                </span>
                <span className="font-bold text-[#003478]">68%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#003478] to-[#9575CD]"
                  style={{ width: "68%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-gray-700">
                  Complete 3 lessons (2/3)
                </span>
                <span className="font-bold text-green-600">67%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-500 to-teal-500"
                  style={{ width: "67%" }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Motivational Message */}
        <div className="mt-8 bg-gradient-to-r from-[#C60C30] to-[#FF6B9D] rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-3">
            Keep up the great work! 화이팅! 💪
          </h3>
          <p className="text-lg">
            You're making excellent progress. Just a little bit each day makes a
            big difference!
          </p>
        </div>
      </div>
    </div>
  );
}
