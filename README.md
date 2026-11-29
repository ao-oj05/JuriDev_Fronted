# JuriDev — Frontend

Plataforma educativa de ética profesional y marco legal para ingeniería de software.
Cliente **Next.js 16 (App Router) + TypeScript + CSS Modules**, construido sobre el
Manual de Identidad de JuriDev y la API REST del backend (`/api/v1`).

## Scripts

```bash
npm run dev    # Servidor de desarrollo (http://localhost:3000)
npm run build  # Build de producción
npm run start  # Ejecutar build de producción
npm run lint   # ESLint
```

## Estructura

```
src/
├── app/
│   ├── layout.tsx          # Root layout: Poppins + Inter, metadata, lang="es"
│   ├── page.tsx            # Landing page (compose las secciones)
│   ├── globals.css         # Tokens de diseño del Manual de Identidad
│   ├── registro/page.tsx   # Alta de estudiante (CU-01)
│   ├── login/page.tsx      # Inicio de sesión (CU-02)
│   └── dashboard/page.tsx  # Panel principal (provisional → CU-03)
├── components/
│   ├── Logo.tsx            # Búho (SVG) + wordmark «Juri»/«Dev» (variant color/negative)
│   ├── auth/
│   │   ├── AuthShell.tsx       # Marco compartido de autenticación (tarjeta centrada)
│   │   ├── RegisterForm.tsx    # Formulario de registro + RN-06 (aviso de privacidad)
│   │   ├── LoginForm.tsx       # Formulario de login (401 → mensaje amigable)
│   │   └── AuthForm.module.css # Estilos compartidos de ambos formularios
│   └── landing/
│       ├── Navbar.tsx       # Nav sticky: enlaces + Iniciar sesión / Registrarse
│       ├── Hero.tsx         # Hero: titular, CTAs, insignia 80 % y búho
│       ├── PrinciplesBar.tsx# Banda azul con los 4 temas
│       ├── HowItWorks.tsx   # Explora / Reflexiona / Avanza (01-02-03)
│       ├── CtaBanner.tsx    # Banda naranja «Crear cuenta gratis»
│       └── Footer.tsx       # Footer azul medianoche
├── lib/
│   ├── api/client.ts        # apiFetch<T>() + ApiError (Bearer JWT, query params)
│   └── auth/token.ts        # Guardar/leer/clear del token_jwt y usuario
└── types/
    └── auth.ts              # AuthUser, AuthResponse
```

## Tokens de diseño (Manual de Identidad)

Definidos en `src/app/globals.css`:

| Token | Valor | Uso |
|---|---|---|
| `--color-navy` | `#00203F` | Fondos, títulos, texto |
| `--color-orange` | `#F77003` | Botones, acentos, «Dev» |
| `--color-steel-blue` | `#1F4E79` | Enlaces e íconos |
| `--color-slate-gray` | `#5B6B7D` | Texto secundario |
| `--color-mist` | `#EAF0F6` | Fondos de sección |
| `--color-peach` | `#FDE6D3` | Íconos y avisos |
| `--color-success` / `--color-error` / `--color-locked` | `#1E8E5A` / `#B3261E` / `#5B6B7D` | Estados |
| `--font-heading` | Poppins | Títulos y botones |
| `--font-body` | Inter | Párrafos y formularios |
| `--radius` | `16px` | Esquinas de componentes |
| `--space` | `8px` | Retícula de espaciado |

## Conexión con el backend

Configura la URL en `.env.local` (ver `.env.example`):

```
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
```

Ejemplo:

```ts
import { apiFetch } from "@/lib/api/client";
import { getToken } from "@/lib/auth/token";

const data = await apiFetch<DashboardResponse>("/progress/dashboard", {
  token: getToken(),
});
```

### Mapa endpoint → vista

| Endpoint | Estado | Vista |
|---|---|---|
| `POST /auth/register` | ✅ | `/registro` (exige `privacy_notice_accepted: true`, RN-06) |
| `POST /auth/login` | ✅ | `/login` (401 → «Correo o contraseña incorrectos») |
| `GET /progress/dashboard` | 🚧 provisional | `/dashboard` (guardia de sesión; falta conectar) |
| `GET /units/:unitId/flashcards` | ⏳ | `/units/[unitId]` |
| `GET /units/:unitId/quiz` + `POST .../submit` | ⏳ | `/units/[unitId]/quiz` (10 preguntas, ≥80 %) |
| `GET /progress/favorites` | ⏳ | `/favoritos` |
| `POST /audit/arco` · `GET /audit/logs` | ⏳ | `/auditoria` |

Reglas del backend a considerar en cada vista:

- **RN-01**: umbral de aprobación 80 % por unidad.
- **RN-02**: si la API responde `403`, la unidad está bloqueada (mostrar estado *Bloqueada*).
- **RN-03**: el quiz nunca incluye `correct_option_index`; la calificación es en servidor.
- **RN-06**: el registro requiere aceptar el Aviso de Privacidad (`400` si es `false`).
