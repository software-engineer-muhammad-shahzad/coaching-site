import type { ReactNode } from "react";
import { RouteMotion } from "@/components/RouteMotion";

export default function Template({ children }: { children: ReactNode }) {
  return <RouteMotion>{children}</RouteMotion>;
}
