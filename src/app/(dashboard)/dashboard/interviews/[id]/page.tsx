import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getInterviewReport } from "@/features/interviews/db-utils";
import dynamic from "next/dynamic";

const AiSimulatorClient = dynamic(
  () => import("./ai-simulator-client").then((mod) => mod.AiSimulatorClient),
  {
    ssr: false,
    loading: () => (
      <div className="bg-muted/20 text-muted-foreground flex h-96 animate-pulse items-center justify-center rounded-lg text-xs">
        Loading simulator workspace...
      </div>
    ),
  }
);

const InterviewReportClient = dynamic(
  () => import("./interview-report-client").then((mod) => mod.InterviewReportClient),
  {
    ssr: false,
    loading: () => (
      <div className="bg-muted/20 text-muted-foreground flex h-96 animate-pulse items-center justify-center rounded-lg text-xs">
        Loading diagnostic report...
      </div>
    ),
  }
);

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function InterviewSimulatorPage({ params }: PageProps) {
  const { id } = await params;

  // 1. Verify user authentication session on the server
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // 2. Fetch the interview report configuration from PostgreSQL
  let interview = await getInterviewReport(id);

  // 3. Fallback: If not found in the DB (e.g. mock test URLs), return a default session
  if (!interview) {
    interview = {
      id,
      track: "Mock Frontend Engineer",
      userId: user.id,
      status: "PENDING",
      score: null,
      feedback: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      questions: [
        {
          id: "mock-q1",
          interviewId: id,
          content: "What are React 19 Server Actions and how do they synchronize with HTML forms?",
          codeBoiler: null,
          createdAt: new Date(),
          updatedAt: new Date(),
          answers: [],
        },
        {
          id: "mock-q2",
          interviewId: id,
          content: "Implement a utility function to merge overlapping intervals in JavaScript.",
          codeBoiler:
            "function mergeIntervals(intervals) {\n  // Write your code here\n  return [];\n}",
          createdAt: new Date(),
          updatedAt: new Date(),
          answers: [],
        },
        {
          id: "mock-q3",
          interviewId: id,
          content:
            "Explain the visual differences between absolute imports and relative imports in scale Next.js setups.",
          codeBoiler: null,
          createdAt: new Date(),
          updatedAt: new Date(),
          answers: [],
        },
      ],
      interviewSkills: [],
    };
  }

  // 4. Render evaluation report if completed, otherwise load simulator workspace
  if (interview.status === "COMPLETED") {
    // Cast dynamic type properties safely to match report specifications
    const formattedInterview = {
      id: interview.id,
      track: interview.track,
      score: interview.score,
      feedback: interview.feedback,
      createdAt: interview.createdAt,
      questions: interview.questions.map((q) => ({
        id: q.id,
        content: q.content,
        codeBoiler: q.codeBoiler,
        answers: q.answers.map((a) => ({
          transcript: a.transcript,
          codeSolution: a.codeSolution,
        })),
      })),
    };

    return <InterviewReportClient interview={formattedInterview} />;
  }

  return <AiSimulatorClient interview={interview} />;
}
