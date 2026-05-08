<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
<!-- SPECKIT END -->

<!-- mde-preset:start -->
This project uses the mde preset.

Before any action that creates, modifies, or removes files, agents MUST consult:

- .specify/presets/mde/RESOLUTION.md
- .specify/presets/mde/QUESTION_POLICY.md
- .specify/presets/mde/IMPACT_ANALYSIS.md
- .specify/presets/mde/commands/
- .specify/presets/mde/templates/constitution-template-mde-addendum.md
- .specify/memory/constitution.md (Principle X — Preset Authority)

The constitution-template-addendum holds the mde principles (including Principle X). It is the source of truth even if the actual constitution has not yet been authored via /speckit-constitution.

Do not read from .specify/presets/mde/docs/ — that folder is human reference only.
The preset's commands/ folder governs slash-command behavior; the /speckit.mde.* wrappers delegate to it.
<!-- mde-preset:end -->
