"use server";

import {
  createInterview,
  addInterviewQuestion,
  getInterviewReport,
  submitAnswerAndFeedback,
  completeInterview,
} from "@/features/interviews/db-utils";
import { generateMockQuestions, evaluateInterview } from "@/lib/gemini";
import { syncUserSession } from "@/features/auth/db-utils";
import { createClient } from "@/lib/supabase/server";

interface SetupInterviewParams {
  userId: string;
  track: string; // e.g. "Frontend", "Backend"
  difficulty: string; // e.g. "Mid-Level", "Senior"
  skills: string[];
  company: string; // e.g. "Google", "Stripe"
  duration: number; // in minutes
}

interface SubmitInterviewParams {
  interviewId: string;
  answers: {
    [questionId: string]: {
      text: string;
      code?: string;
    };
  };
}

/**
 * Server Action: Orchestrates creating the interview entry, generating dynamic questions
 * from Gemini, and saving them to the database.
 */
export async function setupInterviewSessionAction(params: SetupInterviewParams) {
  try {
    // 0. Sync the Supabase auth user into the Prisma public.users table (upsert).
    //    This ensures the foreign key constraint on public.interviews is satisfied.
    const supabase = await createClient();
    const {
      data: { user: authUser },
    } = await supabase.auth.getUser();

    if (!authUser) {
      return { success: false, error: "Not authenticated." };
    }

    await syncUserSession(
      authUser.id,
      authUser.email!,
      authUser.user_metadata?.full_name ?? null,
      authUser.user_metadata?.avatar_url ?? null
    );

    // 1. Initialize the interview session record in public.interviews
    const interview = await createInterview(params.userId, params.track, params.skills);

    // 2. Query the Gemini AI service layer for structured JSON questions
    const generatedQuestions = await generateMockQuestions({
      role: params.track,
      difficulty: params.difficulty,
      skills: params.skills,
      company: params.company,
      duration: params.duration,
    });

    // 3. Atomically store each generated question in the public.questions table
    for (const q of generatedQuestions) {
      await addInterviewQuestion(interview.id, q.content, q.codeBoiler);
    }

    // 4. Retrieve and return the fully populated interview session report
    const fullReport = await getInterviewReport(interview.id);
    if (!fullReport) {
      throw new Error("Failed to retrieve generated interview details.");
    }

    return {
      success: true,
      interview: fullReport,
    };
  } catch (error) {
    console.error("❌ setupInterviewSessionAction failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to initialize interview session",
    };
  }
}

/**
 * Server Action: Persists all final answers to PostgreSQL, invokes Gemini to grade
 * candidate performance, and transitions the mock interview status to COMPLETED.
 */
export async function submitInterviewAction(params: SubmitInterviewParams) {
  try {
    // 1. Fetch the active interview structure
    const interview = await getInterviewReport(params.interviewId);
    if (!interview) {
      throw new Error("Target interview session not found.");
    }

    const evaluatableQA: { question: string; answerText: string; answerCode?: string }[] = [];

    // 2. Transact individual answer/feedback entries for PostgreSQL integrity
    for (const q of interview.questions) {
      const candidateAns = params.answers[q.id] || { text: "", code: "" };

      // Fast mock grading metrics per individual question
      const mockQuestionScore =
        candidateAns.text.length > 80 ? 88 : candidateAns.text.length > 20 ? 68 : 30;

      await submitAnswerAndFeedback(
        q.id,
        {
          transcript: candidateAns.text || null,
          codeSolution: candidateAns.code || null,
        },
        {
          score: mockQuestionScore,
          correctness: mockQuestionScore >= 75 ? "CORRECT" : "PARTIAL",
          suggestions: "Good attempt. Expand more on runtime optimization details.",
        }
      );

      evaluatableQA.push({
        question: q.content,
        answerText: candidateAns.text || "",
        answerCode: candidateAns.code,
      });
    }

    // 3. Trigger full Gemini evaluator
    const evaluation = await evaluateInterview(evaluatableQA);

    // 4. Transition interview state to COMPLETED and serialize results to feedback column
    await completeInterview(
      params.interviewId,
      evaluation.overallRating,
      JSON.stringify(evaluation)
    );

    return {
      success: true,
    };
  } catch (error) {
    console.error("❌ submitInterviewAction failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to finalize interview assessment",
    };
  }
}
