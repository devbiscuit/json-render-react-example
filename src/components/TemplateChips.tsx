import { templates } from "@/lib/templates";
import { cn } from "@/lib/utils";

interface Props {
  selected: string | null;
  onSelect: (spec: string, label: string) => void;
}

export function TemplateChips({ selected, onSelect }: Props) {
  return (
    <div className="border-b shrink-0">
      <div className="flex gap-1.5 overflow-x-auto px-4 py-2 scrollbar-none">
        {templates.map((t) => (
          <button
            key={t.label}
            onClick={() => onSelect(t.spec, t.label)}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap",
              selected === t.label
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground hover:bg-muted"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
