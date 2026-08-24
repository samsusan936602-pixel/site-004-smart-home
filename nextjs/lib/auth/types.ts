export type AuthErrorCode =
  | "EMAIL_EXISTS"
  | "INVALID_CREDENTIALS"
  | "WEAK_PASSWORD"
  | "STORAGE_UNAVAILABLE";

export class AuthError extends Error {
  constructor(
    public readonly code: AuthErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "AuthError";
  }
}

export interface StoredAccount {
  id: string;
  fullName: string;
  email: string;
  salt: string;
  digest: string;
  createdAt: string;
}
