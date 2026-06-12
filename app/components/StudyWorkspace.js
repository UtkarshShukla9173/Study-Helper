"use client";

import { BookOpen, CheckCircle2, Sparkles } from "lucide-react";
import { useState } from "react";
import LoadingSpinner from "./LoadingSpinner";
import ResultPanel from "./ResultPanel";

const examples = [
  "History Class 8 CBSE",
  "Photosynthesis",
  "Indian Freedom Struggle",
  "Newton's Laws"
];

export default function StudyWorkspace() {
  const [topic, setTopic] = useState("");
  const [generatedTopic, setGeneratedTopic] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const cleanTopic = topic.trim();
    setError("");

    if (!cleanTopic) {
      setError("Please enter a study topic first.");
      return;
    }

    setIsLoading(true);
    setContent("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ topic: cleanTopic })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not generate study notes.");
      }

      setGeneratedTopic(cleanTopic);
      setContent(data.content);
    } catch (requestError) {
      setError(
        requestError.message ||
          "Something went wrong while generating the notes. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-b from-blue-50 via-white to-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1fr_0.9fr] md:py-20 lg:px-8">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm font-bold text-blue-700 shadow-sm">
              <Sparkles aria-hidden="true" size={16} />
              AI-powered study material
            </div>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-normal text-slate-950 sm:text-5xl">
              Turn any topic into clean notes, questions, and revision help.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Enter a chapter, subject, or concept and get simple school-friendly notes with key points, MCQs, short answers, and a compact revision summary.
            </p>
            <div className="mt-7 grid gap-3 text-sm font-semibold text-slate-600 sm:grid-cols-3">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-blue-600" aria-hidden="true" size={18} />
                Simple language
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-blue-600" aria-hidden="true" size={18} />
                Practice questions
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-blue-600" aria-hidden="true" size={18} />
                PDF export
              </span>
            </div>
          </div>

          <form
            id="study-form"
            onSubmit={handleSubmit}
            className="scroll-mt-28 rounded-lg border border-blue-100 bg-white p-5 shadow-soft sm:p-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600 text-white">
                <BookOpen aria-hidden="true" size={21} />
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-slate-950">What are you studying?</h2>
                <p className="text-sm text-slate-500">Add class, board, or exam details if helpful.</p>
              </div>
            </div>

            <label htmlFor="topic" className="sr-only">
              Study topic
            </label>
            <textarea
              id="topic"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              placeholder="Example: Photosynthesis Class 7"
              rows={7}
              className="w-full resize-none rounded-lg border border-slate-200 bg-white px-4 py-3 text-base leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />

            <div className="mt-4 flex flex-wrap gap-2">
              {examples.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setTopic(example)}
                  className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:border-blue-200 hover:bg-blue-100"
                >
                  {example}
                </button>
              ))}
            </div>

            {error ? (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-base font-extrabold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner />
                  Generating study notes...
                </>
              ) : (
                <>
                  <Sparkles aria-hidden="true" size={19} />
                  Generate Notes
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <ResultPanel content={content} topic={generatedTopic} />
      </section>
    </>
  );
}
