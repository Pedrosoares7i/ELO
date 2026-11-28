import { ButtonLink } from "../components/ui/ButtonLink";
import { Card } from "../components/ui/Card";
import { EmptyState } from "../components/ui/EmptyState";
import { PageHeader } from "../components/ui/PageHeader";

export function HomePage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Início"
        title="Seu espaço de cuidado"
        description="Um lugar tranquilo para organizar o dia, acompanhar a pessoa amada e encontrar apoio prático."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Card title="Pessoa acompanhada">
          <EmptyState
            title="Nenhuma pessoa acompanhada por enquanto"
            description="Quando este módulo estiver disponível, você poderá registrar e acompanhar as informações do dia a dia."
          />
        </Card>

        <Card title="Check-in">
          <EmptyState
            title="Check-ins aparecerão aqui"
            description="O registro cotidiano será simples e discreto. Por enquanto, esta área mostra apenas onde ele ficará."
            action={
              <ButtonLink to="/check-in" variant="secondary">
                Abrir check-in
              </ButtonLink>
            }
          />
        </Card>

        <Card title="Orientações">
          <EmptyState
            title="Conteúdos de apoio em preparação"
            description="Aqui ficarão orientações práticas e gerais para apoiar o cuidado no cotidiano."
            action={
              <ButtonLink to="/orientacoes" variant="secondary">
                Ver orientações
              </ButtonLink>
            }
          />
        </Card>

        <Card title="Informações importantes">
          <EmptyState
            title="Avisos do dia a dia"
            description="Avisos e lembretes gerais poderão ser exibidos neste espaço quando o módulo estiver pronto."
          />
        </Card>
      </div>
    </div>
  );
}
