export interface AISuggestionInput {
  city: string;
  temperature: number;
  humidity: number;
  weatherDescription: string;
  soilType: string;
}

const OPENROUTER_API_KEY =
  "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";

export const getAICropSuggestion = async (
  input: AISuggestionInput
): Promise<string> => {
  const prompt = `You are an expert agricultural advisor. Based on the following conditions, provide 3-5 specific crop recommendations with brief reasoning for each.

Weather Data:
- Location: ${input.city}
- Temperature: ${input.temperature}°C
- Humidity: ${input.humidity}%
- Weather Condition: ${input.weatherDescription}
- Soil Type: ${input.soilType}

Please provide:
1. Best crops to grow right now
2. Short reason why each crop suits these conditions
3. One quick farming tip for this weather

Be concise and practical for a small-scale farmer. Provide complete, unabbreviated output.`;

  const body = JSON.stringify({
    model: "stepfun/step-3.5-flash",
    messages: [{ role: "user", content: prompt }],
  });

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://agrinova.app",
          "X-Title": "AgriNova",
        },
        body,
      }
    );

    if (!response.ok) {
      const errData = await response.json();
      console.error("OpenRouter error:", JSON.stringify(errData));
      throw new Error(
        errData?.error?.message || `HTTP ${response.status} from OpenRouter`
      );
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content ?? "No suggestion available.";
  } catch (error: any) {
    console.error("AI suggestion error:", error.message);
    throw new Error(error.message || "Failed to get AI crop suggestions.");
  }
};
