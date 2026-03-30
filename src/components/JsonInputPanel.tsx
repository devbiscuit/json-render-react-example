import { useState, useCallback, useEffect } from "react";
import type { Spec } from "@json-render/core";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

const DEFAULT_SPEC = JSON.stringify(
  {
    root: "stack-1",
    elements: {
      "stack-1": {
        type: "Stack",
        props: { direction: "vertical", gap: "md" },
        children: ["heading-1", "text-1", "card-1"],
      },
      "heading-1": {
        type: "Heading",
        props: { level: "h2", text: "json-render Playground" },
        children: [],
      },
      "text-1": {
        type: "Text",
        props: { text: "Pick a template above, or write your own JSON spec.", variant: "muted" },
        children: [],
      },
      "card-1": {
        type: "Card",
        props: { title: "Interactive Example", description: "A card rendered from JSON" },
        children: ["button-1"],
      },
      "button-1": {
        type: "Button",
        props: { label: "Click me!" },
        children: [],
      },
    },
  },
  null,
  2
);

interface Props {
  onSpecChange: (spec: Spec | null) => void;
  externalValue?: string;
}

export function JsonInputPanel({ onSpecChange, externalValue }: Props) {
  const [value, setValue] = useState(DEFAULT_SPEC);
  const [error, setError] = useState<string | null>(null);
  const [isValid, setIsValid] = useState<boolean | null>(null);

  const parseAndApply = useCallback(
    (text: string) => {
      try {
        const parsed = JSON.parse(text) as Record<string, unknown>;
        if (!parsed.root || !parsed.elements) {
          throw new Error('Spec must have "root" and "elements" fields.');
        }
        setError(null);
        setIsValid(true);
        onSpecChange(parsed as unknown as Spec);
      } catch (e) {
        const message = e instanceof Error ? e.message : "Invalid JSON";
        setError(message);
        setIsValid(false);
        onSpecChange(null);
      }
    },
    [onSpecChange]
  );

  // Apply default spec on mount
  useEffect(() => {
    parseAndApply(DEFAULT_SPEC);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Apply external value when a template is selected
  useEffect(() => {
    if (externalValue !== undefined) {
      setValue(externalValue);
      parseAndApply(externalValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalValue]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const text = e.target.value;
      setValue(text);
      try {
        JSON.parse(text);
        setIsValid(true);
        setError(null);
      } catch {
        setIsValid(false);
      }
    },
    []
  );

  const handleApply = useCallback(() => {
    parseAndApply(value);
  }, [value, parseAndApply]);

  const handleReset = useCallback(() => {
    setValue(DEFAULT_SPEC);
    parseAndApply(DEFAULT_SPEC);
  }, [parseAndApply]);

  return (
    <div className="flex flex-col h-full p-4 gap-3">
      <div className="flex items-center justify-between shrink-0">
        <span className="text-sm font-medium text-muted-foreground">JSON Spec</span>
        <Badge
          variant={
            isValid === null ? "secondary" : isValid ? "default" : "destructive"
          }
        >
          {isValid === null ? "empty" : isValid ? "valid" : "invalid"}
        </Badge>
      </div>

      <Textarea
        className="flex-1 resize-none font-mono text-xs min-h-0"
        value={value}
        onChange={handleChange}
        placeholder="Paste your JSON spec here..."
        spellCheck={false}
      />

      {error && (
        <Alert variant="destructive" className="shrink-0">
          <AlertDescription className="text-xs font-mono break-all">
            {error}
          </AlertDescription>
        </Alert>
      )}

      <div className="flex gap-2 shrink-0">
        <Button className="flex-1" onClick={handleApply} disabled={isValid === false}>
          Apply
        </Button>
        <Button variant="outline" onClick={handleReset}>
          Reset
        </Button>
      </div>
    </div>
  );
}
