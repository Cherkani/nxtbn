import type { SignInWithOtp } from "@application/use-cases/auth/sign-in-with-otp";
import type { SignOut } from "@application/use-cases/auth/sign-out";
import { makeSignInWithOtp } from "@application/use-cases/auth/sign-in-with-otp";
import { makeSignOut } from "@application/use-cases/auth/sign-out";
import { SupabaseAuthRepository } from "@infrastructure/repositories/supabase-auth-repository";
import { createSupabaseClient } from "@infrastructure/supabase/client";

export type AppContainer = {
  auth: {
    signInWithOtp: SignInWithOtp;
    signOut: SignOut;
  };
};

export const createContainer = (): AppContainer => {
  const supabaseClient = createSupabaseClient();
  const authRepository = new SupabaseAuthRepository(supabaseClient);

  return {
    auth: {
      signInWithOtp: makeSignInWithOtp(authRepository),
      signOut: makeSignOut(authRepository),
    },
  };
};
