import { BusinessType, GeneratedContent, PackageTier, Post } from "./types";

function fixMalformedJson(jsonString: string): string {
  let fixed = jsonString;

  fixed = fixed.replace(/#(\w+)",/g, '"#$1",');
  fixed = fixed.replace(/#(\w+)"(\s*\])/g, '"#$1"$2');

  fixed = fixed.replace(/"#/g, '"#');

  const hashtagPattern = /\[([^\]]*?"[^"]*?"[^\]]*?)\]/g;
  let match;
  while ((match = hashtagPattern.exec(fixed)) !== null) {
    const fullMatch = match[0];
    const inner = match[1];
    const fixedInner = inner.replace(/#(\w+)(?=",|\s)/g, '"#$1');
    if (fixedInner !== inner) {
      fixed = fixed.replace(fullMatch, '[' + fixedInner + ']');
    }
  }

  fixed = fixed.replace(/#([ąęóśżźćńĄĘÓŚŻŹĆŁŃ]+)/g, '"#$1"');

  const arrayPattern = /(\w+):\s*\[([^\]]*?)\]/g;
  let arrMatch;
  while ((arrMatch = arrayPattern.exec(fixed)) !== null) {
    const fullMatch = arrMatch[0];
    const arrayContent = arrMatch[2];
    const items = arrayContent.split(',');
    const fixedItems = items.map(item => {
      const trimmed = item.trim();
      if (!trimmed) return item;
      if (trimmed.startsWith('"') && trimmed.endsWith('"')) return item;
      if (trimmed.startsWith('#')) {
        return `"${trimmed}"`;
      }
      return item;
    });
    if (fixedItems.join(',') !== arrayContent) {
      fixed = fixed.replace(fullMatch, arrMatch[1] + ': [' + fixedItems.join(',') + ']');
    }
  }

  return fixed;
}

function getPackageDescription(tier: PackageTier): string {
  switch (tier) {
    case 169:
      return "Basic - simple posts focused on content, minimal engagement tactics";
    case 249:
      return "Standard - mix of content and engagement tactics, some calls-to-action";
    case 499:
      return "Premium - viral-style posts, storytelling, trend-jacking, maximum engagement";
    default:
      return "Standard";
  }
}

function formatAnswersForPrompt(answers: Record<string, any>): string {
  return Object.entries(answers)
    .map(([key, value]) => {
      if (value === null || value === undefined) {
        return `- ${key}: N/A`;
      }
      if (typeof value === "object" && !Array.isArray(value)) {
        const formattedDays = Object.entries(value)
          .map(([day, data]: [string, any]) => {
            if (data && data.open) {
              return `${day}: ${data.start}-${data.end}`;
            }
            return `${day}: zamknięte`;
          })
          .join(", ");
        return `- ${key}: ${formattedDays}`;
      }
      if (Array.isArray(value)) {
        return `- ${key}: ${value.join(", ")}`;
      }
      return `- ${key}: ${String(value)}`;
    })
    .join("\n");
}

export async function generatePosts(
  businessType: BusinessType,
  location: string,
  pricingModel: string,
  target: string,
  socialMedia: string[],
  packageTier: PackageTier,
  categoryAnswers: Record<string, any>,
  language: "pl" | "en",
  isDemo: boolean = false,
): Promise<GeneratedContent> {
  const weeks = 8;
  const postsPerWeek = 3;
  const today = new Date().toISOString().split("T")[0];

  const systemPrompt = `You are a professional social media marketing expert. Output valid JSON only.
CRITICAL: Ensure all strings have proper quotes. Array elements must be properly quoted.
Example: "hashtags": ["#tag1", "#tag2", "#tag3"]
NEVER: "hashtags": ["#tag1", #tag2", "#tag3"]
json`;

  const userPrompt = `Generate ${weeks} weeks of social media post ideas (${postsPerWeek} posts per week = ${weeks * postsPerWeek} posts total).

IMPORTANT: Today is ${today}. First post date MUST be ${today}.

Context:
- Business Type: ${businessType}
- Location: ${location}
- Pricing Model: ${pricingModel}
- Target Audience: ${target}
- Platforms: ${socialMedia.join(", ")}
- Package Tier: ${packageTier} PLN - ${getPackageDescription(packageTier)}
- Language: ${language === "pl" ? "Polish" : "English"}
- Additional Business Details:
${formatAnswersForPrompt(categoryAnswers)}

Output JSON format:
{
  "posts": [
    {
      "week": 1,
      "day": "Monday",
      "date": "${today}",
      "platform": "instagram",
      "type": "post",
      "copy": "Post content",
      "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"],
      "ideas": "Creative description"
    }
  ]
}

Rules:
1. Start date MUST be ${today}
2. Posts: Monday, Wednesday, Friday
3. First post: ${today}
4. Use ONLY user's selected platforms
5. Mix: carousel, video, story, post, reel
6. ${packageTier} PLN: ${packageTier === 169 ? "Straightforward, informative" : packageTier === 249 ? "Engagement hooks and questions" : "Storytelling, trends, viral-style"}
7. All copy in ${language === "pl" ? "Polish" : "English"}`;

  const response = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`DeepSeek API error: ${errorText}`);
  }

  const data = await response.json();
  console.log("[DeepSeek] Raw API response:", JSON.stringify(data, null, 2));

  const content = data.choices?.[0]?.message?.content;
  console.log("[DeepSeek] Content string:", content);

  if (!content) {
    console.error("[DeepSeek] No content in response:", data);
    throw new Error("Failed to generate content");
  }

  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch (e) {
    console.warn("[DeepSeek] Initial JSON parse failed, attempting to fix...");
    const fixed = fixMalformedJson(content);
    try {
      parsed = JSON.parse(fixed);
      console.log("[DeepSeek] Successfully fixed JSON");
    } catch (e2) {
      console.error("[DeepSeek] JSON fix failed. Full content:", content);
      console.error("[DeepSeek] Attempted fix:", fixed);
      throw new Error(`Invalid JSON from DeepSeek after repair attempts`);
    }
  }

  if (!parsed.posts || !Array.isArray(parsed.posts)) {
    throw new Error("Invalid response format: missing posts array");
  }

  return {
    posts: parsed.posts as Post[],
    isDemo,
    generatedAt: new Date().toISOString(),
  };
}
