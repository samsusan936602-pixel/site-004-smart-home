import type {
  AuthAdapter,
  AuthSession,
  AuthUser,
  SignInInput,
  SignUpInput,
} from "@/lib/commerce/types";
import { storedAuthSchema } from "@/lib/commerce/schemas";
import {
  createSalt,
  derivePasswordDigest,
  equalDigest,
} from "@/lib/auth/crypto";
import {
  AuthError,
  type StoredAccount,
} from "@/lib/auth/types";

const STORAGE_KEY = "nexus-auth";
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

interface AuthState {
  version: 1;
  accounts: StoredAccount[];
  session: {
    userId: string;
    createdAt: string;
    expiresAt: string;
  } | null;
}

const emptyState = (): AuthState => ({
  version: 1,
  accounts: [],
  session: null,
});

function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

function isStrongPassword(value: string) {
  return value.length >= 12 &&
    /[a-z]/.test(value) &&
    /[A-Z]/.test(value) &&
    /\d/.test(value) &&
    /[^A-Za-z0-9]/.test(value);
}

function toSession(account: StoredAccount, session: NonNullable<AuthState["session"]>): AuthSession {
  const user: AuthUser = {
    id: account.id,
    fullName: account.fullName,
    email: account.email,
  };
  return {
    user,
    createdAt: session.createdAt,
    expiresAt: session.expiresAt,
  };
}

export function createLocalAuthAdapter(storage: Storage): AuthAdapter {
  function read(): AuthState {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return emptyState();
      const parsed = storedAuthSchema.safeParse(JSON.parse(raw));
      if (parsed.success) return parsed.data;
      storage.removeItem(STORAGE_KEY);
      return emptyState();
    } catch {
      try {
        storage.removeItem(STORAGE_KEY);
      } catch {
        // The adapter still returns a signed-out state.
      }
      return emptyState();
    }
  }

  function write(state: AuthState) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      throw new AuthError(
        "STORAGE_UNAVAILABLE",
        "Account storage is unavailable in this browser.",
      );
    }
  }

  function createSession(userId: string) {
    const createdAt = new Date();
    return {
      userId,
      createdAt: createdAt.toISOString(),
      expiresAt: new Date(
        createdAt.getTime() + SESSION_DURATION_MS,
      ).toISOString(),
    };
  }

  return {
    async signUp(input: SignUpInput) {
      const state = read();
      const email = normalizeEmail(input.email);
      if (state.accounts.some((account) => account.email === email)) {
        throw new AuthError(
          "EMAIL_EXISTS",
          "An account already exists for this email address.",
        );
      }
      if (!isStrongPassword(input.password)) {
        throw new AuthError(
          "WEAK_PASSWORD",
          "Use at least 12 characters with upper and lower case letters, a number, and a symbol.",
        );
      }

      const salt = createSalt();
      const account: StoredAccount = {
        id: crypto.randomUUID(),
        fullName: input.fullName.trim(),
        email,
        salt,
        digest: await derivePasswordDigest(input.password, salt),
        createdAt: new Date().toISOString(),
      };
      const session = createSession(account.id);
      write({
        version: 1,
        accounts: [...state.accounts, account],
        session,
      });
      return toSession(account, session);
    },

    async signIn(input: SignInInput) {
      const state = read();
      const account = state.accounts.find(
        (candidate) => candidate.email === normalizeEmail(input.email),
      );
      if (!account) {
        throw new AuthError(
          "INVALID_CREDENTIALS",
          "Email or password is incorrect.",
        );
      }
      const digest = await derivePasswordDigest(
        input.password,
        account.salt,
      );
      if (!equalDigest(digest, account.digest)) {
        throw new AuthError(
          "INVALID_CREDENTIALS",
          "Email or password is incorrect.",
        );
      }
      const session = createSession(account.id);
      write({ ...state, session });
      return toSession(account, session);
    },

    async signOut() {
      const state = read();
      write({ ...state, session: null });
    },

    async getSession() {
      const state = read();
      if (!state.session) return null;
      const account = state.accounts.find(
        (candidate) => candidate.id === state.session?.userId,
      );
      if (
        !account ||
        new Date(state.session.expiresAt).getTime() <= Date.now()
      ) {
        write({ ...state, session: null });
        return null;
      }
      return toSession(account, state.session);
    },
  };
}
