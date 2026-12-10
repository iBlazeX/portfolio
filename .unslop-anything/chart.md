# Accepted unslop exceptions (anti-slop polish pass)

Baseline 58 findings -> 4 accepted exceptions.

1. globals.css:111 text-glow-cyan - boot-splash title only (the one theatrical
   signature moment). Softened to 38% alpha.
2. game-menu.tsx:114 - active main-menu item's accent text-glow. Persona
   selection energy is the site's core identity; glow only on the active row.
3. hud-footer.tsx:30 - "Online" status dot. Meaningful availability indicator
   with a text label, not decoration.
4. pill.tsx:43 - StatusPill dot ("Open to internships"). Meaningful status with
   a label; pulse honors motion-reduce.

All arbitrary tracking-[N em] utilities removed; poster headlines keep uppercase
(identity) without letter-spacing; decorative glows/dots removed.
