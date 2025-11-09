import { FormEvent, useState } from "react";

import { useDependencies } from "@app/providers/dependency-provider";

const styles = {
  main: {
    minHeight: "100vh",
    backgroundColor: "#0f172a",
    color: "#e2e8f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "1rem",
    fontFamily: "system-ui, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
    padding: "2rem",
    borderRadius: "12px",
    backgroundColor: "#1e293b",
    boxShadow: "0 24px 48px -24px rgba(15, 23, 42, 0.85)",
  },
  header: {
    textAlign: "center" as const,
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.75rem",
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: 600,
  },
  subtitle: {
    fontSize: "0.95rem",
    color: "#94a3b8",
  },
  form: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.75rem",
  },
  label: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "0.45rem",
    fontSize: "0.9rem",
  },
  input: {
    height: "2.75rem",
    borderRadius: "8px",
    border: "1px solid #334155",
    backgroundColor: "#0f172a",
    color: "#e2e8f0",
    padding: "0 0.75rem",
  },
  primaryButton: {
    height: "2.75rem",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#34d399",
    color: "#022c22",
    fontWeight: 600,
    cursor: "pointer",
  },
  secondaryButton: {
    width: "100%",
    height: "2.75rem",
    borderRadius: "8px",
    border: "1px solid #334155",
    backgroundColor: "transparent",
    color: "#e2e8f0",
    cursor: "pointer",
  },
  alertSuccess: {
    padding: "0.75rem",
    borderRadius: "8px",
    backgroundColor: "#064e3b",
    color: "#bbf7d0",
    fontSize: "0.9rem",
  },
  alertError: {
    padding: "0.75rem",
    borderRadius: "8px",
    backgroundColor: "#7f1d1d",
    color: "#fecaca",
    fontSize: "0.9rem",
  },
  disabled: {
    opacity: 0.6,
    cursor: "not-allowed",
  },
};

export const HomePage = () => {
  const { auth } = useDependencies();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError(null);

    try {
      await auth.signInWithOtp({
        email,
      });
      setStatus("success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      setStatus("error");
    }
  };

  const handleSignOut = async () => {
    setStatus("loading");
    setError(null);

    try {
      await auth.signOut();
      setStatus("idle");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      setStatus("error");
    }
  };

  const disableActions = status === "loading";

  return (
    <main style={styles.main}>
      <section style={styles.card}>
        <header style={styles.header}>
          <h1 style={styles.title}>Coffee Shop Admin</h1>
          <p style={styles.subtitle}>
            Request a login link to manage your store with Supabase Auth.
          </p>
        </header>

        <form style={styles.form} onSubmit={handleSubmit}>
          <label style={styles.label}>
            <span>Email address</span>
            <input
              style={{
                ...styles.input,
                ...(disableActions ? styles.disabled : {}),
              }}
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@coffee.shop"
              required
            />
          </label>

          <button
            style={{
              ...styles.primaryButton,
              ...(disableActions ? styles.disabled : {}),
            }}
            type="submit"
            disabled={disableActions}
          >
            {status === "loading" ? "Sending magic link..." : "Send magic link"}
          </button>
        </form>

        <button
          style={{
            ...styles.secondaryButton,
            ...(disableActions ? styles.disabled : {}),
          }}
          onClick={handleSignOut}
          disabled={disableActions}
        >
          Sign out
        </button>

        {status === "success" && (
          <p style={styles.alertSuccess}>
            Check your inbox for the Supabase magic link.
          </p>
        )}

        {error && <p style={styles.alertError}>{error}</p>}
      </section>
    </main>
  );
};
