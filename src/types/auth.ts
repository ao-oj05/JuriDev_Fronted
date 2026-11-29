/** Tipos de /api/v1/auth — Guía Técnica del Backend §4.2 */

export type AuthUser = {
  id: string;
  full_name: string;
  email: string;
  privacy_notice_accepted: boolean;
  privacy_notice_accepted_at: string;
  privacy_notice_version: string;
};

/** Respuesta de POST /auth/register y POST /auth/login */
export type AuthResponse = {
  success: boolean;
  message: string;
  data: {
    token_jwt: string;
    user: AuthUser;
  };
};
