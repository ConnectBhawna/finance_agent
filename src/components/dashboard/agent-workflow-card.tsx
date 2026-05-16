import type { Workflow } from "@/types/finance";

type AgentWorkflowCardProps = {
  workflow: Workflow;
};

const accentClasses: Record<Workflow["accent"], string> = {
  emerald: "border-emerald-400/15 bg-emerald-400/10",
  amber: "border-amber-400/15 bg-amber-400/10",
  sky: "border-sky-400/15 bg-sky-400/10",
  rose: "border-rose-400/15 bg-rose-400/10",
};

export function AgentWorkflowCard({ workflow }: AgentWorkflowCardProps) {
  return (
    <article
      className={`rounded-2xl border p-4 ${accentClasses[workflow.accent]}`}
    >
      <p className="font-medium text-white">{workflow.title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-200/85">
        {workflow.description}
      </p>
    </article>
  );
}
