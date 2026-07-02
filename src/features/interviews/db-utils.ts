import { db } from "@/lib/db";
import { InterviewStatus } from "@prisma/client";

/**
 * Create a new mock interview session and associate it with a set of active skill tags.
 */
export async function createInterview(userId: string, track: string, skillNames: string[]) {
  // Verify that the user exists in our local PostgreSQL database first.
  const user = await db.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new Error(`User with ID ${userId} does not exist in the public schema`);
  }

  // Fetch matchable skill records
  const skills = await db.skill.findMany({
    where: {
      name: { in: skillNames },
    },
  });

  const interview = await db.interview.create({
    data: {
      userId,
      track,
      status: InterviewStatus.PENDING,
      interviewSkills: {
        create: skills.map((skill) => ({
          skillId: skill.id,
          score: 0, // initial placeholder score
        })),
      },
    },
    include: {
      interviewSkills: {
        include: {
          skill: true,
        },
      },
    },
  });

  // Track event in history log
  await db.interviewHistory.create({
    data: {
      userId,
      action: `Started ${track} Interview`,
      metadata: {
        interviewId: interview.id,
      },
    },
  });

  return interview;
}

/**
 * Add an AI-generated question entry to an active mock interview.
 */
export async function addInterviewQuestion(
  interviewId: string,
  content: string,
  codeBoiler?: string | null
) {
  return await db.question.create({
    data: {
      interviewId,
      content,
      codeBoiler: codeBoiler || null,
    },
  });
}

/**
 * Atomically create an answer transcript entry and save its AI-generated feedback analysis.
 */
export async function submitAnswerAndFeedback(
  questionId: string,
  answerData: {
    transcript?: string | null;
    codeSolution?: string | null;
    audioUrl?: string | null;
    responseTime?: number | null;
  },
  feedbackData: {
    score: number;
    correctness: string;
    complexity?: string | null;
    suggestions: string;
  }
) {
  return await db.$transaction(async (tx) => {
    // 1. Create the Answer entry
    const answer = await tx.answer.create({
      data: {
        questionId,
        transcript: answerData.transcript || null,
        codeSolution: answerData.codeSolution || null,
        audioUrl: answerData.audioUrl || null,
        responseTime: answerData.responseTime || null,
      },
    });

    // 2. Create the associated Feedback diagnostic entry
    const feedback = await tx.feedback.create({
      data: {
        answerId: answer.id,
        score: feedbackData.score,
        correctness: feedbackData.correctness,
        complexity: feedbackData.complexity || null,
        suggestions: feedbackData.suggestions,
      },
    });

    return { answer, feedback };
  });
}

/**
 * Complete the mock interview session, record the aggregate score and final feedback text.
 */
export async function completeInterview(interviewId: string, score: number, feedback: string) {
  const updatedInterview = await db.interview.update({
    where: { id: interviewId },
    data: {
      status: InterviewStatus.COMPLETED,
      score,
      feedback,
    },
  });

  // Track event in history log
  await db.interviewHistory.create({
    data: {
      userId: updatedInterview.userId,
      action: `Completed ${updatedInterview.track} Interview`,
      metadata: {
        interviewId: updatedInterview.id,
        score: updatedInterview.score,
      },
    },
  });

  return updatedInterview;
}

/**
 * Retrieve the full diagnostic transcript report of a completed interview.
 */
export async function getInterviewReport(interviewId: string) {
  return await db.interview.findUnique({
    where: { id: interviewId },
    include: {
      questions: {
        include: {
          answers: {
            include: {
              feedback: true,
            },
          },
        },
      },
      interviewSkills: {
        include: {
          skill: true,
        },
      },
    },
  });
}

/**
 * Aggregate summary statistics for user mock sessions.
 */
export async function getUserAnalytics(userId: string) {
  const interviews = await db.interview.findMany({
    where: {
      userId,
      status: InterviewStatus.COMPLETED,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const totalInterviews = interviews.length;
  const avgScore =
    totalInterviews > 0
      ? Math.round(interviews.reduce((acc, curr) => acc + (curr.score || 0), 0) / totalInterviews)
      : 0;

  return {
    totalInterviews,
    avgScore,
    history: interviews.map((item) => ({
      id: item.id,
      track: item.track,
      score: item.score,
      date: item.createdAt,
    })),
  };
}
