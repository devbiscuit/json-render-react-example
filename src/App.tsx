import { useState, useCallback } from "react";
import type { Spec } from "@json-render/core";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import { Badge } from "@/components/ui/badge";
import { TemplateChips } from "@/components/TemplateChips";
import { JsonInputPanel } from "@/components/JsonInputPanel";
import { JsonRenderPanel } from "@/components/JsonRenderPanel";

export default function App() {
  const [spec, setSpec] = useState<Spec | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [externalValue, setExternalValue] = useState<string | undefined>(undefined);

  const handleSpecChange = useCallback((newSpec: Spec | null) => {
    setSpec(newSpec);
  }, []);

  const handleTemplateSelect = useCallback((specJson: string, label: string) => {
    setSelectedTemplate(label);
    setExternalValue(specJson);
  }, []);

  return (
    <div className="h-screen flex flex-col">
      <header className="border-b px-6 py-3 flex items-center gap-3 shrink-0">
        <h1 className="font-semibold text-base">react-json-render playground</h1>
        <Badge variant="secondary">@json-render/shadcn</Badge>
      </header>

      <TemplateChips selected={selectedTemplate} onSelect={handleTemplateSelect} />

      <ResizablePanelGroup
        orientation="horizontal"
        className="flex-1 overflow-hidden"
      >
        <ResizablePanel defaultSize={40} minSize={25}>
          <JsonInputPanel
            onSpecChange={handleSpecChange}
            externalValue={externalValue}
          />
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={60} minSize={30}>
          <JsonRenderPanel spec={spec} />
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
