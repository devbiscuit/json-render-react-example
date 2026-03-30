import React from "react";
import type { Spec } from "@json-render/core";
import { JSONUIProvider, Renderer } from "@json-render/react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ScrollArea } from "@/components/ui/scroll-area";
import { registry } from "@/lib/registry";

interface Props {
  spec: Spec | null;
}

interface ErrorBoundaryState {
  error: string | null;
}

class RenderErrorBoundary extends React.Component<
  { children: React.ReactNode; spec: Spec | null },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(e: Error): ErrorBoundaryState {
    return { error: e.message };
  }

  componentDidUpdate(prevProps: { spec: Spec | null }) {
    if (prevProps.spec !== this.props.spec) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="p-4">
          <Alert variant="destructive">
            <AlertDescription className="text-xs font-mono break-all">
              Render error: {this.state.error}
            </AlertDescription>
          </Alert>
        </div>
      );
    }
    return this.props.children;
  }
}

export function JsonRenderPanel({ spec }: Props) {
  if (!spec) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
        Enter a valid JSON spec on the left and click Apply.
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <div className="p-6">
        <RenderErrorBoundary spec={spec}>
          <JSONUIProvider
            registry={registry}
            initialState={(spec as { state?: Record<string, unknown> }).state ?? {}}
            handlers={{}}
          >
            <Renderer spec={spec} registry={registry} />
          </JSONUIProvider>
        </RenderErrorBoundary>
      </div>
    </ScrollArea>
  );
}
