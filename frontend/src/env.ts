const requiredEnv = ["VITE_SUPABASE_URL", "VITE_SUPABASE_ANON_KEY"] as const;

type RequiredEnvKey = (typeof requiredEnv)[number];

const getEnv = (key: RequiredEnvKey) => {
  const value = import.meta.env[key];
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
};

export const env = {
  supabaseUrl: getEnv("VITE_SUPABASE_URL"),
  supabaseAnonKey: getEnv("VITE_SUPABASE_ANON_KEY"),
};
