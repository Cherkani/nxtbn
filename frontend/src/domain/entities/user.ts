export type User = {
  id: string;
  email: string;
};

export const createUser = (params: { id: string; email?: string | null }): User => {
  if (!params.id) {
    throw new Error("User id is required");
  }

  return {
    id: params.id,
    email: params.email ?? "",
  };
};
