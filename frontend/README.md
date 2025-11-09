## Coffee Shop Frontend

Minimal React + Vite starter that follows a Clean Architecture layout and integrates Supabase authentication.

### Project layout

```
src
├─ app/              // Composition root (providers, DI container)
├─ application/      // Use-cases orchestrating domain logic
├─ domain/           // Entities and repository contracts
├─ infrastructure/   // Supabase implementation of repositories
└─ presentation/     // UI layer (React components and routes)
```

### Getting started

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Configure environment**
   - Duplicate `.env.example` → `.env`
   - Fill `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` with your project values
3. **Run the dev server**
   ```bash
   npm run dev
   ```

The landing page contains a single feature: requesting a magic-link sign-in via Supabase email OTP and a sign-out action. Both calls are driven through the `AuthRepository` interface, keeping the UI decoupled from Supabase specifics.

Use this starter as a baseline to add more domain features by introducing new entities, repositories, and use-cases while keeping Supabase-specific code isolated in `infrastructure/`.
