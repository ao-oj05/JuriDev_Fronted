"use client";

import { Suspense, use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UNITS } from "@/lib/mock/data";
import { saveBestScore, setUnitProgress } from "@/lib/mock/progress";
import { ApiError, getQuiz, submitQuiz } from "@/lib/api";
import type { QuizResultData } from "@/lib/api";
import Logo from "@/components/Logo";
import playerStyles from "../../player.module.css";
import styles from "./quiz.module.css";

type QuestionItem = {
  id: string;
  question: string;
  options: { id: string; text: string }[];
  correctId?: string;
  reviewHint?: string;
};

export default function QuizPage({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <QuizContent params={params} />
    </Suspense>
  );
}

function QuizContent({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  const { unitId } = use(params);
  const mockUnit = UNITS.find((u) => u.id === unitId);

  const [questions, setQuestions] = useState<QuestionItem[]>(() => mockUnit?.quiz ?? []);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lockedError, setLockedError] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [apiResult, setApiResult] = useState<QuizResultData | null>(null);

  const fetchQuizData = useCallback(() => {
    return getQuiz(unitId)
      .then((data) => {
        setQuestions(
          data.questions.map((q) => ({
            id: q.question_id,
            question: q.statement,
            options: q.options.map((text, idx) => ({
              id: String(idx),
              text,
            })),
          }))
        );
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof ApiError && err.status === 403) {
          setLockedError(
            err.message ||
              "Esta unidad aún está bloqueada. Aprueba la unidad anterior con al menos 80% para desbloquearla."
          );
        } else if (mockUnit) {
          setQuestions(mockUnit.quiz);
        }
        setLoading(false);
      });
  }, [unitId, mockUnit]);

  useEffect(() => {
    let active = true;
    getQuiz(unitId)
      .then((data) => {
        if (!active) return;
        setQuestions(
          data.questions.map((q) => ({
            id: q.question_id,
            question: q.statement,
            options: q.options.map((text, idx) => ({
              id: String(idx),
              text,
            })),
          }))
        );
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        if (err instanceof ApiError && err.status === 403) {
          setLockedError(
            err.message ||
              "Esta unidad aún está bloqueada. Aprueba la unidad anterior con al menos 80% para desbloquearla."
          );
        } else if (mockUnit) {
          setQuestions(mockUnit.quiz);
        }
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [unitId, mockUnit]);

  function handleRetry() {
    setAnswers({});
    setIndex(0);
    setApiResult(null);
    setShowResults(false);
    setLoading(true);
    setLockedError(null);
    setSubmitError(null);
    void fetchQuizData();
  }

  if (loading) {
    return (
      <div className={playerStyles.page}>
        <div className={playerStyles.topBar}>
          <div className={playerStyles.topLeft}>
            <Link href="/dashboard" className={playerStyles.homeLink}>
              <Logo />
            </Link>
          </div>
          <Link href="/dashboard" className={playerStyles.saveBtn}>
            Volver al inicio
          </Link>
        </div>
        <div className={playerStyles.body} style={{ alignItems: "center" }}>
          <p className={styles.question}>Cargando cuestionario…</p>
        </div>
      </div>
    );
  }

  if (lockedError) {
    return (
      <div className={playerStyles.page}>
        <div className={playerStyles.topBar}>
          <div className={playerStyles.topLeft}>
            <Link href="/dashboard" className={playerStyles.homeLink}>
              <Logo />
            </Link>
          </div>
          <Link href="/dashboard" className={playerStyles.saveBtn}>
            Volver al inicio
          </Link>
        </div>
        <div className={playerStyles.body} style={{ alignItems: "center", textAlign: "center" }}>
          <p className={styles.eyebrow}>Unidad bloqueada</p>
          <h1 className={styles.question}>🔒 {lockedError}</h1>
          <Link href="/dashboard" className={styles.homeBtn} style={{ marginTop: 16 }}>
            Volver al panel
          </Link>
        </div>
      </div>
    );
  }

  if (questions.length === 0) notFound();

  const question = questions[index];
  const selected = answers[question.id];
  const pct = Math.round(((index + 1) / questions.length) * 100);
  const passingThreshold = apiResult?.approval_threshold ?? mockUnit?.passingScore ?? 80;

  function handleSelect(optId: string) {
    setAnswers((prev) => ({ ...prev, [question.id]: optId }));
  }

  async function handleNext() {
    if (!selected || submitting) return;
    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      const payload = {
        answers: questions.map((q) => ({
          question_id: q.id,
          selected_option_index: q.options.findIndex((o) => o.id === answers[q.id]),
        })),
      };

      setSubmitting(true);
      setSubmitError(null);
      try {
        const result = await submitQuiz(unitId, payload);
        setApiResult(result);
        saveBestScore(unitId, result.score);
        if (result.is_approved) {
          setUnitProgress(unitId, "completed");
        }
        setShowResults(true);
      } catch (err) {
        if (mockUnit && questions.every((q) => q.correctId)) {
          const correct = questions.filter(
            (q) => answers[q.id] === q.correctId
          ).length;
          const score = Math.round((correct / questions.length) * 100);
          setApiResult(null);
          saveBestScore(unitId, score);
          if (score >= 80) {
            setUnitProgress(unitId, "completed");
          }
          setShowResults(true);
        } else if (err instanceof ApiError) {
          setSubmitError(err.message);
        } else {
          setSubmitError("No se pudo enviar el cuestionario. Intenta de nuevo.");
        }
      } finally {
        setSubmitting(false);
      }
    }
  }

  // ── Results ──
  if (showResults) {
    const hasLocalAnswers = questions.every((q) => Boolean(q.correctId));
    const localCorrect = hasLocalAnswers
      ? questions.filter((q) => answers[q.id] === q.correctId).length
      : Math.round(((apiResult?.score ?? 0) / 100) * questions.length);
    const score = apiResult?.score ?? Math.round((localCorrect / questions.length) * 100);
    const passed = apiResult ? apiResult.is_approved : score >= passingThreshold;
    const wrong = hasLocalAnswers
      ? questions.filter((q) => answers[q.id] !== q.correctId)
      : [];
    const r = 68;
    const circ = 2 * Math.PI * r;
    const dash = circ * (score / 100);

    return (
      <div className={playerStyles.page}>
        <div className={playerStyles.topBar}>
          <div className={playerStyles.topLeft}>
            <Link href="/dashboard" className={playerStyles.homeLink}>
              <Logo />
            </Link>
          </div>
          <Link href="/dashboard" className={playerStyles.saveBtn}>
            Guardar y salir
          </Link>
        </div>
        <div className={playerStyles.body}>
          <div className={styles.results}>
            {/* Score ring */}
            <div className={styles.scoreCircle}>
              <svg viewBox="0 0 160 160" width={160} height={160}>
                <circle cx={80} cy={80} r={r} fill="none" stroke="#eaf0f6" strokeWidth={12} />
                <circle
                  cx={80} cy={80} r={r} fill="none"
                  stroke={passed ? "#1e8e5a" : "#b3261e"}
                  strokeWidth={12}
                  strokeDasharray={`${dash} ${circ}`}
                  strokeLinecap="round"
                  transform="rotate(-90 80 80)"
                />
              </svg>
              <div className={styles.scoreText}>
                <span className={`${styles.scoreNum} ${passed ? styles.passed : styles.failed}`}>
                  {score}%
                </span>
                <span className={styles.scoreSub}>
                  {localCorrect}/{questions.length} correctas
                </span>
              </div>
            </div>

            <h1 className={styles.resultTitle}>
              {passed ? "¡Unidad aprobada! 🎉" : "Sigue practicando 💪"}
            </h1>
            <p className={styles.resultSubtitle}>
              {apiResult?.message
                ? apiResult.message
                : passed
                ? `Obtuviste ${score}%. Has superado el umbral del ${passingThreshold}% y la siguiente unidad se ha desbloqueado.`
                : `Obtuviste ${score}%. Necesitas al menos ${passingThreshold}% para aprobar. Repasa los conceptos y vuelve a intentarlo.`}
            </p>

            {wrong.length > 0 && (
              <div className={styles.reviewSection}>
                <p className={styles.reviewTitle}>
                  {wrong.length === 1 ? "1 concepto para repasar" : `${wrong.length} conceptos para repasar`}
                </p>
                {wrong.map((q) => {
                  const correctOpt = q.options.find((o) => o.id === q.correctId);
                  return (
                    <div key={q.id} className={styles.reviewItem}>
                      <p className={styles.reviewQ}>{q.question}</p>
                      {q.reviewHint && <p className={styles.reviewHint}>{q.reviewHint}</p>}
                      <p className={styles.reviewCorrect}>
                        ✓ Respuesta correcta: {correctOpt?.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className={styles.resultActions}>
              <button
                className={styles.retryBtn}
                onClick={handleRetry}
              >
                Reintentar cuestionario
              </button>
              <Link href="/dashboard" className={styles.homeBtn}>
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Question ──
  function optionClass(optId: string) {
    return selected === optId ? styles.optionSelected : "";
  }

  return (
    <div className={playerStyles.page}>
      <div className={playerStyles.topBar}>
        <div className={playerStyles.topLeft}>
          <Link href="/dashboard" className={playerStyles.homeLink}>
            <Logo />
          </Link>
          <div className={playerStyles.progressBarWrap}>
            <div className={playerStyles.progressBarFill} style={{ width: `${pct}%` }} />
          </div>
          <span className={playerStyles.progressText}>
            Pregunta {index + 1} de {questions.length}
          </span>
        </div>
        <Link href="/dashboard" className={playerStyles.saveBtn}>
          Guardar y salir
        </Link>
      </div>

      <div className={playerStyles.body}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Pon a prueba tu criterio</p>
          <h1 className={styles.question}>{question.question}</h1>
        </div>

        <div className={styles.options}>
          {question.options.map((opt, optIdx) => (
            <button
              key={opt.id}
              className={`${styles.option} ${optionClass(opt.id)}`}
              onClick={() => handleSelect(opt.id)}
            >
              <span className={styles.optionLabel}>
                {String.fromCharCode(65 + optIdx)}
              </span>
              {opt.text}
            </button>
          ))}
        </div>

        {submitError && (
          <p className={styles.reviewHint} role="alert" style={{ color: "#b3261e" }}>
            {submitError}
          </p>
        )}

        <div className={styles.navRow}>
          <button
            className={styles.prevBtn}
            onClick={() => setIndex(index - 1)}
            disabled={index === 0 || submitting}
          >
            Anterior
          </button>

          <button
            className={styles.nextBtn}
            onClick={handleNext}
            disabled={!selected || submitting}
          >
            {submitting
              ? "Enviando…"
              : index < questions.length - 1
              ? "Siguiente"
              : "Ver resultados"}
          </button>
        </div>
      </div>
    </div>
  );
}
