import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(request: Request) {
  try {
    const { transcript, targetPhrase, romanization } = await request.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key not configured" },
        { status: 500 }
      );
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `You are a Korean pronunciation expert. Analyze this pronunciation attempt:

Target Korean phrase: ${targetPhrase}
Romanization: ${romanization}
User's transcribed speech: ${transcript}

Provide a detailed pronunciation analysis using this EXACT format with clear sections:

---

## 🎯 Overall Accuracy

⭐ Rating: [X/5 stars] - [Brief overall assessment]

---

## ✅ What You Did Well

* [Specific positive point 1]
* [Specific positive point 2]
* [Specific positive point 3]

---

## 🎓 Areas to Improve

[If perfect, say "None! You nailed this phrase perfectly. 🎉"]
[If not perfect, list specific sounds/syllables that need work]

* [Specific sound/syllable 1]: [Brief tip on how to improve]
* [Specific sound/syllable 2]: [Brief tip on how to improve]

---

## 💡 Practice Tips

* [Helpful tip 1]
* [Helpful tip 2]
* [Encouragement with emoji]

---

IMPORTANT GUIDELINES:
- Be specific about which sounds/syllables were good or need work
- Keep each bullet point concise (1-2 sentences)
- Always be encouraging and positive
- Use emojis appropriately but not excessively
- If pronunciation is perfect, celebrate it enthusiastically
- If pronunciation needs work, be constructive and supportive
- Use the exact section headers shown above with horizontal lines between sections`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const feedback = response.text();

    return NextResponse.json({
      feedback,
      success: true,
    });
  } catch (error: any) {
    console.error("Speech analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze speech" },
      { status: 500 }
    );
  }
}
