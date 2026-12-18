"use client";
import { Printer } from "lucide-react";
export function Print() {
  return (
    <button className="cta" onClick={() => window.print()}>
      <Printer />
      Print / Save PDF
    </button>
  );
}
