import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { stage, sector, description, documents } = body;

    const prompt = `You are a senior VC analyst who has reviewed thousands of startup data rooms. A founder is preparing for a fundraise and needs your expert assessment.

Fundraise details:
- Stage: ${stage}
- Sector: ${sector}  
- Company description: ${description}
- Documents they currently have: ${documents || "None specified"}

Please analyze their data room readiness and respond in the following JSON format only (no other text):

{
  "readinessScore": <number 0-100>,
  "readinessLabel": "<Needs Work | Getting There | Almost Ready | Investor-Ready>",
  "summary": "<2-3 sentence honest assessment of their current state>",
  "criticalMissing": [
    {"document": "<document name>", "why": "<why investors need this specifically for ${stage} ${sector}>", "priority": "critical"}
  ],
  "recommendedMissing": [
    {"document": "<document name>", "why": "<brief reason>", "priority": "recommended"}
  ],
  "presentDocuments": [
    {"document": "<document name>", "status": "good", "note": "<any improvement needed>"}
  ],
  "topActions": [
    "<specific actionable step 1>",
    "<specific actionable step 2>",
    "<specific actionable step 3>"
  ],
  "estimatedTimeToClose": "<realistic estimate like '2-3 months with proper prep'>",
  "vcPerspective": "<one frank insight from an investor's perspective about what could make or break this raise>"
}

Be specific to the stage and sector. Be honest but constructive. Focus on what actually matters to investors.`;

    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 1500,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response type");
    }

    // Extract JSON from response
    const jsonMatch = content.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No JSON found in response");
    }

    const analysis = JSON.parse(jsonMatch[0]);
    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze data room. Please try again." },
      { status: 500 }
    );
  }
}
