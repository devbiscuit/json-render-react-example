# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server at http://localhost:5173
npm run build      # Type-check + production build
npm run lint       # ESLint
npm run preview    # Preview production build
```

## Architecture

This is a playground app for testing [`@json-render`](https://github.com/vercel-labs/json-render) — a framework that renders React UIs from a JSON "spec". The layout is a split-panel: left side has a JSON editor, right side renders the live result.

### Key packages

| Package | Role |
|---|---|
| `@json-render/core` | `Spec` type, `defineCatalog` |
| `@json-render/react` | `Renderer`, `JSONUIProvider`, `defineRegistry`, `schema` (from `/schema`) |
| `@json-render/shadcn` | Pre-built shadcn component definitions (from `/catalog`) and implementations |

### json-render setup (two required files)

**`src/lib/catalog.ts`** — registers component schemas (used for validation/AI prompts):
```ts
defineCatalog(schema, { components: { ...shadcnComponentDefinitions }, actions: {} })
```

**`src/lib/registry.tsx`** — registers actual React implementations:
```ts
defineRegistry(catalog, { components: { ...shadcnComponents }, actions: {} })
```

### Spec format

```json
{
  "root": "element-key",
  "elements": {
    "element-key": {
      "type": "Card",
      "props": { "title": "Hello" },
      "children": ["child-key"]
    }
  }
}
```

Dynamic values use `{ "$state": "/path" }` (JSON Pointer), `{ "$template": "Hello ${/name}" }`, etc.

### Component flow

```
App.tsx
├── JsonInputPanel  — textarea + real-time validity badge + Apply/Reset buttons
│   └── parses JSON, validates root+elements, calls onSpecChange
└── JsonRenderPanel — wraps output in ErrorBoundary
    └── JSONUIProvider > Renderer (re-renders on spec change)
```

### shadcn/ui

Uses Tailwind v4 with `@tailwindcss/vite` plugin (no `tailwind.config.ts`). CSS variables and theme are in `src/index.css`. Add components via:
```bash
npx shadcn@latest add <component>
```

`ResizablePanelGroup` uses `orientation` prop (not `direction`) — from `react-resizable-panels` v4.
