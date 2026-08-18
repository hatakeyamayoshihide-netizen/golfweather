import type { WeatherSource, WeatherSourceId } from "@/lib/weatherSources";

type SourceSelectorProps = {
  sources: WeatherSource[];
  selected: WeatherSourceId[];
  onToggle: (id: WeatherSourceId) => void;
};

export default function SourceSelector({ sources, selected, onToggle }: SourceSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {sources.map((source) => {
        const active = selected.includes(source.id);
        return (
          <button
            key={source.id}
            type="button"
            onClick={() => onToggle(source.id)}
            aria-pressed={active}
            title={source.description}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              active
                ? "border-emerald-300/50 bg-emerald-400/15 text-emerald-100"
                : "border-white/10 bg-white/[0.04] text-white/60 hover:border-white/25 hover:text-white"
            }`}
          >
            {source.label}
          </button>
        );
      })}
    </div>
  );
}
