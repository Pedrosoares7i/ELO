import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Início", end: true },
  { to: "/pessoa-acompanhada", label: "Pessoa" },
  { to: "/check-in", label: "Check-in" },
  { to: "/orientacoes", label: "Orientações" },
];

export function Navigation() {
  return (
    <nav
      aria-label="Navegação principal"
      className="order-2 grid w-full grid-cols-4 gap-1 border-t border-cream/15 pt-2 sm:order-none sm:ml-auto sm:w-auto sm:grid-cols-none sm:flex sm:border-t-0 sm:pt-0"
    >
      {items.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex min-h-11 items-center justify-center rounded-lg px-2 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
              isActive
                ? "bg-cream/10 text-gold"
                : "text-cream/70 hover:bg-cream/10 hover:text-cream"
            }`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
