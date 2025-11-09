import type { PropsWithChildren } from "react";
import { createContext, useContext, useMemo } from "react";

import { createContainer } from "../container";

const DependencyContext = createContext(createContainer());

export const DependencyProvider = ({ children }: PropsWithChildren) => {
  const container = useMemo(() => createContainer(), []);

  return (
    <DependencyContext.Provider value={container}>
      {children}
    </DependencyContext.Provider>
  );
};

export const useDependencies = () => {
  return useContext(DependencyContext);
};
