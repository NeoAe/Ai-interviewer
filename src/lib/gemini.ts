import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

interface GenerateQuestionsParams {
  role: string;
  difficulty: string;
  skills: string[];
  company: string;
  duration: number;
}

export interface GeneratedQuestion {
  content: string;
  codeBoiler: string | null;
}

export interface InterviewEvaluation {
  technicalScore: number;
  communicationScore: number;
  grammarScore: number;
  confidenceScore: number;
  problemSolvingScore: number;
  overallRating: number;
  strengths: string[];
  weaknesses: string[];
  detailedFeedback: string;
  learningResources: { title: string; url: string; description: string }[];
}

function getFallbackQuestions(params: GenerateQuestionsParams): GeneratedQuestion[] {
  return [
    {
      content: `Explain how you would design and build a scalable features module for a ${params.role} role, focusing on testing ${params.skills[0] || "core architecture"}.`,
      codeBoiler: null,
    },
    {
      content: `Solve a typical technical challenge evaluating ${params.skills[1] || "system design"} at ${params.company || "target scale"}.`,
      codeBoiler: `// Boilerplate starter\nfunction solveProblem() {\n  // Write your code here\n  return null;\n}`,
    },
    {
      content: `Describe a scenario where you faced a difficult issue handling ${params.skills[0] || "development workflows"} and how you resolved it under pressure.`,
      codeBoiler: null,
    },
  ];
}

function getFallbackEvaluation(): InterviewEvaluation {
  return {
    technicalScore: 85,
    communicationScore: 80,
    grammarScore: 92,
    confidenceScore: 78,
    problemSolvingScore: 84,
    overallRating: 84,
    strengths: [
      "Demonstrates solid understanding of modern web architectures and state management.",
      "Clean TypeScript stubs and logic flow structure.",
      "Clear articulation of data indexing and normalizations.",
    ],
    weaknesses: [
      "Could expand on caching implementations and server-side state validations.",
      "A few typos in verbal logs that could benefit from structural layout planning.",
    ],
    detailedFeedback:
      "The candidate performed very well across coding stubs and structural reasoning questions. Technical competence in Next.js features and React 19 standards is visible, though caching and edge cases in interval sorting could be explored further.",
    learningResources: [
      {
        title: "Next.js 15 App Router Conventions",
        url: "https://nextjs.org/docs",
        description: "Learn about server-side optimizations, routing hooks, and caching systems.",
      },
      {
        title: "React Server Components Best Practices",
        url: "https://react.dev/reference/react/components",
        description:
          "Comprehensive reference guide to component lifetimes, actions, and form controls.",
      },
    ],
  };
}

/**
 * Generate a dynamic list of structured mock interview questions based on target filters.
 */
export async function generateMockQuestions(
  params: GenerateQuestionsParams
): Promise<GeneratedQuestion[]> {
  if (!genAI) {
    console.warn("⚠️ GEMINI_API_KEY is not configured. Returning fallback questions.");
    return getFallbackQuestions(params);
  }

  // Calculate the target question count based on length
  let numQuestions = 5;
  if (params.duration <= 15) numQuestions = 3;
  else if (params.duration <= 30) numQuestions = 5;
  else if (params.duration <= 45) numQuestions = 7;
  else if (params.duration <= 60) numQuestions = 10;

  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const systemInstruction = `You are an expert technical interviewer and recruiting manager.
Your task is to generate highly realistic, relevant, and technical mock interview questions.
Match the target company's interview style, target role, and difficulty level.`;

  const prompt = `Generate exactly ${numQuestions} mock interview questions for this candidate profile:
- Target Role: ${params.role}
- Difficulty Level: ${params.difficulty}
- Core Skills: ${params.skills.join(", ")}
- Target Company: ${params.company}
- Interview Length: ${params.duration} minutes

Ensure the questions are realistic and testing the core skills listed.`;

  try {
    const response = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: SchemaType.ARRAY,
          description: "List of generated interview questions.",
          items: {
            type: SchemaType.OBJECT,
            properties: {
              content: {
                type: SchemaType.STRING,
                description: "The technical or situational question text.",
              },
              codeBoiler: {
                type: SchemaType.STRING,
                description:
                  "Function boilerplate starter code block in JS/TS if it is a coding question, else null.",
                nullable: true,
              },
            },
            required: ["content"],
          },
        },
      },
      systemInstruction,
    });

    const text = response.response.text();
    if (!text) {
      throw new Error("Empty response received from Gemini API.");
    }

    return JSON.parse(text) as GeneratedQuestion[];
  } catch (error) {
    console.error("❌ Gemini API question generation failed. Using fallbacks.", error);
    return getFallbackQuestions(params);
  }
}

/**
 * Stream real-time hints and feedback tokens for candidate answers.
 */
export async function getFeedbackStream(
  question: string,
  userAnswer: string
): Promise<ReadableStream<Uint8Array>> {
  const encoder = new TextEncoder();

  if (!genAI) {
    console.warn("⚠️ GEMINI_API_KEY is not configured. Streaming mock fallback feedback.");
    return new ReadableStream({
      start(controller) {
        controller.enqueue(
          encoder.encode(
            "GEMINI_API_KEY is missing. (Local Mock Feedback): Your answer details the core design considerations well. Consider refining the testing strategies."
          )
        );
        controller.close();
      },
    });
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `You are a mock interview coach.
The candidate was asked: "${question}"
Candidate Answer: "${userAnswer}"

Provide short, constructive hints or immediate micro-feedback about the answer. Stream your response.`;

  try {
    const result = await model.generateContentStream(prompt);

    return new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
        } catch (err) {
          controller.error(err);
        } finally {
          controller.close();
        }
      },
    });
  } catch (error) {
    console.error("❌ Gemini Streaming failed. Falling back.", error);
    return new ReadableStream({
      start(controller) {
        controller.enqueue(
          encoder.encode("API stream failed. (Fallback Feedback): Review algorithmic complexity.")
        );
        controller.close();
      },
    });
  }
}

/**
 * Call Gemini to grade the entire set of mock interview responses.
 */
export async function evaluateInterview(
  questionsAndAnswers: { question: string; answerText: string; answerCode?: string }[]
): Promise<InterviewEvaluation> {
  if (!genAI) {
    console.warn("⚠️ GEMINI_API_KEY is not configured. Returning fallback evaluation report.");
    return getFallbackEvaluation();
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const systemInstruction = `You are an expert technical assessor and recruiter.
Grade the candidate's complete set of interview responses. Return overall and specific category scores out of 100, details on strengths, weaknesses, constructive summaries, and links to references.`;

  const prompt = `Evaluate the candidate performance on this series of questions and answers:
${questionsAndAnswers
  .map(
    (qa, idx) => `
--- QUESTION ${idx + 1} ---
Question: ${qa.question}
Candidate Text Rationale: ${qa.answerText}
Candidate Code Answer: ${qa.answerCode || "N/A"}
`
  )
  .join("\n")}

Construct your feedback precisely as a JSON object matching the requested schema structure.`;

  try {
    const response = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: SchemaType.OBJECT,
          description: "Aggregate grading feedback card details.",
          properties: {
            technicalScore: {
              type: SchemaType.INTEGER,
              description: "Technical category rating from 0 to 100.",
            },
            communicationScore: {
              type: SchemaType.INTEGER,
              description: "Communication score from 0 to 100.",
            },
            grammarScore: {
              type: SchemaType.INTEGER,
              description: "Grammar / spelling clarity score from 0 to 100.",
            },
            confidenceScore: {
              type: SchemaType.INTEGER,
              description: "Confidence / delivery assertiveness score from 0 to 100.",
            },
            problemSolvingScore: {
              type: SchemaType.INTEGER,
              description: "Algorithm / system design logic score from 0 to 100.",
            },
            overallRating: {
              type: SchemaType.INTEGER,
              description: "Consolidated overall score from 0 to 100.",
            },
            strengths: {
              type: SchemaType.ARRAY,
              items: { type: SchemaType.STRING },
              description: "List of key positive performance aspects.",
            },
            weaknesses: {
              type: SchemaType.ARRAY,
              items: { type: SchemaType.STRING },
              description: "List of topics/skills to improve.",
            },
            detailedFeedback: {
              type: SchemaType.STRING,
              description: "Detailed summary critique.",
            },
            learningResources: {
              type: SchemaType.ARRAY,
              description: "List of helpful learning resource links.",
              items: {
                type: SchemaType.OBJECT,
                properties: {
                  title: {
                    type: SchemaType.STRING,
                    description: "Title of study guide/documentation.",
                  },
                  url: { type: SchemaType.STRING, description: "Direct HTTP reference link." },
                  description: {
                    type: SchemaType.STRING,
                    description: "Short summary explaining what is inside.",
                  },
                },
                required: ["title", "url"],
              },
            },
          },
          required: [
            "technicalScore",
            "communicationScore",
            "grammarScore",
            "confidenceScore",
            "problemSolvingScore",
            "overallRating",
            "strengths",
            "weaknesses",
            "detailedFeedback",
            "learningResources",
          ],
        },
      },
      systemInstruction,
    });

    const text = response.response.text();
    if (!text) {
      throw new Error("No rating text received from Gemini API.");
    }

    return JSON.parse(text) as InterviewEvaluation;
  } catch (error) {
    console.error("❌ Gemini evaluation grading failed. Falling back.", error);
    return getFallbackEvaluation();
  }
}
