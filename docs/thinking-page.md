# Thinking page

Updated 2 December 2026. This is an editorial library within the existing Smaller site.

The hierarchy is: a short masthead and section navigation; latest Challenger Brief and earlier issues; articles with topic filters; two playbooks; three diagnostics; newsletter signup.

The page uses the shared fonts, wordmark and Chalk palette in `style.css`. Its layout and type scale are scoped in `css/thinking.css`. It intentionally does not load the older `pages.css` or `challenger-brief.css` layouts. The larger, paired headline treatment on other pages is unchanged.

## Adding content

- Update the latest issue's title, deck, date, issue number, photograph, source credit, article link and PDF link together in `.brief-feature`. Use real source photography and keep the subject visible at all breakpoints.
- Move the outgoing issue to `.brief-recent`; the full archive stays at `challenger-brief.html`. Keep the two most recent previous issues on this page.
- Earlier issue-specific build scripts outside this repository target the old `.brief-promo` layout. Do not run those scripts to regenerate this page. Update the existing feature in place, preserving its layout, photo and separate signup section.
- Add articles as semantic `.note` entries with `data-topics`. Available topics are `canada`, `packaging`, `culture` and `planning`; multiple values are space separated. Only use `canada` for articles with substantive Canadian content.
- The all-articles count is derived by JavaScript. All articles remain visible and usable when JavaScript is disabled; filters appear only after enhancement.
- Keep the collection metadata, item list and sitemap modification date aligned with the visible content.
- Preserve the newsletter action, consent fields, privacy link and status announcements. Test submission states with intercepted requests; never send test subscribers to the live endpoint.

## Visual direction

Chalk is the reading ground. Indigo groups the playbooks; Powder groups the signup. Acid identifies the current Brief. Instrument Serif carries titles, while Objectivity handles navigation and reading copy. Section headings are quieter than the masthead. Avoid duplicated PDF covers, decorative text posters and full-screen section introductions.

Review desktop and narrow mobile layouts, topic filtering, keyboard focus, no-JavaScript content, local links and newsletter success/failure states before publishing.
