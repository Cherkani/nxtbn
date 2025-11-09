import type { AuthRepository } from "@domain/repositories/auth-repository";

export type SignOut = () => Promise<void>;

export const makeSignOut = (repository: AuthRepository): SignOut => {
  return async () => repository.signOut();
};
