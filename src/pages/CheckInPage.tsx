import { EmptyState } from "../components/ui/EmptyState";
import { PageHeader } from "../components/ui/PageHeader";

export function CheckInPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Check-in"
        title="Registro do cotidiano"
        description="O check-in será um momento breve de registro. Nenhum formulário ou ação está ativo nesta etapa."
      />
      <EmptyState
        title="Check-in em preparação"
        description="Esta área reserva o lugar da futura funcionalidade de acompanhamento diário."
      />
    </div>
  );
}
