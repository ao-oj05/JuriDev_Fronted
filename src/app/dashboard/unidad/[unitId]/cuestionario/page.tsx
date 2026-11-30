"use client";

import { Suspense, use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UNITS } from "@/lib/mock/data";
import { saveBestScore, setUnitProgress } from "@/lib/mock/progress";
import { submitQuiz } from "@/lib/api";
import Logo from "@/components/Logo";
import playerStyles from "../../player.module.css";
import styles from "./quiz.module.css";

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
  const unit = UNITS.find((u) => u.id === unitId);
  if (!unit) notFound();

  const questions = unit.quiz;

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [apiScore, setApiScore] = useState<number | null>(null);

  const question = questions[index];
  const selected = answers[question.id];
  const pct = Math.round(((index + 1) / questions.length) * 100);

  function handleSelect(optId: string) {
    setAnswers((prev) => ({ ...prev, [question.id]: optId }));
  }

  async function handleNext() {
    if (!selected) return;
    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      const payload = {
        answers: questions.map((q) => ({
          question_id: q.id,
          selected_option_index: q.options.findIndex((o) => o.id === answers[q.id]),
        })),
      };

      try {
        const result = await submitQuiz(unitId, payload);
        setApiScore(result.score);
        saveBestScore(unitId, result.score);
        if (result.is_approved) {
          setUnitProgress(unitId, "completed");
        }
      } catch {
        // Fallback a calificación local si el backend no responde
        const correct = questions.filter(
          (q) => answers[q.id] === q.correctId
        ).length;
        const score = Math.round((correct / questions.length) * 100);
        setApiScore(null);
        saveBestScore(unitId, score);
        if (unit && score >= unit.passingScore) {
          setUnitProgress(unitId, "completed");
        }
      }
      setShowResults(true);
    }
  }

  // ── Results ──
  if (showResults) {
    const correct = questions.filter(
      (q) => answers[q.id] === q.correctId
    ).length;
    const score = apiScore ?? Math.round((correct / questions.length) * 100);
    const passed = score >= unit.passingScore;
    const wrong = questions.filter((q) => answers[q.id] !== q.correctId);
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
                  {correct}/{questions.length} correctas
                </span>
              </div>
            </div>

            <h1 className={styles.resultTitle}>
              {passed ? "¡Unidad aprobada! 🎉" : "Sigue practicando 💪"}
            </h1>
            <p className={styles.resultSubtitle}>
              {passed
                ? `Obtuviste ${score}%. Has superado el umbral del ${unit.passingScore}% y la siguiente unidad se ha desbloqueado.`
                : `Obtuviste ${score}%. Necesitas al menos ${unit.passingScore}% para aprobar. Repasa los conceptos y vuelve a intentarlo.`}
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
                      <p className={styles.reviewHint}>{q.reviewHint}</p>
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
                onClick={() => {
                  setAnswers({});
                  setIndex(0);
                  setShowResults(false);
                }}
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
          {question.options.map((opt) => (
            <button
              key={opt.id}
              className={`${styles.option} ${optionClass(opt.id)}`}
              onClick={() => handleSelect(opt.id)}
            >
              <span className={styles.optionLabel}>{opt.id.toUpperCase()}</span>
              {opt.text}
            </button>
          ))}
        </div>

        <div className={styles.navRow}>
          <button
            className={styles.prevBtn}
            onClick={() => setIndex(index - 1)}
            disabled={index === 0}
          >
            Anterior
          </button>

          <button
            className={styles.nextBtn}
            onClick={handleNext}
            disabled={!selected}
          >
            {index < questions.length - 1 ? "Siguiente" : "Ver resultados"}
          </button>
        </div>
      </div>
    </div>
  );
}
