// Test script untuk Gemini AI API (using built-in fetch)
const GEMINI_API_KEY = "AIzaSyD7BlTHLATtQ6Wdwq8EvGftVbBOskNXi5o";
const API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

async function testGeminiAPI() {
  console.log("🧪 Testing Gemini AI API Connection...\n");
  console.log("API Key:", GEMINI_API_KEY.substring(0, 10) + "...");
  console.log("Model: gemini-2.5-flash\n");

  try {
    const response = await fetch(`${API_URL}?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: 'Hello! Can you help me learn Korean? Please say "안녕하세요" and translate it to English.',
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 500,
        },
      }),
    });

    console.log("📡 Response Status:", response.status, response.statusText);

    if (!response.ok) {
      const errorData = await response.json();
      console.error("\n❌ API Error:", JSON.stringify(errorData, null, 2));
      process.exit(1);
    }

    const data = await response.json();
    console.log("\n✅ API Connection Successful!\n");
    console.log("📝 AI Response:");
    console.log("─".repeat(60));

    if (data.candidates && data.candidates[0]) {
      const aiResponse = data.candidates[0].content.parts[0].text;
      console.log(aiResponse);
    } else {
      console.log("No response from AI");
    }

    console.log("─".repeat(60));
    console.log("\n✨ Test completed successfully!\n");
  } catch (error) {
    console.error("\n❌ Error:", error.message);
    process.exit(1);
  }
}

// Run test
testGeminiAPI();
