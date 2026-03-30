export interface Template {
  label: string;
  spec: string;
}

const s = (obj: unknown) => JSON.stringify(obj, null, 2);

export const templates: Template[] = [
  {
    label: "Card",
    spec: s({
      root: "card-1",
      elements: {
        "card-1": {
          type: "Card",
          props: { title: "Project Overview", description: "A summary of your current project status." },
          children: ["stack-1"],
        },
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "sm" },
          children: ["badge-1", "text-1", "btn-1"],
        },
        "badge-1": { type: "Badge", props: { text: "Active", variant: "default" }, children: [] },
        "text-1": { type: "Text", props: { text: "3 of 8 tasks completed.", variant: "muted" }, children: [] },
        "btn-1": { type: "Button", props: { label: "View Details" }, children: [] },
      },
    }),
  },
  {
    label: "Stack",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["h-1", "divider-1", "row-1"],
        },
        "h-1": { type: "Heading", props: { text: "Stack Layout", level: "h2" }, children: [] },
        "divider-1": { type: "Separator", props: {}, children: [] },
        "row-1": {
          type: "Stack",
          props: { direction: "horizontal", gap: "md", align: "center" },
          children: ["avatar-1", "text-1"],
        },
        "avatar-1": { type: "Avatar", props: { name: "Jane Doe", size: "md" }, children: [] },
        "text-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "sm" },
          children: ["name-1", "role-1"],
        },
        "name-1": { type: "Text", props: { text: "Jane Doe" }, children: [] },
        "role-1": { type: "Text", props: { text: "Product Designer", variant: "muted" }, children: [] },
      },
    }),
  },
  {
    label: "Grid",
    spec: s({
      root: "grid-1",
      elements: {
        "grid-1": {
          type: "Grid",
          props: { columns: 3, gap: "md" },
          children: ["card-1", "card-2", "card-3"],
        },
        "card-1": {
          type: "Card",
          props: { title: "Revenue", description: "$12,400" },
          children: ["badge-1"],
        },
        "badge-1": { type: "Badge", props: { text: "+8%", variant: "default" }, children: [] },
        "card-2": {
          type: "Card",
          props: { title: "Users", description: "3,210" },
          children: ["badge-2"],
        },
        "badge-2": { type: "Badge", props: { text: "+2%", variant: "secondary" }, children: [] },
        "card-3": {
          type: "Card",
          props: { title: "Churn", description: "1.4%" },
          children: ["badge-3"],
        },
        "badge-3": { type: "Badge", props: { text: "-0.2%", variant: "outline" }, children: [] },
      },
    }),
  },
  {
    label: "Alert",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["alert-info", "alert-success", "alert-warning", "alert-error"],
        },
        "alert-info": {
          type: "Alert",
          props: { title: "Info", message: "Your account is up to date.", type: "info" },
          children: [],
        },
        "alert-success": {
          type: "Alert",
          props: { title: "Success", message: "Changes saved successfully!", type: "success" },
          children: [],
        },
        "alert-warning": {
          type: "Alert",
          props: { title: "Warning", message: "Your trial expires in 3 days.", type: "warning" },
          children: [],
        },
        "alert-error": {
          type: "Alert",
          props: { title: "Error", message: "Failed to connect to the server.", type: "error" },
          children: [],
        },
      },
    }),
  },
  {
    label: "Badge",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "horizontal", gap: "sm", align: "center" },
          children: ["b1", "b2", "b3", "b4"],
        },
        "b1": { type: "Badge", props: { text: "Default", variant: "default" }, children: [] },
        "b2": { type: "Badge", props: { text: "Secondary", variant: "secondary" }, children: [] },
        "b3": { type: "Badge", props: { text: "Outline", variant: "outline" }, children: [] },
        "b4": { type: "Badge", props: { text: "Destructive", variant: "destructive" }, children: [] },
      },
    }),
  },
  {
    label: "Avatar",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "horizontal", gap: "lg", align: "center" },
          children: ["a-sm", "a-md", "a-lg"],
        },
        "a-sm": { type: "Avatar", props: { name: "Alice Park", size: "sm" }, children: [] },
        "a-md": { type: "Avatar", props: { name: "Bob Kim", size: "md" }, children: [] },
        "a-lg": { type: "Avatar", props: { name: "Carol Lee", size: "lg" }, children: [] },
      },
    }),
  },
  {
    label: "Progress",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["p1", "p2", "p3"],
        },
        "p1": { type: "Progress", props: { label: "Storage", value: 72, max: 100 }, children: [] },
        "p2": { type: "Progress", props: { label: "Upload", value: 45, max: 100 }, children: [] },
        "p3": { type: "Progress", props: { label: "Sync", value: 90, max: 100 }, children: [] },
      },
    }),
  },
  {
    label: "Skeleton",
    spec: s({
      root: "card-1",
      elements: {
        "card-1": {
          type: "Card",
          props: { title: "Loading..." },
          children: ["stack-1"],
        },
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "sm" },
          children: ["sk-avatar", "sk-line1", "sk-line2", "sk-btn"],
        },
        "sk-avatar": { type: "Skeleton", props: { width: 48, height: 48, rounded: true }, children: [] },
        "sk-line1": { type: "Skeleton", props: { width: "80%", height: 16 }, children: [] },
        "sk-line2": { type: "Skeleton", props: { width: "60%", height: 16 }, children: [] },
        "sk-btn": { type: "Skeleton", props: { width: 96, height: 32 }, children: [] },
      },
    }),
  },
  {
    label: "Spinner",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["sp-sm", "sp-md", "sp-lg"],
        },
        "sp-sm": { type: "Spinner", props: { size: "sm", label: "Small" }, children: [] },
        "sp-md": { type: "Spinner", props: { size: "md", label: "Medium" }, children: [] },
        "sp-lg": { type: "Spinner", props: { size: "lg", label: "Large" }, children: [] },
      },
    }),
  },
  {
    label: "Heading",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "sm" },
          children: ["h1", "h2", "h3", "lead", "body", "muted", "code"],
        },
        "h1": { type: "Heading", props: { text: "Heading 1", level: "h1" }, children: [] },
        "h2": { type: "Heading", props: { text: "Heading 2", level: "h2" }, children: [] },
        "h3": { type: "Heading", props: { text: "Heading 3", level: "h3" }, children: [] },
        "lead": { type: "Text", props: { text: "Lead paragraph text.", variant: "lead" }, children: [] },
        "body": { type: "Text", props: { text: "Body text — the default variant.", variant: "default" }, children: [] },
        "muted": { type: "Text", props: { text: "Muted helper text.", variant: "muted" }, children: [] },
        "code": { type: "Text", props: { text: "const x = 42;", variant: "code" }, children: [] },
      },
    }),
  },
  {
    label: "Separator",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["t1", "sep1", "t2", "sep2", "t3"],
        },
        "t1": { type: "Text", props: { text: "Section A" }, children: [] },
        "sep1": { type: "Separator", props: { orientation: "horizontal" }, children: [] },
        "t2": { type: "Text", props: { text: "Section B" }, children: [] },
        "sep2": { type: "Separator", props: { orientation: "horizontal" }, children: [] },
        "t3": { type: "Text", props: { text: "Section C" }, children: [] },
      },
    }),
  },
  {
    label: "Table",
    spec: s({
      root: "table-1",
      elements: {
        "table-1": {
          type: "Table",
          props: {
            caption: "Team Members",
            columns: ["Name", "Role", "Status"],
            rows: [
              ["Alice Park", "Engineer", "Active"],
              ["Bob Kim", "Designer", "Active"],
              ["Carol Lee", "PM", "Away"],
              ["Dan Choi", "QA", "Inactive"],
            ],
          },
          children: [],
        },
      },
    }),
  },
  {
    label: "Carousel",
    spec: s({
      root: "carousel-1",
      elements: {
        "carousel-1": {
          type: "Carousel",
          props: {
            items: [
              { title: "Feature 1", description: "Blazing fast performance with zero config." },
              { title: "Feature 2", description: "Accessible by default, compliant with WCAG." },
              { title: "Feature 3", description: "Beautiful UI built on shadcn/ui components." },
              { title: "Feature 4", description: "Type-safe JSON spec with Zod validation." },
            ],
          },
          children: [],
        },
      },
    }),
  },
  {
    label: "Tabs",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["tabs-1"],
        },
        "tabs-1": {
          type: "Tabs",
          props: {
            defaultValue: "overview",
            tabs: [
              { label: "Overview", value: "overview" },
              { label: "Analytics", value: "analytics" },
              { label: "Settings", value: "settings" },
            ],
          },
          children: ["content-1"],
        },
        "content-1": {
          type: "Card",
          props: { title: "Tab Content", description: "Content renders below the tab bar." },
          children: [],
        },
      },
    }),
  },
  {
    label: "Accordion",
    spec: s({
      root: "accordion-1",
      elements: {
        "accordion-1": {
          type: "Accordion",
          props: {
            type: "single",
            items: [
              { title: "What is json-render?", content: "A framework for rendering React UIs from a JSON spec." },
              { title: "Is it production ready?", content: "Yes — used in AI-generated UI workflows." },
              { title: "Which frameworks are supported?", content: "React, Vue, Svelte, Solid, React Native, and more." },
            ],
          },
          children: [],
        },
      },
    }),
  },
  {
    label: "Collapsible",
    spec: s({
      root: "col-1",
      elements: {
        "col-1": {
          type: "Collapsible",
          props: { title: "Advanced Options", defaultOpen: false },
          children: ["stack-1"],
        },
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "sm" },
          children: ["t1", "t2"],
        },
        "t1": { type: "Text", props: { text: "Option A: Enable experimental features.", variant: "muted" }, children: [] },
        "t2": { type: "Text", props: { text: "Option B: Use dark mode by default.", variant: "muted" }, children: [] },
      },
    }),
  },
  {
    label: "Tooltip",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "horizontal", gap: "lg", align: "center" },
          children: ["tt1", "tt2", "tt3"],
        },
        "tt1": { type: "Tooltip", props: { text: "Hover me", content: "This is a tooltip!" }, children: [] },
        "tt2": { type: "Tooltip", props: { text: "Keyboard shortcut", content: "⌘ + K" }, children: [] },
        "tt3": { type: "Tooltip", props: { text: "More info", content: "Additional context here." }, children: [] },
      },
    }),
  },
  {
    label: "Popover",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "horizontal", gap: "md", align: "center" },
          children: ["pop1", "pop2"],
        },
        "pop1": {
          type: "Popover",
          props: { trigger: "Open Info", content: "Click outside to dismiss this popover." },
          children: [],
        },
        "pop2": {
          type: "Popover",
          props: { trigger: "Help", content: "Need help? Check the documentation for more details." },
          children: [],
        },
      },
    }),
  },
  {
    label: "Dialog",
    spec: s({
      root: "dialog-1",
      state: { open: true },
      elements: {
        "dialog-1": {
          type: "Dialog",
          props: {
            title: "Confirm Delete",
            description: "This action cannot be undone. All data will be permanently removed.",
            openPath: "/open",
          },
          children: ["dlg-btn"],
        },
        "dlg-btn": { type: "Button", props: { label: "Delete", variant: "danger" }, children: [] },
      },
    }),
  },
  {
    label: "Drawer",
    spec: s({
      root: "drawer-1",
      state: { open: true },
      elements: {
        "drawer-1": {
          type: "Drawer",
          props: {
            title: "Edit Profile",
            description: "Update your profile information below.",
            openPath: "/open",
          },
          children: ["form-1"],
        },
        "form-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["input-name", "input-email", "btn-save"],
        },
        "input-name": { type: "Input", props: { label: "Name", name: "name", placeholder: "Jane Doe" }, children: [] },
        "input-email": { type: "Input", props: { label: "Email", name: "email", type: "email", placeholder: "jane@example.com" }, children: [] },
        "btn-save": { type: "Button", props: { label: "Save Changes" }, children: [] },
      },
    }),
  },
  {
    label: "DropdownMenu",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "horizontal", gap: "md" },
          children: ["dd1"],
        },
        "dd1": {
          type: "DropdownMenu",
          props: {
            label: "Actions",
            items: [
              { label: "Edit", value: "edit" },
              { label: "Duplicate", value: "duplicate" },
              { label: "Archive", value: "archive" },
              { label: "Delete", value: "delete" },
            ],
          },
          children: [],
        },
      },
    }),
  },
  {
    label: "Button",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "horizontal", gap: "sm", align: "center" },
          children: ["btn-primary", "btn-secondary", "btn-danger", "btn-disabled"],
        },
        "btn-primary": { type: "Button", props: { label: "Primary", variant: "primary" }, children: [] },
        "btn-secondary": { type: "Button", props: { label: "Secondary", variant: "secondary" }, children: [] },
        "btn-danger": { type: "Button", props: { label: "Danger", variant: "danger" }, children: [] },
        "btn-disabled": { type: "Button", props: { label: "Disabled", disabled: true }, children: [] },
      },
    }),
  },
  {
    label: "ButtonGroup",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["bg1"],
        },
        "bg1": {
          type: "ButtonGroup",
          props: {
            selected: "day",
            buttons: [
              { label: "Day", value: "day" },
              { label: "Week", value: "week" },
              { label: "Month", value: "month" },
            ],
          },
          children: [],
        },
      },
    }),
  },
  {
    label: "Toggle",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "horizontal", gap: "sm", align: "center" },
          children: ["t1", "t2", "t3"],
        },
        "t1": { type: "Toggle", props: { label: "Bold", variant: "default" }, children: [] },
        "t2": { type: "Toggle", props: { label: "Italic", variant: "outline" }, children: [] },
        "t3": { type: "Toggle", props: { label: "Underline", pressed: true }, children: [] },
      },
    }),
  },
  {
    label: "ToggleGroup",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["tg1"],
        },
        "tg1": {
          type: "ToggleGroup",
          props: {
            type: "single",
            value: "center",
            items: [
              { label: "Left", value: "left" },
              { label: "Center", value: "center" },
              { label: "Right", value: "right" },
            ],
          },
          children: [],
        },
      },
    }),
  },
  {
    label: "Input",
    spec: s({
      root: "card-1",
      elements: {
        "card-1": {
          type: "Card",
          props: { title: "Contact Form" },
          children: ["form-1"],
        },
        "form-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["inp-name", "inp-email", "inp-textarea", "btn-submit"],
        },
        "inp-name": { type: "Input", props: { label: "Full Name", name: "name", placeholder: "Jane Doe" }, children: [] },
        "inp-email": { type: "Input", props: { label: "Email", name: "email", type: "email", placeholder: "you@example.com" }, children: [] },
        "inp-textarea": { type: "Textarea", props: { label: "Message", name: "message", placeholder: "Write your message...", rows: 4 }, children: [] },
        "btn-submit": { type: "Button", props: { label: "Send Message" }, children: [] },
      },
    }),
  },
  {
    label: "Select",
    spec: s({
      root: "card-1",
      elements: {
        "card-1": {
          type: "Card",
          props: { title: "Preferences" },
          children: ["form-1"],
        },
        "form-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["sel-lang", "sel-tz", "btn-save"],
        },
        "sel-lang": {
          type: "Select",
          props: {
            label: "Language",
            name: "language",
            placeholder: "Select language",
            options: ["English", "Korean", "Japanese", "French", "Spanish"],
          },
          children: [],
        },
        "sel-tz": {
          type: "Select",
          props: {
            label: "Timezone",
            name: "timezone",
            placeholder: "Select timezone",
            options: ["UTC", "Asia/Seoul", "America/New_York", "Europe/London"],
          },
          children: [],
        },
        "btn-save": { type: "Button", props: { label: "Save" }, children: [] },
      },
    }),
  },
  {
    label: "Checkbox",
    spec: s({
      root: "card-1",
      elements: {
        "card-1": {
          type: "Card",
          props: { title: "Notifications" },
          children: ["stack-1"],
        },
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "sm" },
          children: ["cb1", "cb2", "cb3", "cb4"],
        },
        "cb1": { type: "Checkbox", props: { label: "Email notifications", name: "email", checked: true }, children: [] },
        "cb2": { type: "Checkbox", props: { label: "Push notifications", name: "push", checked: false }, children: [] },
        "cb3": { type: "Checkbox", props: { label: "Weekly digest", name: "digest", checked: true }, children: [] },
        "cb4": { type: "Checkbox", props: { label: "Marketing emails", name: "marketing", checked: false }, children: [] },
      },
    }),
  },
  {
    label: "Radio",
    spec: s({
      root: "card-1",
      elements: {
        "card-1": {
          type: "Card",
          props: { title: "Plan Selection" },
          children: ["stack-1"],
        },
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["radio-1", "btn-1"],
        },
        "radio-1": {
          type: "Radio",
          props: {
            label: "Choose a plan",
            name: "plan",
            value: "pro",
            options: ["Free", "Pro", "Enterprise"],
          },
          children: [],
        },
        "btn-1": { type: "Button", props: { label: "Continue" }, children: [] },
      },
    }),
  },
  {
    label: "Switch",
    spec: s({
      root: "card-1",
      elements: {
        "card-1": {
          type: "Card",
          props: { title: "Settings" },
          children: ["stack-1"],
        },
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["sw1", "sw2", "sw3"],
        },
        "sw1": { type: "Switch", props: { label: "Dark Mode", name: "dark", checked: false }, children: [] },
        "sw2": { type: "Switch", props: { label: "Auto-save", name: "autosave", checked: true }, children: [] },
        "sw3": { type: "Switch", props: { label: "Telemetry", name: "telemetry", checked: false }, children: [] },
      },
    }),
  },
  {
    label: "Slider",
    spec: s({
      root: "card-1",
      elements: {
        "card-1": {
          type: "Card",
          props: { title: "Audio Settings" },
          children: ["stack-1"],
        },
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "lg" },
          children: ["sl1", "sl2", "sl3"],
        },
        "sl1": { type: "Slider", props: { label: "Volume", min: 0, max: 100, step: 1, value: 75 }, children: [] },
        "sl2": { type: "Slider", props: { label: "Bass", min: -10, max: 10, step: 1, value: 2 }, children: [] },
        "sl3": { type: "Slider", props: { label: "Treble", min: -10, max: 10, step: 1, value: -1 }, children: [] },
      },
    }),
  },
  {
    label: "Link",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "sm" },
          children: ["lnk1", "lnk2", "lnk3"],
        },
        "lnk1": { type: "Link", props: { label: "Documentation", href: "#" }, children: [] },
        "lnk2": { type: "Link", props: { label: "GitHub Repository", href: "#" }, children: [] },
        "lnk3": { type: "Link", props: { label: "Report an Issue", href: "#" }, children: [] },
      },
    }),
  },
  {
    label: "Pagination",
    spec: s({
      root: "stack-1",
      elements: {
        "stack-1": {
          type: "Stack",
          props: { direction: "vertical", gap: "md", align: "center" },
          children: ["pg1"],
        },
        "pg1": { type: "Pagination", props: { totalPages: 10, page: 3 }, children: [] },
      },
    }),
  },
];
