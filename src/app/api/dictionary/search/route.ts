import { NextResponse } from "next/server";

// Fallback dictionary for common English to Korean translations
const fallbackDictionary: { [key: string]: string } = {
  hello: "안녕하세요",
  hi: "안녕",
  "thank you": "감사합니다",
  thanks: "감사",
  goodbye: "안녕히 가세요",
  bye: "잘 가",
  yes: "네",
  no: "아니요",
  please: "부탁합니다",
  sorry: "미안합니다",
  excuse: "실례합니다",
  friend: "친구",
  family: "가족",
  mother: "어머니",
  father: "아버지",
  school: "학교",
  teacher: "선생님",
  student: "학생",
  book: "책",
  library: "도서관",
  food: "음식",
  water: "물",
  coffee: "커피",
  restaurant: "식당",
  house: "집",
  love: "사랑",
  happy: "행복한",
  sad: "슬픈",
  good: "좋은",
  bad: "나쁜",
  beautiful: "아름다운",
  korea: "한국",
  korean: "한국어",
  english: "영어",
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");

    if (!query) {
      return NextResponse.json(
        { error: "Search query is required" },
        { status: 400 }
      );
    }

    // Detect if query is Korean or English
    const isKorean = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(query);
    const sourceLang = isKorean ? "ko-KR" : "en-US";
    const targetLang = isKorean ? "en-US" : "ko-KR";

    let translatedText = "";

    // Check fallback dictionary first for English queries
    if (!isKorean && fallbackDictionary[query.toLowerCase()]) {
      translatedText = fallbackDictionary[query.toLowerCase()];
    } else {
      // Use MyMemory Translation API (free, no registration needed)
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          query
        )}&langpair=${sourceLang}|${targetLang}`
      );

      if (!response.ok) {
        return NextResponse.json(
          { error: "Translation failed" },
          { status: response.status }
        );
      }

      const data = await response.json();

      if (data.responseStatus !== 200) {
        return NextResponse.json(
          { error: data.responseDetails || "Translation failed" },
          { status: 400 }
        );
      }

      translatedText = data.responseData.translatedText;
    }

    // Romanization for Korean text
    // Apply romanization to the Korean text (either input or output)
    const koreanText = isKorean ? query : translatedText;
    const romanization = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(koreanText)
      ? romanizeKorean(koreanText)
      : "";

    // Format result
    const result = {
      query: query,
      translation: translatedText,
      romanization: romanization,
      translationRomanization: !isKorean && romanization ? romanization : "",
      source: sourceLang,
      target: targetLang,
      isKorean: isKorean,
      provider: "MyMemory",
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("Dictionary API error:", error);
    return NextResponse.json(
      { error: "Failed to search dictionary" },
      { status: 500 }
    );
  }
}

// Simple Korean romanization (basic approximation)
function romanizeKorean(text: string): string {
  // Common full words first
  const commonWords: { [key: string]: string } = {
    안녕하세요: "annyeonghaseyo",
    안녕: "annyeong",
    감사합니다: "gamsahamnida",
    여보세요: "yeoboseyo",
    친구: "chingu",
    학교: "hakgyo",
    도서관: "doseogwan",
  };

  // Check if it's a common word
  if (commonWords[text]) {
    return commonWords[text];
  }

  const romanizationMap: { [key: string]: string } = {
    가: "ga",
    나: "na",
    다: "da",
    라: "ra",
    마: "ma",
    바: "ba",
    사: "sa",
    아: "a",
    자: "ja",
    차: "cha",
    카: "ka",
    타: "ta",
    파: "pa",
    하: "ha",
    감: "gam",
    합: "hap",
    니: "ni",
    안: "an",
    녕: "nyeong",
    세: "se",
    요: "yo",
    도: "do",
    서: "seo",
    관: "gwan",
    학: "hak",
    교: "gyo",
    친: "chin",
    구: "gu",
    이: "i",
    책: "chaek",
    여: "yeo",
    보: "bo",
  };

  // This is a very basic romanization
  // For production, use a proper library like hangul-romanization
  let result = "";
  for (let char of text) {
    result += romanizationMap[char] || char;
  }
  return result;
}
