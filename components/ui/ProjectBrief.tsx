"use client";

import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

type Selection = { selected: string[]; setSelected: Dispatch<SetStateAction<string[]>> };
const BriefContext = createContext<Selection | null>(null);

export function ProjectBrief({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<string[]>([]);
  return <BriefContext.Provider value={{ selected, setSelected }}>{children}</BriefContext.Provider>;
}

export function useProjectBrief() {
  const value = useContext(BriefContext);
  if (!value) throw new Error("Wrap service selection and the contact form in ProjectBrief.");
  return value;
}
