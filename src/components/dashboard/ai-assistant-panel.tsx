type AiAssistantPanelProps = {
  prompts: string[];
};

export function AiAssistantPanel({ prompts }: AiAssistantPanelProps) {
  return (
    <section className="rounded-[28px] border border-cyan-400/15 bg-[linear-gradient(180deg,rgba(17,24,39,0.85),rgba(8,17,31,0.96))] p-6 shadow-2xl shadow-cyan-950/20">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/80">
            Finance co-pilot
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            Ask natural-language questions
          </h2>
        </div>
        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-100">
          Context aware
        </span>
      </div>

      <div className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4">
        <div className="rounded-2xl border border-cyan-400/15 bg-cyan-400/10 p-4 text-sm leading-6 text-cyan-50">
          You spent <span className="font-semibold text-white">₹18,200</span> on food this
          month, which is <span className="font-semibold text-white">32%</span> higher than
          last month. Most of the increase came from cafes and delivery orders.
        </div>
        <div className="mt-3 rounded-2xl border border-white/8 bg-slate-950/40 p-4 text-sm leading-6 text-slate-300">
          Want me to build a tighter food budget, highlight the biggest merchants, or suggest
          a savings plan?
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-left text-sm text-slate-200 transition hover:bg-white/10"
          >
            {prompt}
          </button>
        ))}
      </div>
    </section>
  );
}
