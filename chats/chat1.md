# Brand Landing Page

_Started 2026-05-13 10:19 UTC_

---

## User

i pasted a 81 lines write up about the brand and it's story can you create a landing page for my brand

## Assistant

_[tool: update_todos]_

I have everything I need from the brief — it's wonderfully detailed. I'll build the full landing page as an interactive single-page prototype with working tabs, FAQ accordion, and a couple of Tweaks for the accent and headline serif.

A few small decisions I'm making:
- **Product mockups**: I'll build real HTML/CSS mockups of the Hearthpad UI for each feature tab (not placeholder screenshots) so it actually feels like a real product.
- **Client logos**: invented neutral wordmarks (greyscale) — clearly fictional studios/agencies so we're not borrowing real brands.
- **Avatars**: initial-based, warm tones.
- **Tweaks**: accent color (sienna / teal / sage), serif on/off for headlines.

_[tool: copy_starter_component]_

_[tool: write_file]_

_[tool: write_file]_

Now the main app file with all sections and the Tweaks panel.

_[tool: write_file]_

_[tool: read_file]_

## Assistant

_[tool: grep]_

_[tool: grep]_

Good — `TweaksPanel` takes `title`. `TweakSection` takes `label`. Let me fix the wrong prop and remove the duplicate unused component.

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

Now let me verify it loads.

_[tool: done]_

_[tool: fork_verifier_agent]_

Built — full Hearthpad landing page with all 10 sections from your brief.

**What's in there**
- Editorial type system: DM Serif Display headlines (with italic emphasis on the punchlines), DM Sans body, DM Mono for eyebrows/labels
- Warm parchment palette exactly as specified, with the burnt sienna pulling its weight on CTAs only
- Real Hearthpad UI mockups (not screenshot placeholders) for the hero and all 4 feature tabs — proposals with live-activity panel, projects with timeline + task list, invoices with auto-nudge banner, and a white-labelled client portal view
- Working interactions: sticky nav with scroll state, tabbed features, FAQ accordion, monthly/yearly pricing toggle, newsletter form
- Self-deprecating copy throughout ("we'll be sad but we'll respect it", "it takes 90 seconds", invented client names so no real brands are borrowed)

**Tweaks** (toggle from the toolbar): swap the accent between sienna / deep teal / sage / plum, turn serif headlines off, hide the hero sticky note.

If you want, I can next: add scroll-triggered reveal animations, design a dark "espresso" mode, or build out one of the secondary pages (Pricing detail, Templates gallery, a Blog post).

