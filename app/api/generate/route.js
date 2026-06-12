import OpenAI from "openai";

export const runtime = "nodejs";

function buildStudyPrompt(topic) {
  return `Create educational study material for:

${topic}

Generate:

Topic Overview
Key Concepts
Important Facts
Five Multiple Choice Questions with Answers
Five Short Answer Questions
Revision Notes

Use simple language suitable for school students.
Return clean markdown.`;
}

function extractOutputText(response) {
  if (response.output_text) {
    return response.output_text;
  }

  return (response.output || [])
    .flatMap((item) => item.content || [])
    .map((part) => part.text || "")
    .join("\n")
    .trim();
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    const topic = typeof body?.topic === "string" ? body.topic.trim() : "";

    if (!topic) {
      return Response.json(
        { error: "Please enter a study topic before generating notes." },
        { status: 400 }
      );
    }

    if (topic.length > 300) {
      return Response.json(
        { error: "Please keep the topic under 300 characters." },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return Response.json(
        { error: "OpenAI API key is not configured on the server." },
        { status: 500 }
      );
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.4-nano",
      instructions:
        "You are a patient school tutor. Produce accurate, age-appropriate study material in clear markdown. Avoid unsupported claims and keep explanations simple.",
      input: buildStudyPrompt(topic)
    });

    const content = extractOutputText(response);

    if (!content) {
      return Response.json(
        { error: "The AI response was empty. Please try another topic." },
        { status: 502 }
      );
    }

    return Response.json({ content });
  } catch (error) {
    console.error("OpenAI generation failed:", {
      status: error?.status,
      code: error?.code,
      type: error?.type
    });

    if (error?.status === 429) {
      return Response.json(
        {
          error:
            "The AI service is temporarily unavailable because of usage limits. Please try again later."
        },
        { status: 429 }
      );
    }

    return Response.json(
      {
        error:
          "We could not generate study notes right now. Please check your connection or try again in a moment."
      },
      { status: 500 }
    );
  }
}
