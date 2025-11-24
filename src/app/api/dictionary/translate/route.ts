import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { text, source, target } = await request.json();

    if (!process.env.NAVER_CLIENT_ID || !process.env.NAVER_CLIENT_SECRET) {
      return NextResponse.json(
        { error: "Naver API credentials not configured" },
        { status: 500 }
      );
    }

    // Papago Translation API
    const response = await fetch("https://openapi.naver.com/v1/papago/n2mt", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "X-Naver-Client-Id": process.env.NAVER_CLIENT_ID,
        "X-Naver-Client-Secret": process.env.NAVER_CLIENT_SECRET,
      },
      body: new URLSearchParams({
        source: source || "en", // en, ko, ja, zh-CN, etc
        target: target || "ko",
        text: text,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return NextResponse.json(
        { error: error.errorMessage || "Translation failed" },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json({
      translatedText: data.message.result.translatedText,
      source: source || "en",
      target: target || "ko",
    });
  } catch (error) {
    console.error("Papago API error:", error);
    return NextResponse.json(
      { error: "Failed to translate text" },
      { status: 500 }
    );
  }
}
