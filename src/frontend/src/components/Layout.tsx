import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div
      className="min-h-screen flex flex-col relative"
      style={{
        background:
          "linear-gradient(135deg, #0a0a1a 0%, #0f0a2e 50%, #1a0a2e 100%)",
      }}
    >
      {/* Ambient gradient orbs for depth */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.65 0.18 190 / 0.3) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full opacity-15 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.60 0.15 300 / 0.4) 0%, transparent 70%)",
          }}
        />
      </div>

      <Navbar />

      <main className="flex-1 flex flex-col pt-16 relative z-10">
        <div className="animate-fade-in w-full flex-1 flex flex-col">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
