"use client";

import { MotionConfig } from "framer-motion";
import { ReactNode } from "react";
import Cursor from "./Cursor";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      {children}
    </MotionConfig>
  );
}
