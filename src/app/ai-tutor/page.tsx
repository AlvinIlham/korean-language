"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AITutorPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "안녕하세요! (Annyeonghaseyo!) 👋\n\nHi! I'm Salsa, your friendly Korean language tutor! 🎵\n\nI'm here to help you learn Korean with clear, structured lessons. Just ask me anything about Korean language, and I'll help you!\n\nHow can I help you learn Korean today? 🇰🇷✨",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          conversationHistory: messages,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Sorry, I encountered an error. Please try again.",
          },
        ]);
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I couldn't connect to the server. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    "How do I say 'Where is the library?' in Korean?",
    "Correct my Korean: 나는 학교 가요",
    "Explain Korean honorifics",
    "Teach me basic campus vocabulary",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] korean-pattern">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border-t-4 border-[#003478]">
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-r from-[#003478] to-[#9575CD] p-3 rounded-xl">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 drop-shadow-md">
                Salsa - AI Korean Tutor 🎵
              </h1>
              <p className="text-gray-700 font-medium">
                Your friendly Korean learning companion • Powered by Gemini 2.5
                Flash
              </p>
            </div>
          </div>
        </div>

        {/* Chat Container */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Messages Area */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}>
                <div
                  className={`flex items-start space-x-3 max-w-[80%] ${
                    message.role === "user"
                      ? "flex-row-reverse space-x-reverse"
                      : ""
                  }`}>
                  {/* Avatar */}
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                      message.role === "user"
                        ? "bg-gradient-to-r from-[#C60C30] to-[#FF6B9D]"
                        : "bg-gradient-to-r from-[#003478] to-[#9575CD]"
                    }`}>
                    {message.role === "user" ? (
                      <User className="w-5 h-5 text-white" />
                    ) : (
                      <Bot className="w-5 h-5 text-white" />
                    )}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.role === "user"
                        ? "bg-gradient-to-r from-[#C60C30] to-[#FF6B9D] text-white"
                        : "bg-gray-100 text-gray-900"
                    }`}>
                    <div className="text-sm leading-relaxed">
                      <ReactMarkdown
                        components={{
                          p: ({ children }) => (
                            <p className="mb-3 last:mb-0 leading-relaxed">
                              {children}
                            </p>
                          ),
                          strong: ({ children }) => (
                            <strong className="font-bold text-[#003478]">
                              {children}
                            </strong>
                          ),
                          ol: ({ children }) => (
                            <ol className="list-none ml-0 space-y-4">
                              {children}
                            </ol>
                          ),
                          ul: ({ children }) => (
                            <ul className="list-none ml-0 space-y-2">
                              {children}
                            </ul>
                          ),
                          li: ({ children }) => (
                            <li className="ml-0 leading-relaxed">{children}</li>
                          ),
                          h1: ({ children }) => (
                            <h1 className="text-lg font-bold mb-3 text-[#003478]">
                              {children}
                            </h1>
                          ),
                          h2: ({ children }) => (
                            <h2 className="text-base font-bold mb-2 text-[#003478]">
                              {children}
                            </h2>
                          ),
                          h3: ({ children }) => (
                            <h3 className="text-sm font-bold mb-2 text-[#003478]">
                              {children}
                            </h3>
                          ),
                          hr: () => (
                            <hr className="my-4 border-t-2 border-gray-300" />
                          ),
                        }}>
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-r from-[#003478] to-[#9575CD]">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="bg-gray-100 rounded-2xl px-4 py-3">
                    <Loader2 className="w-5 h-5 text-gray-500 animate-spin" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length === 1 && (
            <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-purple-50 border-t">
              <p className="text-sm font-medium text-gray-800 mb-3">
                Try asking:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {quickPrompts.map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(prompt)}
                    className="text-left text-sm p-3 bg-white text-gray-900 rounded-lg hover:bg-gradient-to-r hover:from-[#003478] hover:to-[#9575CD] hover:text-white transition border border-gray-200">
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="p-4 bg-gray-50 border-t">
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything about Korean..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#003478] focus:border-transparent outline-none text-gray-900 placeholder:text-gray-500"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-gradient-to-r from-[#003478] to-[#9575CD] text-white px-6 py-3 rounded-xl hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2">
                <Send className="w-5 h-5" />
                <span className="hidden md:inline">Send</span>
              </button>
            </div>
          </form>
        </div>

        {/* Tips */}
        <div className="mt-6 bg-white rounded-xl p-6 shadow-lg border-l-4 border-[#FF6B9D]">
          <h3 className="font-bold text-gray-900 mb-3">💡 Tips for Learning</h3>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>• Ask for corrections on your Korean sentences</li>
            <li>• Request explanations of grammar points</li>
            <li>• Practice conversations for specific situations</li>
            <li>• Ask for vocabulary related to campus life</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
