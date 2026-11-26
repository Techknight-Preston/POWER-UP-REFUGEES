import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Timer,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import ProgressRing from "@/components/app/ProgressRing";
import TrackIcon from "@/components/app/TrackIcon";
import { Button } from "@/components/ui/button";
import { getTrack } from "@/lib/assessment-data";
import { scoreLabel } from "@/lib/app-logic";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app/assessments/$trackId")({
  component: AssessmentRunner,
});

function AssessmentRunner() {
  const { trackId } = Route.useParams();
  const track = getTrack(trackId);
  const { saveResult, results, sessionUser } = useApp();
  const [stage, setStage] = useState("intro");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [practicalText, setPracticalText] = useState("");
  const [checks, setChecks] = useState([]);
  const [result, setResult] = useState(null);

  const previous = useMemo(
    () => results.find((item) => item.userId === sessionUser?.id && item.trackId === trackId),
    [results, sessionUser, trackId]
  );

  if (!track) {
    return (
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 text-center">
        <h1 className="font-display text-xl font-bold text-white">Assessment not found</h1>
        <p className="mt-2 text-sm text-slate-400">That industry track does not exist.</p>
        <Button asChild className="mt-5 rounded-xl">
          <Link to="/app/assessments">Back to assessments</Link>
        </Button>
      </div>
    );
  }

  function reset() {
    setStage("intro");
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setPracticalText("");
    setChecks([]);
    setResult(null);
  }

  function choose(optionIndex) {
    if (selected !== null) return;
    setSelected(optionIndex);
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = optionIndex;
      return next;
    });
  }

  function nextQuestion() {
    if (index < track.questions.length - 1) {
      setIndex(index + 1);
      setSelected(null);
    } else {
      setStage("practical");
    }
  }

  function submitPractical() {
    if (practicalText.trim().length < 60) {
      toast.error("Write at least a few sentences so the evidence is useful.");
      return;
    }
    const mcqCorrect = track.questions.reduce(
      (sum, question, position) => sum + (answers[position] === question.answer ? 1 : 0),
      0
    );
    const practicalScore = Math.round((checks.length / track.practical.rubric.length) * 100);
    const mcqPercent = Math.round((mcqCorrect / track.questions.length) * 100);
    const score = Math.round(mcqPercent * 0.7 + practicalScore * 0.3);

    const entry = {
      trackId: track.id,
      trackName: track.name,
      mcqCorrect,
      mcqTotal: track.questions.length,
      practicalScore,
      score,
    };
    saveResult(entry);
    setResult(entry);
    setStage("results");
    toast.success(`Assessment saved — ${score}%`);
  }

  const question = track.questions[index];
  const answeredCount = answers.filter((value) => value !== undefined).length;
  const quizProgress = Math.round((answeredCount / track.questions.length) * 100);

  return (
    <div className="space-y-5">
      <Link
        to="/app/assessments"
        className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All assessments
      </Link>

      <div className="rounded-3xl border border-white/[0.09] bg-[linear-gradient(150deg,rgba(30,41,59,0.55),rgba(11,19,34,0.8))] p-5 sm:p-7">
        <div className="flex items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-electric/12 text-blue-300 ring-1 ring-inset ring-electric/25">
            <TrackIcon icon={track.icon} className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="micro-label">Skills assessment</p>
            <h1 className="mt-1 font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              {track.name}
            </h1>
            <p className="mt-1 text-sm text-slate-400">{track.blurb}</p>
          </div>
          {stage === "quiz" || stage === "practical" ? (
            <span className="shrink-0 rounded-full border border-white/10 px-3 py-1 text-[0.68rem] text-slate-400">
              {stage === "quiz" ? `Question ${index + 1} / ${track.questions.length}` : "Practical"}
            </span>
          ) : null}
        </div>

        {stage === "quiz" ? (
          <div className="mt-5">
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#2563eb,#60a5fa)] transition-all duration-500"
                style={{ width: `${quizProgress}%` }}
              />
            </div>
          </div>
        ) : null}
      </div>

      {stage === "intro" ? (
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
            <h2 className="font-display text-lg font-bold text-white">What to expect</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex gap-2.5">
                <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                {track.questions.length} multiple-choice questions with immediate feedback.
              </li>
              <li className="flex gap-2.5">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                One practical challenge, scored against a short rubric.
              </li>
              <li className="flex gap-2.5">
                <Timer className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                About {track.duration}. You can leave and retake at any time.
              </li>
            </ul>

            <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#0b1322]/60 p-4">
              <p className="text-[0.68rem] uppercase tracking-[0.16em] text-slate-500">
                Skills this unlocks
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {track.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-electric/25 bg-electric/10 px-2.5 py-1 text-[0.68rem] text-blue-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <Button className="mt-6 w-full rounded-xl shadow-glow sm:w-auto" onClick={() => setStage("quiz")}>
              {previous ? "Retake assessment" : "Start assessment"} <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
            <p className="micro-label">Your record</p>
            {previous ? (
              <>
                <div className="mt-4 flex items-center gap-4">
                  <ProgressRing value={previous.score} size={92} sublabel="Latest" />
                  <div>
                    <p className="font-display text-lg font-bold text-white">{scoreLabel(previous.score)}</p>
                    <p className="text-xs text-slate-400">
                      {previous.mcqCorrect}/{previous.mcqTotal} correct · practical {previous.practicalScore}%
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[0.7rem] leading-relaxed text-slate-500">
                  Retaking replaces your latest result for this track. Your passport always shows the
                  current score.
                </p>
              </>
            ) : (
              <div className="mt-4 rounded-xl border border-dashed border-white/12 px-4 py-8 text-center">
                <Sparkles className="mx-auto h-5 w-5 text-gold" />
                <p className="mt-2 text-sm text-slate-400">
                  No result yet. Ten minutes here replaces a missing certificate.
                </p>
              </div>
            )}
          </div>
        </div>
      ) : null}

      {stage === "quiz" ? (
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
          <p className="font-display text-base font-semibold leading-snug text-white sm:text-lg">
            {question.q}
          </p>

          <div className="mt-4 space-y-2">
            {question.options.map((option, optionIndex) => {
              const isSelected = selected === optionIndex;
              const isCorrect = optionIndex === question.answer;
              const reveal = selected !== null;
              let tone = "border-white/[0.09] bg-[#0b1322]/60 hover:border-electric/40 hover:bg-white/[0.05]";
              if (reveal && isCorrect) tone = "border-verified/60 bg-verified/10";
              else if (reveal && isSelected && !isCorrect) tone = "border-destructive/60 bg-destructive/10";
              else if (reveal) tone = "border-white/[0.06] bg-[#0b1322]/40 opacity-70";

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => choose(optionIndex)}
                  disabled={reveal}
                  className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${tone}`}
                >
                  <span
                    className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[0.6rem] ${
                      reveal && isCorrect
                        ? "border-verified text-emerald-300"
                        : reveal && isSelected
                          ? "border-destructive text-red-300"
                          : "border-white/20 text-slate-400"
                    }`}
                  >
                    {String.fromCharCode(65 + optionIndex)}
                  </span>
                  <span className="text-slate-200">{option}</span>
                  {reveal && isCorrect ? (
                    <CheckCircle2 className="ml-auto mt-0.5 h-4 w-4 shrink-0 text-verified" />
                  ) : null}
                  {reveal && isSelected && !isCorrect ? (
                    <XCircle className="ml-auto mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                  ) : null}
                </button>
              );
            })}
          </div>

          {selected !== null ? (
            <div
              className={`mt-4 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
                selected === question.answer
                  ? "border-verified/30 bg-verified/[0.07] text-emerald-100"
                  : "border-gold/30 bg-gold/[0.07] text-amber-100"
              }`}
            >
              <p className="font-semibold">
                {selected === question.answer ? "Correct" : "Not quite"}
              </p>
              <p className="mt-1 text-[0.8rem] text-slate-300">{question.explain}</p>
            </div>
          ) : null}

          <div className="mt-5 flex items-center justify-between gap-3">
            <p className="text-[0.7rem] text-slate-500">
              {answeredCount} of {track.questions.length} answered
            </p>
            <Button
              onClick={nextQuestion}
              disabled={selected === null}
              className="rounded-xl"
            >
              {index < track.questions.length - 1 ? "Next question" : "Continue to practical"}
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
        </div>
      ) : null}

      {stage === "practical" ? (
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
          <p className="micro-label">Practical challenge</p>
          <h2 className="mt-2 font-display text-lg font-bold text-white">{track.practical.title}</h2>
          <p className="mt-2 rounded-xl border border-white/[0.07] bg-[#0b1322]/60 p-4 text-sm leading-relaxed text-slate-300">
            {track.practical.brief}
          </p>
          <p className="mt-4 text-sm font-medium text-white">{track.practical.prompt}</p>

          <textarea
            value={practicalText}
            onChange={(event) => setPracticalText(event.target.value)}
            rows={7}
            placeholder="Write your approach in your own words. Specifics beat buzzwords."
            className="mt-3 w-full rounded-xl border border-white/12 bg-[#0b1322]/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-electric"
          />
          <p className="mt-1 text-right text-[0.68rem] text-slate-500">
            {practicalText.trim().length} characters · minimum 60
          </p>

          <div className="mt-4 rounded-xl border border-white/[0.07] bg-[#0b1322]/50 p-4">
            <p className="text-[0.68rem] uppercase tracking-[0.16em] text-slate-500">
              Self-check against the rubric
            </p>
            <div className="mt-3 space-y-2">
              {track.practical.rubric.map((item) => {
                const checked = checks.includes(item);
                return (
                  <label key={item} className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-300">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setChecks((prev) =>
                          prev.includes(item) ? prev.filter((value) => value !== item) : [...prev, item]
                        )
                      }
                      className="mt-0.5 h-4 w-4 rounded border-white/25 bg-transparent accent-[hsl(var(--electric))]"
                    />
                    {item}
                  </label>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button variant="ghost" onClick={() => setStage("quiz")} className="rounded-xl text-slate-300 hover:bg-white/[0.06] hover:text-white">
              Back to questions
            </Button>
            <Button onClick={submitPractical} className="rounded-xl shadow-glow">
              Submit assessment <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
        </div>
      ) : null}

      {stage === "results" && result ? (
        <div className="space-y-4">
          <div className="rounded-3xl border border-white/[0.09] bg-[linear-gradient(145deg,#16243f,#0c1526)] p-6">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
              <ProgressRing value={result.score} size={128} stroke={10} tone={result.score >= 70 ? "electric" : "gold"} sublabel="Overall" />
              <div className="text-center sm:text-left">
                <p className="micro-label">Result saved to your passport</p>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-white">
                  {scoreLabel(result.score)} performance
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  {result.mcqCorrect} of {result.mcqTotal} questions correct · practical challenge{" "}
                  {result.practicalScore}%.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                  <Button asChild className="rounded-xl">
                    <Link to="/app/passport">
                      View passport <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="rounded-xl border-white/15 bg-transparent text-white hover:bg-white/[0.07] hover:text-white">
                    <Link to="/app/gap">Check your gaps</Link>
                  </Button>
                  <Button variant="ghost" onClick={reset} className="rounded-xl text-slate-300 hover:bg-white/[0.06] hover:text-white">
                    <RotateCcw className="mr-1.5 h-4 w-4" /> Retake
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
            <h3 className="font-display text-base font-bold text-white">Answer review</h3>
            <ul className="mt-4 space-y-3">
              {track.questions.map((item, position) => {
                const correct = answers[position] === item.answer;
                return (
                  <li key={item.id} className="rounded-xl border border-white/[0.07] bg-[#0b1322]/60 p-4">
                    <div className="flex items-start gap-2.5">
                      {correct ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-verified" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-slate-200">{item.q}</p>
                        <p className="mt-1 text-[0.75rem] text-slate-400">
                          Correct answer: <span className="text-slate-200">{item.options[item.answer]}</span>
                        </p>
                        <p className="mt-1 text-[0.75rem] text-slate-500">{item.explain}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-[0.7rem] leading-relaxed text-slate-500">
            Scoring is simulated for this prototype. A real deployment would use a validated question
            bank and independent assessor moderation.
          </p>
        </div>
      ) : null}
    </div>
  );
}