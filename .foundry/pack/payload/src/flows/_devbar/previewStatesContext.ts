import { createContext } from "react";

export const PreviewStatesContext = createContext<readonly string[] | undefined>(
  undefined,
);
