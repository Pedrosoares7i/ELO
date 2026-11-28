import { Link } from "react-router-dom";
import { Logo } from "../Logo";
import { Navigation } from "./Navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-20 bg-brand text-cream shadow-sm shadow-brand/20">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Elo, ir para o início" className="rounded-md">
          <Logo />
        </Link>
        <span className="hidden text-xs font-medium uppercase tracking-[0.18em] text-cream/60 sm:inline">
          Área do cuidador
        </span>
        <Navigation />
      </div>
    </header>
  );
}
