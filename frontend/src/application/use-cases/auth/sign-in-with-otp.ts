import type {
  AuthRepository,
  SignInOtpPayload,
} from "@domain/repositories/auth-repository";

export type SignInWithOtp = (payload: SignInOtpPayload) => Promise<void>;

export const makeSignInWithOtp = (repository: AuthRepository): SignInWithOtp => {
  return async ({ email, options }: SignInOtpPayload) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      throw new Error("Email is required");
    }

    await repository.signInWithOtp({
      email: normalizedEmail,
      options,
    });
  };
};
