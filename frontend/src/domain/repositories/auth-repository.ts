export type SignInOtpPayload = {
  email: string;
  options?: {
    redirectTo?: string;
  };
};

export type AuthRepository = {
  signInWithOtp(payload: SignInOtpPayload): Promise<void>;
  signOut(): Promise<void>;
};
