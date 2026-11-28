import { EmptyState } from "../components/ui/EmptyState";
import { PageHeader } from "../components/ui/PageHeader";

export function PessoaAcompanhadaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Pessoa acompanhada"
        title="Acompanhamento"
        description="Este espaço será reservado para as informações da pessoa acompanhada, com privacidade e simplicidade."
      />
      <EmptyState
        title="Espaço em preparação"
        description="Nenhuma informação será exibida ou simulada nesta etapa."
      />
    </div>
  );
}
