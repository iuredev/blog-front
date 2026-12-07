import { Poppins } from "next/font/google";
import type { ReactNode } from "react";

const poppins = Poppins({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-nerdrop" });

export default function NerdropLayout({ children }: { children: ReactNode }) {
  return <div className={poppins.variable}>{children}</div>;
}
