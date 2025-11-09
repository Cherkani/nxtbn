import type { PropsWithChildren } from "react";

import { DependencyProvider } from "./providers/dependency-provider";

export const AppProviders = ({ children }: PropsWithChildren) => {
  return <DependencyProvider>{children}</DependencyProvider>;
};
