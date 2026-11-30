export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: {
    subheading: string;
    paragraphs?: string[];
    bullets?: string[];
  }[];
};

export type LegalDocument = {
  id: "privacy" | "terms";
  title: string;
  version: string;
  updatedAt: string;
  responsibles: string;
  sections: LegalSection[];
};

export const PRIVACY_NOTICE: LegalDocument = {
  id: "privacy",
  title: "Aviso de Privacidad",
  version: "v1.0-2026",
  updatedAt: "24 de octubre de 2026",
  responsibles:
    "Emma Reyes Preciado y Alicia Jacqueline Ocaña Ozuna — Tuxtla Gutiérrez, Chiapas, México",
  sections: [
    {
      heading: "1. Medios de contacto",
      paragraphs: [
        "El presente Aviso de Privacidad desarrolla la regulación de los datos brindados al software JuriDev, desarrollado y publicado por Emma Reyes Preciado y Alicia Jacqueline Ocaña Ozuna, desarrolladoras independientes y responsables del resguardo de la información proporcionada.",
        "Domicilio de contacto: Tuxtla Gutiérrez, Chiapas, México.",
      ],
      bullets: [
        "Responsables: Emma Reyes Preciado y Alicia Jacqueline Ocaña Ozuna",
        "Correos de contacto y derechos ARCO: 243687@ids.upchiapas.edu.mx y 243675@ids.upchiapas.edu.mx",
      ],
    },
    {
      heading: "2. Funcionamiento y datos recopilados",
      paragraphs: [
        "Para la prestación de servicios en JuriDev recolectamos las siguientes categorías de datos:",
      ],
      subsections: [
        {
          subheading: "Datos de cuenta y registro",
          bullets: [
            "Nombre completo.",
            "Dirección de correo electrónico personal.",
            "Contraseña de acceso (se mantiene cifrada con algoritmos irreversibles; no se almacena en texto plano y las desarrolladoras no tienen acceso a la reversión del proceso de codificación).",
          ],
        },
        {
          subheading: "Datos de aprendizaje y estatus pedagógico",
          bullets: [
            "Historial y estatus de avance en los módulos de unidades temáticas del software.",
            "Respuestas y puntuaciones cuantitativas obtenidas en cuestionarios de evaluación.",
            "Porcentaje global acumulado del avance en el curso.",
            "Tarjetas listadas en favoritas o guardadas para estudio posterior.",
          ],
        },
        {
          subheading: "Datos técnicos y de navegación",
          bullets: [
            "Dirección IP de conexión.",
            "Registros de accesos (logs) y tokens activos de sesión de usuario.",
          ],
        },
        {
          subheading: "Datos financieros y de pago",
          paragraphs: [
            "JuriDev no recopila ni almacena información relacionada con métodos de pago, números de tarjeta de crédito ni débito.",
          ],
        },
      ],
    },
    {
      heading: "3. Finalidades del tratamiento de datos",
      paragraphs: [
        "El tratamiento de los datos personales y pedagógicos se realiza conforme a dos categorías:",
      ],
      subsections: [
        {
          subheading: "Finalidades primarias",
          bullets: [
            "Gestionar el registro inicial, validar las credenciales de usuario, identificar y autenticar la identidad del estudiante en la plataforma.",
            "Sincronizar y persistir la sesión en la plataforma respecto al avance secuencial de los temas dentro de la unidad y curso.",
            "Calificar de forma automatizada los cuestionarios de evaluación y calcular el porcentaje de puntuación y avance en el progreso del curso.",
            "Mantener la persistencia del catálogo de tarjetas (flashcards) guardadas en favoritos para su uso posterior o eliminación.",
            "Ofrecer soporte técnico ante dudas y preguntas, monitorizar transacciones y prevenir vulneraciones y accesos no autorizados.",
          ],
        },
        {
          subheading: "Finalidades secundarias",
          bullets: [
            "Envío de comunicaciones con actualizaciones normativas y mejoras de la plataforma.",
            "Notificación y aplicación de encuestas opcionales para la evaluación de satisfacción de la plataforma.",
          ],
          paragraphs: [
            "El usuario puede comunicar su negativa ante las finalidades secundarias mediante los correos 243687@ids.upchiapas.edu.mx o 243675@ids.upchiapas.edu.mx; dicha negativa no condiciona el acceso a la plataforma JuriDev.",
          ],
        },
      ],
    },
    {
      heading: "4. Transferencia de datos a terceros",
      paragraphs: [
        "JuriDev no comercializa ni comparte los datos proporcionados con empresas ni entidades externas con fines publicitarios ajenos. Sin embargo, para la puesta en marcha del entorno web se requieren proveedores que actúan como intermediarios tecnológicos:",
      ],
      bullets: [
        "Proveedores de infraestructura: servidores en la nube para el despliegue del frontend, ejecución del backend y base de datos.",
        "Servicios de correo transaccional: proveedores de mensajería electrónica para confirmaciones de registro y avisos.",
      ],
    },
    {
      heading: "5. Derechos ARCO y procedimiento de ejercicio",
      paragraphs: [
        "Como titular de la información, usted cuenta con el derecho de ejercer el Acceso, Rectificación, Cancelación y Oposición (Derechos ARCO) sobre sus datos personales:",
      ],
      bullets: [
        "Acceso: conocer qué datos personales suyos obran en las bases de datos de JuriDev y el tratamiento aplicado.",
        "Rectificación: solicitar la corrección o actualización de su información en caso de ser inexacta o incompleta.",
        "Cancelación: solicitar la supresión o eliminación de su cuenta y de todo registro de avance asociado.",
        "Oposición: oponerse al tratamiento de su información para finalidades secundarias o situaciones concretas.",
      ],
      subsections: [
        {
          subheading: "Procedimiento para ejercer Derechos ARCO",
          bullets: [
            "Enviar una solicitud formal a los correos 243687@ids.upchiapas.edu.mx o 243675@ids.upchiapas.edu.mx.",
            "Incluir nombre completo del titular, correo electrónico vinculado a la cuenta, copia digital de identificación oficial y descripción clara del derecho a ejercer.",
            "El equipo responsable responderá en un plazo máximo de 15 a 20 días hábiles contados a partir de la recepción y validación de la solicitud.",
          ],
        },
      ],
    },
    {
      heading: "6. Uso de cookies y tecnologías de rastreo",
      paragraphs: [
        "JuriDev utiliza tecnologías de almacenamiento y rastreo web exclusivamente con finalidades técnicas y de sesión:",
      ],
      bullets: [
        "Cookies técnicas y de sesión: imprescindibles para almacenar los identificadores o tokens de autenticación segura (JWT o sesiones HTTP) que mantienen al usuario identificado entre módulos y tarjetas.",
        "Gestión por el usuario: puede bloquear o eliminar las cookies desde la configuración de su navegador (Chrome, Firefox, Safari, Edge). Al deshabilitarlas no será posible mantener su cuenta activa ni registrar su progreso.",
      ],
    },
    {
      heading: "7. Medidas de seguridad lógica y administrativa",
      bullets: [
        "Cifrado en tránsito: toda comunicación entre el navegador y los servidores/API se efectúa mediante protocolo seguro HTTPS / TLS 1.3.",
        "Cifrado de credenciales: uso estricto de funciones hash criptográficas irreversibles para contraseñas.",
        "Aislamiento de accesos: control riguroso de roles y credenciales en la base de datos PostgreSQL, respaldos periódicos y mitigación de fallos transaccionales.",
      ],
    },
    {
      heading: "8. Tratamiento de datos de menores de edad",
      paragraphs: [
        "JuriDev está enfocado principalmente en la formación de estudiantes de licenciatura y profesionales en ingeniería de software, y no está dirigido expresamente a menores de 18 años. En caso de que personas menores de edad requieran usar el sistema con fines educativos, deberán contar con la supervisión y el previo consentimiento de sus padres o tutores legales.",
      ],
    },
    {
      heading: "9. Modificaciones al Aviso de Privacidad",
      paragraphs: [
        "El presente Aviso de Privacidad puede ser modificado periódicamente para atender reformas legales, políticas internas o nuevas características del software. Cualquier actualización sustancial será comunicada mediante notificación visible en el inicio de sesión o panel principal y al correo electrónico registrado.",
      ],
    },
  ],
};

export const TERMS_AND_CONDITIONS: LegalDocument = {
  id: "terms",
  title: "Términos y Condiciones con Descargo de Responsabilidad",
  version: "v1.0-2026",
  updatedAt: "25 de octubre de 2026",
  responsibles:
    "Emma Reyes Preciado y Alicia Jacqueline Ocaña Ozuna — Universidad Politécnica de Chiapas",
  sections: [
    {
      heading: "1. Descargo de responsabilidad legal",
      subsections: [
        {
          subheading: "1.1 Inexistencia de relación abogado-cliente",
          paragraphs: [
            "La aplicación web JuriDev es un sistema informático desarrollado de manera independiente con fines estrictamente pedagógicos, didácticos e informativos. Su objetivo es facilitar el aprendizaje de principios éticos, deontología profesional y legislación en Tecnologías de la Información mediante tarjetas de estudio (flashcards) y cuestionarios de evaluación.",
            "El acceso a la plataforma o la consulta de sus contenidos no constituye asesoría jurídica, consultoría legal ni opinión técnica vinculante, ni sustituye el dictamen formal de un profesional en derecho.",
          ],
        },
        {
          subheading: "1.2 Sin garantía de actualización normativa permanente",
          paragraphs: [
            "El marco regulatorio de las TIC —protección de datos personales, ciberseguridad, comercio electrónico y propiedad intelectual— está sujeto a continuas reformas. Aunque los contenidos se fundamentan en fuentes oficiales (como LFPDPPP, LFPPI y códigos de ética ACM/IEEE), las desarrolladoras no garantizan que reflejen la reforma más reciente al instante de su consulta.",
          ],
        },
        {
          subheading: "1.3 Exclusión de responsabilidad por decisiones e interpretaciones",
          paragraphs: [
            "Se libera de forma explícita a las desarrolladoras (Emma Reyes Preciado y Alicia Jacqueline Ocaña Ozuna) y a la Universidad Politécnica de Chiapas de cualquier responsabilidad civil, penal, administrativa o laboral frente a multas, sanciones, pérdidas o controversias derivadas de la interpretación o aplicación que el usuario realice de la información provista en este software.",
          ],
        },
      ],
    },
    {
      heading: "2. Licencia de uso del software",
      subsections: [
        {
          subheading: "2.1 Concesión de la licencia",
          paragraphs: [
            "Se otorga al usuario una licencia de uso personal, académica, pedagógica, limitada, no exclusiva, revocable e intransferible para acceder e interactuar con los módulos de microaprendizaje y cuestionarios mediante un navegador web compatible.",
          ],
        },
        {
          subheading: "2.2 Restricciones explícitas de uso",
          bullets: [
            "Ingeniería inversa: descompilar, desensamblar o intentar derivar el código fuente de la aplicación (Next.js o Node.js).",
            "Explotación comercial: comercializar, vender, alquilar, sublicenciar o lucrar con el software, su diseño o sus bancos de reactivos.",
            "Extracción masiva de datos (Scraping): emplear robots, crawlers o scripts automatizados para extraer contenidos o estructuras de la base de datos.",
            "Vulneración de mecanismos de seguridad: modificar, eludir o probar la vulnerabilidad de los controles de autenticación, tokens JWT o canales HTTPS / TLS 1.3.",
            "Uso ilícito: utilizar la plataforma para fines contrarios a la ley, la moral o las normas éticas institucionales.",
          ],
        },
      ],
    },
    {
      heading: "3. Propiedad intelectual y accesibilidad universal",
      subsections: [
        {
          subheading: "3.1 Titularidad sobre la plataforma y material didáctico",
          paragraphs: [
            "Todos los derechos de propiedad intelectual, diseño UI/UX, código fuente, componentes interactivos, bancos de preguntas y material pedagógico original son titularidad exclusiva de Emma Reyes Preciado y Alicia Jacqueline Ocaña Ozuna.",
          ],
        },
        {
          subheading: "3.2 Tratamiento de textos normativos públicos",
          paragraphs: [
            "Las leyes, decretos y estándares citados en las tarjetas de estudio son documentos de dominio público o uso oficial; la protección por derechos de autor aplica sobre las síntesis, maquetación didáctica y estructura de aprendizaje elaboradas por las autoras.",
          ],
        },
        {
          subheading: "3.3 Cumplimiento en Accesibilidad Universal (WCAG 2.1 Nivel AA)",
          paragraphs: [
            "JuriDev ha sido diseñada respetando los estándares internacionales Web Content Accessibility Guidelines (WCAG 2.1 Nivel AA) del W3C, garantizando:",
          ],
          bullets: [
            "Relación de contraste cromático adecuada entre texto y fondo (mínimo 4.5:1 en texto normal y compatibilidad AAA en combinaciones principales).",
            "Operabilidad integral mediante teclado estándar y controles táctiles, con indicador de foco visible.",
            "Diseño responsivo adaptativo desde 360 px hasta 4K.",
            "Mensajes del sistema concisos, accesibles y compatibles con lectores de pantalla.",
          ],
        },
      ],
    },
    {
      heading: "4. Garantía del sistema y limitación de responsabilidad",
      paragraphs: [
        "La aplicación web se provee «TAL CUAL» (AS IS) y según disponibilidad técnica. Las desarrolladoras no garantizan funcionamiento ininterrumpido ni responden por pérdida de datos derivada de fallos del navegador local, incompatibilidades con navegadores desactualizados o interrupciones de conectividad a Internet o mantenimiento programado.",
      ],
    },
    {
      heading: "5. Registro de usuarios, cuentas y reglas de negocio",
      bullets: [
        "Elegibilidad: orientada a estudiantes de licenciatura, ingenierías y profesionales de TI; los menores de 18 años requieren supervisión y autorización de padres o tutores.",
        "Custodia de credenciales: el usuario es único responsable del resguardo y buen uso de su correo y contraseña.",
        "RN-01 (Umbral aprobatorio): una unidad temática se aprueba al alcanzar al menos el 80 % (8 de 10 reactivos) en el cuestionario evaluativo.",
        "RN-02 (Desbloqueo lineal): la navegación entre unidades es secuencial según el avance aprobado.",
        "RN-03 (Evaluación formativa): el sistema muestra la calificación cuantitativa final sin exponer respuestas correctas para fomentar la comprensión real.",
        "RN-04 y RN-05: los registros se sincronizan con el servidor y las credenciales base se resguardan mediante hash irreversible.",
      ],
    },
    {
      heading: "6. Privacidad y protección de datos personales (LFPDPPP)",
      paragraphs: [
        "El tratamiento de datos personales se realiza en estricto apego a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) de México, conforme a lo detallado en el Aviso de Privacidad. JuriDev no recolecta datos financieros ni tarjetas bancarias. Para ejercer Derechos ARCO escriba a 243687@ids.upchiapas.edu.mx o 243675@ids.upchiapas.edu.mx (plazo de respuesta de 15 a 20 días hábiles).",
      ],
    },
    {
      heading: "7. Jurisdicción y ley aplicable",
      paragraphs: [
        "Los presentes Términos y Condiciones se rigen bajo las leyes federales de los Estados Unidos Mexicanos y la normativa del Estado de Chiapas. Para cualquier controversia las partes se someten a los métodos alternativos de solución o a los tribunales competentes en Tuxtla Gutiérrez, Chiapas, México.",
      ],
    },
    {
      heading: "8. Modificaciones a los términos y vigencia",
      paragraphs: [
        "Las desarrolladoras podrán actualizar estos Términos y Condiciones para atender reformas legales o mejoras técnicas. Cualquier cambio sustancial será notificado de forma visible en el inicio de sesión o panel principal; el uso continuado tras la publicación constituye aceptación de las nuevas condiciones.",
      ],
    },
  ],
};
