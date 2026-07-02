"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useInterviewSession } from "@/features/interviews/hooks/use-interview-session";
import { submitInterviewAction } from "@/features/interviews/ai-actions";
import Editor from "@monaco-editor/react";
import { useWebSpeech } from "@/features/interviews/hooks/use-web-speech";
import { AvatarVisualizer } from "@/components/dashboard/avatar-visualizer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import {
  Mic,
  MicOff,
  Clock,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  FileCode,
  ListTodo,
  Sparkles,
  CloudLightning,
  AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Question {
  id: string;
  content: string;
  codeBoiler: string | null;
}

interface Interview {
  id: string;
  track: string;
  questions: Question[];
}

interface AiSimulatorClientProps {
  interview: Interview;
}

export function AiSimulatorClient({ interview }: AiSimulatorClientProps) {
  const router = useRouter();
  const questions = interview.questions;

  const {
    currentQuestionIndex,
    setCurrentQuestionIndex,
    answers,
    updateAnswer,
    timeLeft,
    isSaving,
    resetSession,
  } = useInterviewSession(interview.id, questions);

  const [speechTranscript, setSpeechTranscript] = React.useState<string[]>([]);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = React.useState(false);
  const [isRecordingSimulated, setIsRecordingSimulated] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const activeQuestion = questions[currentQuestionIndex];
  const activeAnswer = answers[activeQuestion?.id] || { text: "", code: "" };

  // Voice transcript callback integration
  const handleTranscriptChange = (text: string) => {
    updateAnswer(activeQuestion.id, {
      text: activeAnswer.text ? `${activeAnswer.text} ${text}` : text,
    });
    setSpeechTranscript((prev) => [...prev, `[Verbal Response]: ${text}`]);
  };

  // Voice commands callbacks
  const handleCommandTriggered = (command: string) => {
    if (command === "next") {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSpeechTranscript((prev) => [...prev, "💬 [Voice Command]: Advanced to next question"]);
      }
    } else if (command === "back") {
      if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex(currentQuestionIndex - 1);
        setSpeechTranscript((prev) => [
          ...prev,
          "💬 [Voice Command]: Moved back to previous question",
        ]);
      }
    } else if (command === "clear") {
      updateAnswer(activeQuestion.id, { text: "" });
      setSpeechTranscript((prev) => [...prev, "💬 [Voice Command]: Cleared response text draft"]);
    }
  };

  // Instantiate Voice WebSpeech Hook
  const {
    isSupported: isVoiceSupported,
    isListening,
    isSpeaking,
    startListening,
    stopListening,
    speak,
    cancelSpeaking,
  } = useWebSpeech({
    onTranscriptChange: handleTranscriptChange,
    onCommandTriggered: handleCommandTriggered,
  });

  // Automatically read questions aloud when the active question changes
  React.useEffect(() => {
    if (activeQuestion && isVoiceSupported) {
      speak(activeQuestion.content);
    }
    return () => {
      cancelSpeaking();
    };
  }, [currentQuestionIndex, activeQuestion, speak, cancelSpeaking, isVoiceSupported]);

  // Sync AI avatar states dynamically
  const aiState = isSpeaking ? "speaking" : isListening ? "listening" : "thinking";

  // Check active recording parameters
  const isCurrentlyRecording = isVoiceSupported ? isListening : isRecordingSimulated;

  // Timer format (MM:SS)
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Microphone toggle button action
  const toggleRecording = () => {
    if (!isVoiceSupported) {
      // Mock Fallback implementation for unsupported browsers
      if (!isRecordingSimulated) {
        setIsRecordingSimulated(true);
        const mockVerbalPhrases = [
          "To approach this, I would first define the components and design guidelines.",
          "Then I would design the data models and ensure normalization to keep integrity.",
          "For performance optimization, I'll leverage caching to reduce SQL roundtrips.",
        ];
        const randomPhrase =
          mockVerbalPhrases[Math.floor(Math.random() * mockVerbalPhrases.length)];

        setTimeout(() => {
          setSpeechTranscript((prev) => [...prev, `[Verbal (Mock Fallback)]: ${randomPhrase}`]);
          updateAnswer(activeQuestion.id, {
            text: activeAnswer.text ? `${activeAnswer.text} ${randomPhrase}` : randomPhrase,
          });
          setIsRecordingSimulated(false);
        }, 2000);
      }
      return;
    }

    // Standard native recording toggling
    if (isListening) {
      stopListening();
    } else {
      startListening();
      setSpeechTranscript((prev) => [
        ...prev,
        "🎙️ Listening to microphone... (Say 'next' or 'clear' as voice shortcuts)",
      ]);
    }
  };

  const handleSubmitInterview = async () => {
    setIsSubmitting(true);
    setIsSubmitModalOpen(false);
    try {
      const res = await submitInterviewAction({
        interviewId: interview.id,
        answers: Object.fromEntries(
          Object.entries(answers).map(([qid, ans]) => [qid, { text: ans.text, code: ans.code }])
        ),
      });

      if (res.success) {
        resetSession();
        router.push(`/dashboard/interviews/${interview.id}`);
        router.refresh();
      } else {
        alert(res.error || "Failed to submit interview analysis report.");
        setIsSubmitting(false);
      }
    } catch (e) {
      console.error(e);
      alert("Submission assessment failed. Using defaults.");
      setIsSubmitting(false);
    }
  };

  const progressPercent = Math.round(((currentQuestionIndex + 1) / questions.length) * 100);

  return (
    <div className="animate-in fade-in mx-auto max-w-6xl space-y-6 px-1 duration-300">
      {/* Top Header Session Bar */}
      <div className="bg-card border-border/50 flex flex-col justify-between gap-4 rounded-xl border p-4 shadow-sm backdrop-blur-md md:flex-row md:items-center">
        <div className="space-y-1.5">
          <div className="flex items-center space-x-2">
            <span className="bg-primary h-2 w-2 animate-ping rounded-full" />
            <h1 className="text-foreground max-w-[280px] truncate text-base font-bold sm:max-w-md">
              {interview.track} Interview Simulation
            </h1>
          </div>

          <div className="text-muted-foreground flex items-center space-x-3 text-xs">
            <span className="flex items-center">
              <ListTodo className="mr-1 h-3.5 w-3.5" />
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="flex items-center">
              {isSaving ? (
                <>
                  <span className="mr-1.5 h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                  Saving draft...
                </>
              ) : (
                <>
                  <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Draft autosaved
                </>
              )}
            </span>
          </div>
        </div>

        {/* Timer countdown widget */}
        <div
          className={cn(
            "flex items-center space-x-2.5 rounded-lg border px-4 py-2 font-mono text-sm shadow-inner",
            timeLeft < 300
              ? "bg-destructive/10 text-destructive border-destructive/20 animate-pulse"
              : "bg-muted/40 text-foreground border-border/50"
          )}
        >
          <Clock className="h-4 w-4" />
          <span className="font-semibold tracking-wide">{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="text-muted-foreground flex animate-pulse justify-between px-0.5 text-[11px] font-bold uppercase tracking-wider">
          <span>Progress</span>
          <span>{progressPercent}% Complete</span>
        </div>
        <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
          <motion.div
            className="bg-primary h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Simulator Interface Panels */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Left Side: Avatar Visualizer & Transcription */}
        <div className="space-y-6 lg:col-span-2">
          <Card className="border-border/50 bg-card/60 relative flex h-[320px] items-center justify-center overflow-hidden border shadow-sm backdrop-blur-md">
            <AvatarVisualizer state={aiState} />
          </Card>

          {/* Transcript Logs Panel */}
          <Card className="border-border/50 bg-card/60 flex h-[250px] flex-col justify-between border shadow-sm backdrop-blur-md">
            <CardHeader className="border-border/30 border-b py-3.5">
              <CardTitle className="text-muted-foreground flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="text-primary h-3.5 w-3.5" />
                Live Speech Transcript
              </CardTitle>
            </CardHeader>

            <CardContent className="text-muted-foreground flex-1 space-y-2.5 overflow-y-auto p-4 font-mono text-[11px]">
              {/* Accessibility Warning for unsupported browsers */}
              {!isVoiceSupported && (
                <div className="mb-2 flex items-start gap-1.5 rounded-lg border border-amber-500/20 bg-amber-500/10 p-2.5 font-sans text-[10px] font-medium leading-relaxed text-amber-600 dark:text-amber-400">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Speech recognition is not supported in this browser. Running simulator in mock
                    fallback mode.
                  </span>
                </div>
              )}

              {speechTranscript.length === 0 ? (
                <div className="text-muted-foreground/60 py-10 text-center italic">
                  Transcript feed will appear here as you speak.
                </div>
              ) : (
                speechTranscript.map((line, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-muted/40 border-border/40 rounded-lg border p-2"
                  >
                    {line}
                  </motion.div>
                ))
              )}
            </CardContent>

            <CardFooter className="border-border/30 bg-muted/20 flex justify-center border-t py-3">
              <Button
                variant={isCurrentlyRecording ? "destructive" : "outline"}
                size="sm"
                onClick={toggleRecording}
                className="w-full text-xs font-semibold"
                aria-label={isCurrentlyRecording ? "Mute Microphone" : "Activate Microphone"}
              >
                {isCurrentlyRecording ? (
                  <>
                    <MicOff className="mr-1.5 h-3.5 w-3.5 animate-pulse" />
                    Mute Microphone
                  </>
                ) : (
                  <>
                    <Mic className="mr-1.5 h-3.5 w-3.5" />
                    {isVoiceSupported ? "Activate Voice Capture" : "Simulate Verbal Response"}
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Right Side: Question Card & Inputs */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {activeQuestion && (
              <motion.div
                key={activeQuestion.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Question Prompt Card */}
                <Card className="border-border/50 bg-card border shadow-sm">
                  <CardHeader className="border-border/20 border-b pb-3">
                    <CardTitle className="text-primary text-xs font-bold uppercase tracking-wider">
                      Question {currentQuestionIndex + 1}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <p className="text-foreground text-pretty text-sm font-semibold leading-relaxed">
                      {activeQuestion.content}
                    </p>
                  </CardContent>
                </Card>

                {/* Answer Area Layout */}
                <Card className="border-border/50 bg-card border shadow-sm">
                  <CardHeader className="border-border/20 border-b pb-3">
                    <CardTitle className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                      <FileCode className="h-4 w-4" />
                      Answer Response
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col p-0">
                    {/* Optional code boiler inputs */}
                    {activeQuestion.codeBoiler && (
                      <div className="border-border/30 flex-1 border-b font-mono text-xs">
                        <div className="bg-muted/30 border-border/20 text-muted-foreground flex items-center justify-between border-b px-4 py-2 text-[10px] font-semibold tracking-wider">
                          <span>CODE EDITOR TOOL</span>
                          <span className="bg-primary/10 text-primary rounded px-1.5 py-0.5 text-[9px] font-bold uppercase">
                            typescript
                          </span>
                        </div>
                        <div className="border-border/10 h-44 w-full border-t">
                          <Editor
                            height="100%"
                            language="typescript"
                            theme="vs-dark"
                            value={activeAnswer.code || ""}
                            onChange={(val) => updateAnswer(activeQuestion.id, { code: val || "" })}
                            options={{
                              minimap: { enabled: false },
                              fontSize: 12,
                              lineNumbers: "on",
                              scrollBeyondLastLine: false,
                              automaticLayout: true,
                            }}
                          />
                        </div>
                      </div>
                    )}

                    {/* General Text Response Input */}
                    <div className="flex-1 font-mono text-xs">
                      <div className="bg-muted/30 border-border/20 text-muted-foreground flex items-center justify-between border-b px-4 py-2 text-[10px] font-semibold tracking-wider">
                        <span>EXPLAIN YOUR APPROACH / VERBAL RATIONALE</span>
                      </div>
                      <textarea
                        className="bg-background text-foreground h-48 w-full resize-none p-4 text-sm leading-relaxed focus:outline-none focus:ring-0"
                        value={activeAnswer.text || ""}
                        placeholder="Write down details explaining your design patterns or general answers..."
                        aria-label="Text response rationale"
                        onChange={(e) => updateAnswer(activeQuestion.id, { text: e.target.value })}
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Simulator Control Action Buttons */}
      <div className="bg-card border-border/50 flex items-center justify-between rounded-xl border p-4 shadow-sm">
        <Button
          variant="outline"
          size="sm"
          disabled={currentQuestionIndex === 0}
          onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
          className="border-border/40 hover:bg-accent cursor-pointer border text-xs font-semibold"
          aria-label="Navigate to previous question"
        >
          <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
          Previous
        </Button>

        {currentQuestionIndex === questions.length - 1 ? (
          <Button
            size="sm"
            onClick={() => setIsSubmitModalOpen(true)}
            className="shadow-primary/15 cursor-pointer text-xs font-semibold shadow-lg"
            aria-label="Submit interview session"
          >
            Finish & Submit
            <CheckCircle className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
            className="shadow-primary/10 cursor-pointer text-xs font-semibold shadow-lg"
            aria-label="Navigate to next question"
          >
            Next Question
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        )}
      </div>

      {/* Submit Confirmation Modal */}
      {isSubmitModalOpen && (
        <div className="bg-background/80 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-card border-border/50 w-full max-w-md overflow-hidden rounded-xl border shadow-xl"
          >
            <CardHeader className="pb-2">
              <CardTitle className="font-heading flex items-center gap-2 text-lg font-bold">
                <CloudLightning className="text-primary h-5 w-5 shrink-0" />
                Submit Interview Simulation?
              </CardTitle>
            </CardHeader>
            <CardContent className="py-3">
              <p className="text-muted-foreground text-xs leading-relaxed">
                You are about to submit your response catalog. This will end the active countdown
                timer and sync responses to our analytical database dashboard.
              </p>
            </CardContent>
            <CardFooter className="border-border/30 bg-muted/20 flex justify-end gap-3.5 border-t px-6 py-3.5">
              <Button
                variant="ghost"
                size="sm"
                className="border-border/30 border text-xs font-semibold"
                onClick={() => setIsSubmitModalOpen(false)}
              >
                Cancel
              </Button>
              <Button size="sm" className="text-xs font-semibold" onClick={handleSubmitInterview}>
                Complete Simulation
              </Button>
            </CardFooter>
          </motion.div>
        </div>
      )}

      {/* Fullscreen grading overlay spinner */}
      {isSubmitting && (
        <div className="bg-background/90 fixed inset-0 z-50 flex flex-col items-center justify-center space-y-4 backdrop-blur-md">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="border-primary h-12 w-12 rounded-full border-4 border-t-transparent"
          />
          <h2 className="text-foreground animate-pulse text-sm font-bold">
            AI is grading your responses...
          </h2>
          <p className="text-muted-foreground text-[10px]">
            Evaluating code syntax, grammar, and technical scores.
          </p>
        </div>
      )}
    </div>
  );
}
