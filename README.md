# 한국어 Learning Platform 🇰🇷

A comprehensive Korean language learning platform designed specifically for international students studying in South Korea. Built with Next.js 16, TypeScript, and powered by Google's Gemini AI.

## ✨ Features

### 🎵 Salsa - AI Tutor
- Interactive chat with AI-powered Korean language tutor
- Personalized learning with detailed explanations
- Grammar corrections and cultural context
- Powered by Gemini 2.5 Flash

### 🎤 Speaking Practice
- Voice recording with speech recognition
- Real-time pronunciation feedback from AI
- Practice with common Korean phrases
- Native audio playback

### 📚 Dictionary
- English ↔ Korean translation
- Romanization support
- Example sentences
- Save favorite words (coming soon)

### 📖 Phrasebook
- Categorized common phrases
- Campus life essentials
- Daily conversation scenarios
- Audio pronunciation guides

### 📊 Grammar Lessons
- Comprehensive grammar explanations
- Interactive exercises
- Progress tracking

### 📈 Progress Tracking
- Monitor your learning journey
- Track vocabulary and phrases learned
- Achievement system

## 🚀 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **AI:** Google Gemini 2.5 Flash
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Speech Recognition:** Web Speech API
- **Deployment:** Vercel

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/korean-learning.git
cd korean-learning
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔑 Getting API Keys

### Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy and paste it into your `.env.local` file

### Supabase
1. Create a project at [Supabase](https://supabase.com)
2. Get your project URL and anon key from Project Settings > API
3. Run the SQL scripts in `supabase/schema.sql` to set up the database

## 📁 Project Structure

```
korean-learning/
├── src/
│   ├── app/
│   │   ├── ai-tutor/          # Salsa AI Tutor page
│   │   ├── speaking/           # Speaking practice
│   │   ├── dictionary/         # Dictionary feature
│   │   ├── phrasebook/         # Common phrases
│   │   ├── grammar/            # Grammar lessons
│   │   ├── progress/           # Progress tracking
│   │   ├── auth/              # Authentication pages
│   │   └── api/               # API routes
│   ├── components/            # Reusable components
│   ├── lib/                   # Utilities and configs
│   └── types/                 # TypeScript types
├── supabase/                  # Database schemas
└── public/                    # Static assets
```

## 🎯 Features in Detail

### Salsa AI Tutor
Salsa is your friendly AI Korean language tutor that provides:
- Structured lessons with clear formatting
- Korean text with romanization and English translations
- Cultural context and usage notes
- Encouraging and patient teaching style
- Real-time conversation practice

### Speaking Practice with AI Feedback
- Record your pronunciation of Korean phrases
- Get instant AI-powered feedback
- Detailed analysis of accuracy (1-5 stars)
- Specific tips on sounds to improve
- Native pronunciation playback

## 🛠️ Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🌟 Roadmap

- [ ] Mobile app version
- [ ] Flashcard system with spaced repetition
- [ ] Community features (study groups, forums)
- [ ] Vocabulary quiz games
- [ ] Video lessons integration
- [ ] Offline mode support
- [ ] Multi-language interface

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Built with ❤️ for international students in Korea

## 🙏 Acknowledgments

- Google Gemini AI for powering the intelligent tutoring system
- Supabase for backend infrastructure
- Next.js team for the amazing framework
- All international students learning Korean!

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Made with Seoul vibes 🇰🇷✨**
