// List available Gemini models
const GEMINI_API_KEY = "AIzaSyD7BlTHLATtQ6Wdwq8EvGftVbBOskNXi5o";
const API_URL = "https://generativelanguage.googleapis.com/v1beta/models";

async function listModels() {
  console.log("📋 Listing Available Gemini Models...\n");

  try {
    const response = await fetch(`${API_URL}?key=${GEMINI_API_KEY}`);

    if (!response.ok) {
      console.error("Error:", response.status, response.statusText);
      const data = await response.json();
      console.error(JSON.stringify(data, null, 2));
      return;
    }

    const data = await response.json();

    console.log("✅ Available Models:\n");
    console.log("─".repeat(80));

    if (data.models) {
      data.models.forEach((model, index) => {
        console.log(`\n${index + 1}. ${model.name}`);
        console.log(`   Display Name: ${model.displayName}`);
        console.log(`   Description: ${model.description}`);
        console.log(
          `   Supported Methods: ${
            model.supportedGenerationMethods?.join(", ") || "N/A"
          }`
        );
      });
    }

    console.log("\n" + "─".repeat(80));
    console.log("\n✨ Total models:", data.models?.length || 0);
  } catch (error) {
    console.error("\n❌ Error:", error.message);
  }
}

listModels();
