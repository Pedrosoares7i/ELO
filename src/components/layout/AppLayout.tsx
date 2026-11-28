import type { ReactNode } from "react";
import { Header } from "./Header";

type AppLayoutProps = {
  children: ReactNode;
};

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-cream text-brand">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {children}
      </main>
      <footer className="border-t border-brand/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-5 text-xs leading-relaxed text-brand/70 sm:px-6 lg:px-8">
          Elo é uma ferramenta de apoio. Não realiza diagnósticos nem substitui
          profissionais de saúde.
        </div>
      </footer>
    </div>
  );
}
