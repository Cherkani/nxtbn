import type { SupabaseClient } from "@supabase/supabase-js";

import type {
  AuthRepository,
  SignInOtpPayload,
} from "@domain/repositories/auth-repository";

export class SupabaseAuthRepository implements AuthRepository {
  constructor(private readonly client: SupabaseClient) {}

  async signInWithOtp(payload: SignInOtpPayload): Promise<void> {
    const { error } = await this.client.auth.signInWithOtp({
      email: payload.email,
      options: payload.options,
    });

    if (error) {
      throw new Error(error.message);
    }
  }

  async signOut(): Promise<void> {
    const { error } = await this.client.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  }
}
