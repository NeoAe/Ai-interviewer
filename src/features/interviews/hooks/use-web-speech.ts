"use client";

import { useEffect, useState, useRef, useCallback } from "react";

// Explicit Web Speech Type Declarations to conform with TypeScript strict checking
interface SpeechRecognitionErrorEvent {
  error: string;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionEvent {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResult;
  };
}

interface SpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  start: () => void;
  stop: () => void;
}

interface UseWebSpeechParams {
  onTranscriptChange?: (text: string) => void;
  onCommandTriggered?: (command: string) => void;
}

/**
 * Custom hook wrapping browser Web Speech APIs. Supports Speech-to-Text (STT) transcription,
 * Text-to-Speech (TTS) vocalization, vocal navigations, and microphone synchronization.
 */
export function useWebSpeech(params?: UseWebSpeechParams) {
  // State Initializer: Hydrate support properties directly
  const [isSupported] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as unknown as { SpeechRecognition?: new () => SpeechRecognition })
          .SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognition })
          .webkitSpeechRecognition;
      return !!SpeechRecognition && !!window.speechSynthesis;
    }
    return false;
  });

  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Initialize browser Web Speech APIs on mount
  useEffect(() => {
    if (isSupported) {
      const SpeechRecognitionConstructor =
        (window as unknown as { SpeechRecognition?: new () => SpeechRecognition })
          .SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognition })
          .webkitSpeechRecognition;

      if (SpeechRecognitionConstructor) {
        const rec = new SpeechRecognitionConstructor();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = "en-US";

        rec.onstart = () => {
          setIsListening(true);
          setError(null);
        };

        rec.onend = () => {
          setIsListening(false);
        };

        rec.onerror = (e: SpeechRecognitionErrorEvent) => {
          console.error("Speech Recognition Error:", e);
          setError(e.error ?? "Speech recognition failed");
          setIsListening(false);
        };

        rec.onresult = (event: SpeechRecognitionEvent) => {
          let finalTranscript = "";
          let interimTranscript = "";

          for (let i = event.resultIndex; i < event.results.length; ++i) {
            const transcriptSegment = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcriptSegment;

              // Check and match verbal instructions/commands
              const lowerSegment = transcriptSegment.trim().toLowerCase();
              if (
                lowerSegment === "next question" ||
                lowerSegment === "go next" ||
                lowerSegment === "next"
              ) {
                params?.onCommandTriggered?.("next");
              } else if (
                lowerSegment === "previous question" ||
                lowerSegment === "go back" ||
                lowerSegment === "back"
              ) {
                params?.onCommandTriggered?.("back");
              } else if (
                lowerSegment === "clear response" ||
                lowerSegment === "clear answer" ||
                lowerSegment === "clear"
              ) {
                params?.onCommandTriggered?.("clear");
              }
            } else {
              interimTranscript += transcriptSegment;
            }
          }

          const currentText = finalTranscript || interimTranscript;
          if (currentText) {
            params?.onTranscriptChange?.(currentText);
          }
        };

        recognitionRef.current = rec;
      }
    }
  }, [isSupported, params]);

  const startListening = useCallback(() => {
    if (!isSupported || !recognitionRef.current || isListening) return;
    try {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
      recognitionRef.current.start();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to start listening";
      setError(msg);
    }
  }, [isSupported, isListening]);

  const stopListening = useCallback(() => {
    if (!isSupported || !recognitionRef.current || !isListening) return;
    try {
      recognitionRef.current.stop();
      setIsListening(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to stop listening";
      setError(msg);
    }
  }, [isSupported, isListening]);

  const speak = useCallback(
    (text: string, onEndCallback?: () => void) => {
      if (!isSupported || typeof window === "undefined" || !window.speechSynthesis) return;

      try {
        window.speechSynthesis.cancel();

        // Mute mic feedback loops while AI speaks
        const wasListening = isListening;
        if (wasListening) {
          stopListening();
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onstart = () => setIsSpeaking(true);

        utterance.onend = () => {
          setIsSpeaking(false);
          onEndCallback?.();
          if (wasListening) {
            startListening();
          }
        };

        utterance.onerror = (e: SpeechSynthesisErrorEvent) => {
          // 'interrupted' fires when we call cancel() deliberately — not a real error
          if (e.error === "interrupted" || e.error === "canceled") {
            setIsSpeaking(false);
            return;
          }
          console.error("Speech Synthesis Error:", e.error);
          setIsSpeaking(false);
        };

        // Voices load asynchronously — try immediately, then wait for the event
        const applyVoice = () => {
          const voices = window.speechSynthesis.getVoices();
          const englishVoice = voices.find((v) => v.lang.startsWith("en-"));
          if (englishVoice) {
            utterance.voice = englishVoice;
          }
        };

        applyVoice();
        if (window.speechSynthesis.getVoices().length === 0) {
          window.speechSynthesis.onvoiceschanged = () => {
            applyVoice();
            window.speechSynthesis.onvoiceschanged = null;
          };
        }

        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Failed to synthesize speech";
        setError(msg);
        setIsSpeaking(false);
      }
    },
    [isSupported, isListening, startListening, stopListening]
  );

  const cancelSpeaking = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [isSupported]);

  // Clean up on component unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current && isListening) {
        recognitionRef.current.stop();
      }
    };
  }, [isListening]);

  return {
    isSupported,
    isListening,
    isSpeaking,
    error,
    startListening,
    stopListening,
    speak,
    cancelSpeaking,
  };
}
