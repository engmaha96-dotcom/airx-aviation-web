# AirX Aviation visual system

## Surface and audience

The homepage and its three service pages help Bangladeshi travelers choose holiday tourism, visa and ticketing, or medical-care coordination, then contact AirX Aviation directly.

## Visual language

- Keep page backgrounds white and use soft ash surfaces and borders to separate content without adding visual weight.
- Use `#1E2022` for primary text, muted ash for supporting copy, and `#10B981` / `#25D366` for prominent travel and WhatsApp actions. Use dark green text on bright green controls for readable contrast; reserve soft gold for small travel cues.
- Use a system sans-serif stack with Bengali-capable fallbacks. Preserve generous line-height and readable text measures.
- Use the existing lowercase, relative image paths in `assets/`; keep imagery purposeful and avoid external icon or animation dependencies.

## Composition and behavior

- Keep the header compact with direct service navigation, a language switch, and a WhatsApp action. Collapse navigation into a native disclosure on narrow screens.
- Lead with a concise travel-coordination proposition, service badge, one existing travel image, and a visible contact action.
- Present the three service pillars as the homepage's main navigation content; each links to its own page and prefilled WhatsApp inquiry.
- Close with a WhatsApp-first contact panel and Dhaka office details.
- Use only subtle CSS motion, and disable it for users who prefer reduced motion. Keep focus states visible and avoid horizontal overflow at mobile widths.
