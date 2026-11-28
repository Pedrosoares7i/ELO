import { EmptyState } from "../components/ui/EmptyState";
import { PageHeader } from "../components/ui/PageHeader";

export function OrientacoesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Orientações"
        title="Apoio para o cotidiano"
        description="Aqui serão reunidas orientações gerais e práticas. Este espaço não substitui a orientação de profissionais de saúde."
      />
      <EmptyState
        title="Conteúdos em preparação"
        description="Nenhum conteúdo clínico ou recomendação será apresentado nesta etapa."
      />
    </div>
  );
}
