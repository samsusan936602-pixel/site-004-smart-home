"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  AuthAdapter,
  AuthSession,
  SignInInput,
  SignUpInput,
} from "@/lib/commerce/types";
import { createLocalAuthAdapter } from "@/lib/auth/local-adapter";

interface AuthContextValue {
  status: "loading" | "authenticated" | "unauthenticated";
  session: AuthSession | null;
  signUp(input: SignUpInput): Promise<AuthSession>;
  signIn(input: SignInInput): Promise<AuthSession>;
  signOut(): Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const adapterRef = useRef<AuthAdapter | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [status, setStatus] =
    useState<AuthContextValue["status"]>("loading");

  const getAdapter = useCallback(() => {
    if (!adapterRef.current) {
      adapterRef.current = createLocalAuthAdapter(window.localStorage);
    }
    return adapterRef.current;
  }, []);

  useEffect(() => {
    let active = true;
    getAdapter().getSession()
      .then((restored) => {
        if (!active) return;
        setSession(restored);
        setStatus(restored ? "authenticated" : "unauthenticated");
      })
      .catch(() => {
        if (!active) return;
        setSession(null);
        setStatus("unauthenticated");
      });
    return () => {
      active = false;
    };
  }, [getAdapter]);

  const signUp = useCallback(async (input: SignUpInput) => {
    const nextSession = await getAdapter().signUp(input);
    setSession(nextSession);
    setStatus("authenticated");
    return nextSession;
  }, [getAdapter]);

  const signIn = useCallback(async (input: SignInInput) => {
    const nextSession = await getAdapter().signIn(input);
    setSession(nextSession);
    setStatus("authenticated");
    return nextSession;
  }, [getAdapter]);

  const signOut = useCallback(async () => {
    await getAdapter().signOut();
    setSession(null);
    setStatus("unauthenticated");
  }, [getAdapter]);

  return (
    <AuthContext.Provider
      value={{ status, session, signUp, signIn, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
