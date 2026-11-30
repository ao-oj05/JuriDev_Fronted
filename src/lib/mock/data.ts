/** Datos de prueba — se reemplazarán por llamadas reales al backend */

export type Flashcard = {
  id: string;
  concept: string;
  explanation: string;
  example?: string;
};

export type QuizOption = { id: string; text: string };
export type QuizQuestion = {
  id: string;
  question: string;
  options: QuizOption[];
  correctId: string;
  reviewHint: string; // mensaje cuando la respuesta es incorrecta
};

export type Unit = {
  id: string;
  number: number;
  title: string;
  description: string;
  durationMin: number;
  objectives: string[];
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
  /** Calificación mínima para aprobar (0-100) */
  passingScore: number;
};

export const UNITS: Unit[] = [
  {
    id: "u1",
    number: 1,
    title: "Fundamentos de ética profesional",
    description:
      "Reconoce por qué cada decisión técnica también es una decisión ética y aprende a identificar a quiénes puede afectar el software que construyes.",
    durationMin: 25,
    objectives: [
      "Distinguir ética, moral y deontología profesional.",
      "Reconocer a las personas afectadas por una decisión técnica.",
      "Aplicar responsabilidad, honestidad y prevención del daño.",
    ],
    flashcards: [
      {
        id: "f1-1",
        concept: "¿Qué es la ética profesional en ingeniería de software?",
        explanation:
          "Es el conjunto de principios que orienta las decisiones de quienes diseñan, desarrollan y mantienen software, considerando sus consecuencias para las personas y la sociedad.",
        example:
          "Informar con transparencia un riesgo de seguridad aunque retrasar la entrega resulte incómodo.",
      },
      {
        id: "f1-2",
        concept: "¿En qué se diferencia la ética de la deontología?",
        explanation:
          "La ética es el estudio filosófico del bien y el mal. La deontología es el conjunto de deberes específicos de una profesión, recogidos en códigos formales como el IEEE o el ACM.",
        example: "El Código de Ética del IEEE-CS es un ejemplo de deontología.",
      },
      {
        id: "f1-3",
        concept: "¿Quién es una parte interesada o stakeholder?",
        explanation:
          "Cualquier persona o grupo que puede verse afectado por el software: usuarios directos, terceros, sociedad en general o incluso el medio ambiente.",
        example:
          "Un paciente cuyo historial médico está en una app hospitalaria es stakeholder aunque nunca la use.",
      },
      {
        id: "f1-4",
        concept: "¿Qué significa prevenir el daño?",
        explanation:
          "Es el deber de anticipar y minimizar consecuencias negativas del software antes, durante y después de su desarrollo, incluso cuando el daño no sea intencional.",
        example:
          "Revisar sesgos en un modelo de IA antes de desplegarlo en decisiones de crédito.",
      },
      {
        id: "f1-5",
        concept: "¿Qué implica la honestidad profesional?",
        explanation:
          "Comunicar con exactitud las capacidades, limitaciones y riesgos del software sin exagerar beneficios ni ocultar fallas.",
        example:
          "Declarar al cliente que el sistema tiene un margen de error del 5% en lugar de omitirlo.",
      },
    ],
    quiz: [
      {
        id: "q1-1",
        question:
          "Un equipo detecta una vulnerabilidad crítica horas antes del lanzamiento. ¿Cuál es la respuesta más responsable?",
        options: [
          { id: "a", text: "Ocultarla hasta la siguiente versión" },
          {
            id: "b",
            text: "Documentar el riesgo, informar y detener el lanzamiento si es necesario",
          },
          { id: "c", text: "Publicar y esperar a que nadie la encuentre" },
        ],
        correctId: "b",
        reviewHint:
          "Revisa el concepto de honestidad profesional y prevención del daño.",
      },
      {
        id: "q1-2",
        question:
          "¿Cuál de los siguientes NO es un principio de la ética profesional en software?",
        options: [
          { id: "a", text: "Responsabilidad ante los stakeholders" },
          { id: "b", text: "Maximizar ganancias sin importar el impacto" },
          { id: "c", text: "Honestidad en la comunicación" },
        ],
        correctId: "b",
        reviewHint: "Repasa los principios fundamentales de la ética.",
      },
      {
        id: "q1-3",
        question:
          "La deontología profesional se diferencia de la ética general porque:",
        options: [
          { id: "a", text: "Es relativa y cambia según la empresa" },
          {
            id: "b",
            text: "Define deberes específicos formalizados en códigos de conducta",
          },
          { id: "c", text: "Solo aplica a ingenieros con certificación" },
        ],
        correctId: "b",
        reviewHint:
          "Revisa la diferencia entre ética y deontología en las tarjetas.",
      },
      {
        id: "q1-4",
        question: "Un stakeholder es:",
        options: [
          { id: "a", text: "Solo el cliente que pagó el software" },
          {
            id: "b",
            text: "Cualquier persona o grupo afectado por el software",
          },
          { id: "c", text: "El equipo de QA únicamente" },
        ],
        correctId: "b",
        reviewHint: "Revisa la tarjeta sobre stakeholders.",
      },
      {
        id: "q1-5",
        question:
          "¿Qué acción ejemplifica mejor la prevención del daño en IA?",
        options: [
          {
            id: "a",
            text: "Lanzar el modelo rápido y corregir sesgos en producción",
          },
          {
            id: "b",
            text: "Revisar sesgos antes del despliegue en decisiones críticas",
          },
          { id: "c", text: "Documentar los sesgos pero no informarlos" },
        ],
        correctId: "b",
        reviewHint: "Revisa el concepto de prevención del daño.",
      },
      {
        id: "q1-6",
        question: "La honestidad profesional implica:",
        options: [
          { id: "a", text: "Exagerar beneficios para cerrar contratos" },
          {
            id: "b",
            text: "Comunicar limitaciones y riesgos con exactitud",
          },
          { id: "c", text: "Omitir errores menores para no preocupar" },
        ],
        correctId: "b",
        reviewHint: "Revisa la tarjeta sobre honestidad profesional.",
      },
      {
        id: "q1-7",
        question:
          "El Código de Ética del IEEE-CS es un ejemplo de:",
        options: [
          { id: "a", text: "Ética filosófica general" },
          { id: "b", text: "Deontología profesional" },
          { id: "c", text: "Legislación laboral" },
        ],
        correctId: "b",
        reviewHint: "Revisa la diferencia entre ética y deontología.",
      },
      {
        id: "q1-8",
        question:
          "Un paciente cuyo historial está en una app hospitalaria pero nunca la usa directamente es:",
        options: [
          { id: "a", text: "Irrelevante para el análisis ético" },
          { id: "b", text: "Stakeholder aunque no sea usuario directo" },
          { id: "c", text: "Solo un dato estadístico" },
        ],
        correctId: "b",
        reviewHint: "Revisa la definición de stakeholder.",
      },
      {
        id: "q1-9",
        question:
          "Comunicar al cliente un margen de error del 5% en lugar de omitirlo es un ejemplo de:",
        options: [
          { id: "a", text: "Exceso de transparencia perjudicial" },
          { id: "b", text: "Honestidad profesional" },
          { id: "c", text: "Deontología negativa" },
        ],
        correctId: "b",
        reviewHint: "Revisa el concepto de honestidad profesional.",
      },
      {
        id: "q1-10",
        question:
          "¿Cuándo aplica el deber de prevención del daño según la ética profesional?",
        options: [
          { id: "a", text: "Solo después de que ocurre un incidente" },
          { id: "b", text: "Antes, durante y después del desarrollo" },
          { id: "c", text: "Solo en software médico o financiero" },
        ],
        correctId: "b",
        reviewHint: "Revisa el alcance de la prevención del daño.",
      },
    ],
    passingScore: 80,
  },
];
