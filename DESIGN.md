# Smaller Agency — active design language

**Version:** 2026-09-14  
**Status:** approved direction  
**Authority:** the 2026 Smaller Agency website concept and the supplied Smaller Agency wordmark  
**Use:** Smaller-owned websites, proposals, scopes, reports, capabilities decks, case studies, diagnostics, playbooks, social content and internal templates

This system replaces the previous Anybody + Instrument Sans + electric-blue document system and the earlier coral/script system. Do not mix those systems into new Smaller work unless reproducing an archived artifact.

---

## 1. The idea

**Serious brand work.**

Smaller is a Toronto brand, identity and packaging studio. The work is rigorous. The studio model is direct. The design language should make both points without looking corporate, precious or over-produced.

It should feel:

- editorial rather than templated;
- exact without becoming sterile;
- confident without agency chest-beating;
- playful in the choices, not in added decoration;
- expensive in judgement, not in overhead.

The system lives in the contrast between a highly expressive serif and a very clear geometric sans. One brings taste and humanity. The other brings force, utility and commercial clarity.

---

## 2. Logo

The supplied Smaller Agency wordmark is the only authoritative logo. Never rebuild it with live type.

### Rules

- Use the black logo on Paper, Powder, Acid or white.
- Use the paper/white logo on Ink, Indigo, Indigo Deep, Olive, Cherry or Green.
- Keep clear space equal to the height of the lowercase **s** on every side.
- Minimum width: 96 px digital or 25 mm print.
- Prefer upper-left or lower-left placement, anchored to the grid.
- Use the logo once per surface or view.

### Never

- retype, redraw, stretch, condense or rotate it;
- place it in a holding shape;
- add a rule directly above it;
- use it in the header and again as an oversized footer decoration in the same view;
- recolour individual letters or add effects.

---

## 3. Colour

The palette is broad enough to create rhythm, but every surface still needs one dominant condition.

### Core palette

| Token | Hex | Job |
|---|---:|---|
| `ink` | `#080909` | Primary text, dark fields, rules and high-contrast actions |
| `white` | `#FBFBF7` | Clean image stages, reversed text and occasional quiet fields |
| `chalk` / `paper` | `#F2EFE4` | Default light reading and portfolio ground; replaces the warm beige |
| `indigo` | `#404885` | Primary brand colour and editorial emphasis |
| `indigo-deep` | `#171B54` | Immersive hero and section fields |
| `powder` | `#B8C7EB` | Quiet contrast and supporting fields |
| `acid` / Citron | `#E2FF08` | Action, proof and the concentrated colour at the edge of Chalk/Citron |

### Supporting fields

| Token | Hex | Job |
|---|---:|---|
| `olive` | `#8F9103` | Culture, beverage and secondary chapter field |
| `orange` | `#EF3D00` | High-energy work, warning or project-led chapter field |
| `cherry` | `#290506` | Rich dark field for food, hospitality and project-led proof |
| `green` | `#073D25` | Deep supporting field for beverage and environmental work |
| `rule` | `#C4B8AB` | Quiet structural divider on Paper |
| `mute` | `#666058` | Secondary copy and metadata on light fields |

### Colour behaviour

1. **Chalk + Ink** is the default reading condition.
2. **Indigo Deep + white** is the primary immersive condition.
3. **Acid is a signal.** Use it for action, proof, selection or a decisive phrase. It should not decorate every page.
4. Olive, Orange, Cherry and Green create chapters or let client work lead. Use one at a time.
5. White on Paper can look accidental. If a light panel needs to stand out, use Acid, Indigo, an image or a clearly structured rule system instead.
6. Flat Chalk is the light default. On a digital feature, **Chalk/Citron** lets Citron gather at one edge and fade into Chalk. Keep the reading area predominantly Chalk. Do not repeat the gradient across consecutive sections or put it behind colour-critical client imagery. Flat fields remain the document default; reserve the Indigo gradient for large digital features.
7. Client work keeps its own colour. Do not force every project through a Smaller colour wash.

### Accessible pairings

- Ink on Paper, White, Powder or Acid.
- White on Ink, Indigo Deep, Indigo, Olive, Cherry or Green.
- Acid on Indigo Deep, Ink or Green for large display type and markers.
- Use Ink, not Indigo, for long reading on light backgrounds.

---

## 4. Typography

Typography is the identity. It must be loaded correctly, spaced optically and tested at the final size.

### Instrument Serif — editorial display

Use Regular and Italic for:

- hero statements;
- section openings;
- article titles and pull quotes;
- expressive project names;
- the human or provocative half of a paired headline.

Recommended settings:

| Use | Size | Leading | Tracking |
|---|---:|---:|---:|
| Web hero | `clamp(5.5rem, 10vw, 12rem)` | `0.74–0.82` | `-0.045em` |
| Web H1 | `clamp(4.5rem, 8vw, 9rem)` | `0.78–0.86` | `-0.04em` |
| Web H2 | `clamp(3.2rem, 6vw, 7rem)` | `0.82–0.92` | `-0.035em` |
| Print cover | `58–76 pt` | `0.78–0.86` | `-0.035em` |
| Print section | `34–50 pt` | `0.84–0.92` | `-0.025em` |

Use italic for editorial emphasis when the text stays the same colour. A colour change within a display heading uses Objectivity Bold instead.

### Objectivity — force, body and utility

Use Objectivity Regular, Medium and Bold for:

- bold display lines;
- body copy;
- captions, folios and metadata;
- navigation and buttons;
- tables and practical information;
- large proof numbers.

Recommended settings:

| Use | Weight | Leading | Tracking |
|---|---:|---:|---:|
| Sans display | Bold | `0.78–0.90` | `-0.065em` to `-0.08em` |
| Body | Regular | `1.45–1.58` | `-0.01em` to `0` |
| Lead/deck | Regular | `1.35–1.48` | `-0.012em` |
| Utility | Medium/Bold | `1.3–1.4` | `0.07em–0.11em` |
| Large number | Bold | `0.70–0.78` | `-0.075em` |

### Pairing logic

The strongest Smaller headlines use the two families as a conversation:

```text
Instrument Serif, White:  Serious
Objectivity Bold, Citron:  BRAND WORK.
```

Do not apply this recipe to every page. A single-family headline is often the more confident choice. The contrast must support meaning, not prove that two fonts were installed.

**Colour-break rule — web and print.** When part of a display headline changes colour, that phrase switches to **Objectivity Bold (700), upright**. The setup can stay Instrument Serif. The accent should read as display type, never as a subtitle or a coloured serif italic. Example: “More of the budget” in white Instrument Serif; “REACHES THE WORK.” in Citron Objectivity Bold.

Across the website, set the second font in a paired display heading in uppercase. Keep the original words in the source and apply caps visually. Give the accent its own line, with enough clearance for serif descenders; size it to the column and break between words. Leave single-face headings, body emphasis and client artwork as they are. Start around `1.02` leading and `-0.045em` tracking for the bold line, then fit optically. On a narrow column, size to the measure or wrap at whole words. Do not squeeze the type to preserve a desktop break. This rule applies to display headings, not body emphasis, utility labels or type inside client artwork.

### Type safeguards

- Never allow a word to break mid-word.
- Disable automatic hyphenation on display type.
- Do not condense, scale or transform type to force a fit.
- Edit the copy or reduce the responsive size before compromising the letterforms.
- Keep display lines optically separated. Tight is good; collision is not.
- Keep body measures around 55–75 characters.
- Avoid widows and accidental one-word final lines when they damage the shape.
- Test critical typography at 320, 390, 768, 1024 and 1440 px, plus the final print size.
- Both fonts must be embedded or packaged with final documents. A fallback render is not final.

---

## 5. Layout

The layout is an edited wall of arguments and proof. It is not a component library filled with identical cards.

### Core principles

- Give each page or section one dominant idea.
- Alternate **argument** and **proof**: claim, work, explanation, evidence.
- Use large type and real project imagery as the graphic devices.
- Build asymmetry on a clear grid. Do not build accidental overlap.
- Let some images fill the frame; show tall packaging and documents in full when cropping would hide the work.
- Empty space creates pace, but it must feel measured rather than unfinished.
- Change composition between desktop, tablet and mobile. Never squeeze the desktop arrangement into a narrow viewport.

### Digital tokens

```css
:root {
  --ink: #080909;
  --white: #fbfbf7;
  --chalk: #f2efe4;
  --paper: var(--chalk);
  --indigo: #404885;
  --indigo-deep: #171b54;
  --powder: #b8c7eb;
  --acid: #e2ff08;
  --paper-citron: radial-gradient(ellipse at 99% 13%, var(--acid) 0%, #ecf88b 12%, var(--paper) 45%);
  --olive: #8f9103;
  --orange: #ef3d00;
  --cherry: #290506;
  --green: #073d25;

  --font-serif: "Instrument Serif", Georgia, serif;
  --font-sans: "Objectivity", "Helvetica Neue", Arial, sans-serif;

  --pad: clamp(1.25rem, 4.2vw, 5rem);
  --section-y: clamp(6.5rem, 10vw, 11.5rem);
  --measure: 42rem;
}
```

### Preferred structures

**Editorial split**

```text
[ expressive claim 5/12 ]  [ explanation or proof 7/12 ]
```

**Work feature**

```text
[ project story 5/12 ]      [ dominant image 7/12 ]
[ scope + action ]          [ secondary proof only if needed ]
```

**Reading page**

```text
[ sticky short context 4/12 ]  [ article measure 8/12 ]
```

**Document cover**

```text
[ logo ]                          [ document / date ]

[ one decisive headline ]
[ optional serif/sans contrast ]

[ prepared for ]                  [ Smaller / Toronto ]
```

### Avoid

- rounded SaaS cards, pills, soft shadows or glass effects;
- tilted “creative agency” tiles;
- three identical cards simply because three fit;
- decorative lines, doodles or squiggles;
- a white rectangle floating on Paper without a structural reason;
- stacked image collages that obscure the work;
- repeated labels above every heading;
- duplicated logos;
- fixed-height text boxes that create clipping or awkward gaps.

---

## 6. Structural devices

### Rules

Rules explain relationships. They are not decoration.

- Primary: 1 px/pt in current text colour.
- Secondary: 0.5–1 px/pt in `rule` or 30–45% white on dark fields.
- Use a rule to start a table, separate a caption or define a chapter.
- Do not place a rule directly against a large number, logo or headline. Give it enough breathing room to read as structure.

### Labels

Small uppercase Objectivity may identify a real category, status, chapter, date or source.

Good:

- `FIELD NOTE / PACKAGING`
- `61 PAGES / CHALLENGER BRANDS`
- `507 KING STREET E / TORONTO`

Avoid labels that merely narrate the layout, such as `OUR APPROACH`, `THE SOLUTION` or `A THING WE HAVE BEEN THINKING ABOUT`.

### Proof numbers

Large numbers use Objectivity Bold. Pair the number with one short label, optically centred on both axes.

- Prefer an Acid or Indigo field when the proof needs emphasis.
- Do not place a small white card on Paper; it reads like an export error.
- Keep enough inner padding that the number has room to breathe.
- Never invent a metric to improve the composition.

### Actions

- Square corners.
- Minimum digital target: 44 × 44 px.
- Objectivity Medium/Bold utility type.
- Use a simple arrow only when it clarifies direction: `↗` external, `↓` down, `↘` download.
- Name what happens: `View the case study`, `Download the playbook`, `Start a project`.

---

## 7. Imagery

Real work carries the colour and credibility of the system.

### Use

- finished packaging, identity systems, retail environments and live campaign work;
- a mix of wide context, clear hero product and close detail;
- full-bleed images for marquee proof;
- contained image stages for tall packages, books and document covers;
- project-specific backgrounds when they help explain the system.

### Cropping

- Crop boldly only when the principal object remains clear.
- Use `object-fit: contain` for tall packaging, books, posters and work where the full composition matters.
- Use `object-fit: cover` for environmental photography and immersive feature moments.
- Art-direct mobile crops rather than accepting accidental truncation.
- Remove seams, stray horizontal lines, low-resolution video and export artifacts before use.

### Never

- substitute a competitor or related brand for the actual client;
- use generic agency stock photography as proof;
- put every available image in a gallery at the bottom;
- colour-shift project work to manufacture motion;
- overlap images simply to signal “creative.”

---

## 8. Motion and interaction

Motion reveals scope or helps orientation. It is never the idea by itself.

### Approved

- one restrained hero entrance;
- image swaps that show a real system or range;
- subtle scale on hover;
- short caption or rule reveals;
- horizontal filmstrips for genuine sequences;
- clear progress in long tools.

### Avoid

- scroll-jacking;
- perpetual movement without a content reason;
- colour filters changing on scroll;
- several competing effects in one viewport;
- animation that delays the headline or leaves blank space;
- low-resolution video used where a still is stronger.

Always preserve the complete experience with `prefers-reduced-motion`.

---

## 9. Voice

The writing should sound like someone who has made the work, defended it and watched it hit the shelf.

### Tone

- direct, observant and lightly playful;
- commercially literate;
- human enough to use contractions;
- confident without sounding inflated;
- specific about the brand, object, constraint and consequence.

### Write this way

- Lead with the point.
- Use short paragraphs and concrete verbs: make, name, fix, package, launch, choose, sell.
- Name the real tension: the pack disappears, the category asks too much, the system will not scale.
- Let one memorable line do the work instead of stacking slogans.
- Use humour when Noah would actually say it across a table.
- End with a clear next move.

### Avoid AI tells

- three parallel claims in identical sentence shapes;
- repeated “not just X, but Y” constructions;
- em dashes in every paragraph;
- abstract stacks like “strategy, culture, storytelling and impact”;
- generic agency language: bold ideas, meaningful connections, at the intersection of;
- fortune-cookie closers;
- copy that explains how clever it is;
- a factual eyebrow above every headline;
- overusing the brand line until it becomes wallpaper.

Read it aloud. If Noah would not say it to a founder, rewrite it.

---

## 10. Smaller documents

All Smaller-owned PDFs, proposals, reports, playbooks and decks use this system.

### Default print condition

- US Letter unless another format is requested.
- Paper background with Ink text.
- 0.58–0.65 in outer margins.
- Instrument Serif for main arguments.
- Objectivity for body, utility, tables, proof and decisive display lines.
- One argument per page or spread.
- One full Indigo Deep, Indigo, Olive or Acid field at a meaningful chapter change.
- Use client imagery whenever it is real proof.

### Cover

- Logo upper-left.
- Document type/date upper-right.
- One large title, usually two to five lines.
- Use the serif/sans pairing only when the contrast adds meaning. Any colour break within a display title uses upright Objectivity Bold.
- Prepared-for information sits low and quiet.
- Do not put a decorative rule against the logo.

### Content pages

- Claim first, then the minimum explanation required.
- Keep body copy to 55–75 characters per line.
- Use open space and alignment before adding containers.
- Use a flat colour field for a decision, assumption, proof or next action.
- If a page feels crowded, edit before shrinking type.

### Tables and scopes

- Objectivity throughout.
- Open tables with strong horizontal rules and restrained vertical rules.
- Align numbers, currencies, dates and labels precisely.
- Lead with the client-useful category: workstream, commercial job, owner, timing, investment or decision.
- Separate professional fees from media, production, apps and pass-through costs.

### Playbooks and thinking

- Use editorial covers with one strong promise.
- Structure the sequence as an argument, not a list of inspirational cards.
- Give frameworks a real order and show how to use them.
- Cite outside evidence; distinguish fact, interpretation and opinion.
- No email gate is required when the purpose is to demonstrate useful thinking.

---

## 11. Social and carousels

- Default master: 1080 × 1350 px, 4:5.
- Keep essential content at least 72 px from each edge.
- The cover must work at thumbnail size.
- One idea per card, one argument per sequence.
- Alternate serif-led claims, sans-led conclusions, real work and quiet evidence pages.
- Use the palette to pace the story; do not repeat the same layout in five colours.
- Keep the logo once, usually on the cover or closer.
- Review at approximately 270 × 338 px before release.

---

## 12. Social sharing

Every major page and case study needs its own 1200 × 630 px Open Graph image.

- Use real project imagery for case studies.
- Use Indigo Deep, Paper and Acid for Smaller-owned pages.
- Keep the logo to one clear appearance.
- Use one short title and generous safe margins.
- Do not recreate the whole webpage in miniature.
- Check the card at small preview size.

---

## 13. Accessibility and production

- Meet WCAG AA for body copy and controls.
- Provide visible keyboard focus.
- Use useful alt text; decorative images use empty alt text.
- Do not rely on colour alone for meaning.
- Respect reduced motion.
- Include intrinsic image dimensions and responsive formats on the web.
- Embed fonts in PDFs and package them with editable source when licensing allows.
- Test print exports at 100% and digital layouts at 320, 390, 768, 1024 and 1440 px.
- Check browser zoom at 200% for clipping and lost content.

---

## 14. Release check

- [ ] Correct supplied logo, used once per surface?
- [ ] Instrument Serif and Objectivity loaded and embedded?
- [ ] Palette matches the tokens in this file? Flat Chalk is the default; Citron stays at the edge on feature gradients.
- [ ] One dominant visual idea per page or section?
- [ ] Display type has no collisions, clipping, mid-word breaks or accidental orphans?
- [ ] Coloured phrases in display headings use upright Objectivity Bold?
- [ ] Body copy is comfortably readable?
- [ ] White panels on Paper have a real reason to exist?
- [ ] Tall work is shown in full when cropping would hide the design?
- [ ] Real proof replaces filler imagery and generic claims?
- [ ] Copy sounds like a person and names the actual issue?
- [ ] Mobile composition was designed, not compressed?
- [ ] Final exports were reviewed at actual size?

---

## 15. Canonical assets

- Logo: the supplied Smaller Agency SVG wordmark.
- Instrument Serif Regular and Italic: use the licensed files in the active Smaller asset library.
- Objectivity Regular, Medium and Bold: use the licensed files in the active Smaller asset library.
- Current digital reference: the approved 2026 Smaller Agency website concept.



## 16. Thinking library refinement — 2 December 2026

The Thinking page uses a quieter editorial scale within the same brand. A single serif masthead leads into one photographic feature, followed by readable article entries. Section navigation and topic filters do the organising. Indigo groups playbooks; Powder gives the newsletter a clear home; Acid marks the latest Brief. Avoid duplicate covers, decorative text tiles and oversized introductions between sections.

This refinement is scoped to the Thinking index. See [Thinking page maintenance](docs/thinking-page.md) for its content structure and update process.
