import { SectionHeader } from "@/src/components/ui/section-header";
import { Briefcase } from "lucide-react";

export function Experiences() {
  return (
    <section id="experiencias" className="py-20 px-6 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <SectionHeader label="// experiências profissionais" icon={Briefcase} />

        <ol className="relative border-l border-border ml-3 space-y-12">
          {JOBS.map((job, i) => (
            <li key={i} className="pl-8 relative group">
              <span
                className={`absolute -left-1.75 top-1 size-3 rotate-45 ring-4 ring-background transition-colors ${
                  job.isWorking === 1
                    ? "bg-accent"
                    : "bg-surface border border-border group-hover:bg-accent/60"
                }`}
              />
              <div className="font-mono text-[10px] uppercase tracking-widest text-accent mb-2">
                {job.company}
              </div>
              <h3 className="text-foreground text-lg font-medium group-hover:text-accent transition-colors">
                {job.role}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">{job.period}</p>
              <p className="text-muted-foreground mt-3 max-w-3xl leading-relaxed tracking-tighter">
                {job.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {job.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] px-2.5 py-1 bg-surface ring-1 ring-border rounded-sm text-foreground/80 hover:ring-accent hover:text-accent transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
const JOBS = [
  {
    isWorking: 0,
    period: "Mar/2025 · Mar/2026",
    role: "Técnico de T.I.",
    company: "Carmel Hotéis",
    description:
      "Responsável pelo suporte de T.I. da rede de hotéis, com atendimento diário e deslocamento entre unidades. Desenvolvi em Python um bot que monitora as impressoras e alerta quando saem da rede, e configurei servidores Raspberry Pi para automatizar a rotina de música dos hotéis. Também administrei acessos nos sistemas ERP e fiz a manutenção de computadores, servidores e roteadores.",
    tech: ["Python", "Raspberry Pi", "Oracle", "CMFlex"],
  },
  {
    isWorking: 0,
    period: "Set/2023 · Jan/2025",
    role: "Desenvolvedor Full Stack",
    company: "Fitbank",
    description:
      "Selecionado para o time de criação de um novo software da empresa após ficar em 1º lugar no ranking interno de cursos. Desenvolvi telas complexas em Next.js e TypeScript, integradas a APIs em C#/.NET (Clean Architecture) e persistência em MySQL, com testes unitários e de integração de ponta a ponta. Atuei em time ágil com CI/CD no Azure DevOps e participei da migração de controllers do .NET Framework para versões mais novas.",
    tech: [
      "Next.js",
      "TypeScript",
      "C#",
      ".NET",
      "MySQL",
      "Azure DevOps",
      "RabbitMQ",
      "Redis",
    ],
  },
  {
    isWorking: 0,
    period: "Nov/2022 · Ago/2023",
    role: "Diretor de projetos",
    company: "Include Jr",
    description:
      "Atuei na diretoria planejando entregas com Scrum e Kanban e participei da negociação com clientes e das estratégias que ajudaram a empresa a subir no ranking do Movimento Empresa Júnior. Também trabalhei na prototipação no Figma e em páginas web.",
    tech: ["SEO", "Figma", "WordPress"],
  },
];
