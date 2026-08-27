import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export async function POST(request: Request) {
  try {
    const { message, tone, action } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-3.6-flash",
    });

    let prompt = "";

    if (action === "improve") {
      prompt = `
You are Replixa AI, a professional reply assistant.

Improve the following reply while keeping its original meaning.

Make it:
- Natural
- Clear
- Human-sounding
- Concise
- Professional
- Free from unnecessary wording

Original reply:
${message}

Return ONLY the improved reply.
`;
    } else {
      prompt = `
You are Replixa AI, a professional AI reply assistant.

Create a natural and polished reply to the message below.

Tone: ${tone}

Original message:
${message}

Rules:
- Write only the reply.
- Do not explain your answer.
- Keep it natural and human.
- Match the requested tone.
- Do not use unnecessary quotation marks.
`;
    }

    const result = await model.generateContent(prompt);

    const reply = result.response.text();

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("AI generation error:", error);

    return NextResponse.json(
      { error: "Failed to generate reply" },
      { status: 500 }
    );
  }
}