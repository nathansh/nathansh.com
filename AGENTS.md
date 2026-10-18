# AGENTS.md

## Writing copy for this site

This is the voice guide for every visible string on nathansh.com: hero, process, timeline, experience, work, contact, and meta descriptions. It came out of a long tone pass before launch. Read it before you write or change any copy.

### Audience

Readers are increasingly technical: engineering leads, CTOs, and technical PMs, some of them screening candidates with Claude. They know the vocabulary and judge fluency by it. Many are in Europe. Write for someone deciding whether this person can lead frontend work in an agent-driven team.

### What the site is saying

Deep frontend engineering experience, multiplied by modern agentic engineering. Agents take on the rote, repetitive implementation, and the engineer moves up to architecture, planning, verification, and review. The site describes that practice as it is and shows it being done. It is not arguing a case.

### How to write

- **Treat notes as raw material.** When Nathan gives phrasing, work out the idea behind it and write the best line for the reader. Don't paste his words in, and don't swap a word for a label. "Think like a CTO" became "the engineer becomes its technical leadership", and later the idea was carried by the structure of the process itself.
- **Show it. Don't claim it.** Job-title shortcuts ("like a CTO"), self-assessments ("operates on an executive level"), and lines that announce importance ("become the core of the job") read as protesting too much. Let structure and specifics make the point.
- **Pitch it at the level of practice and judgement.** Naming CLAUDE.md, worktrees, subagents, or MCP in prose is like boasting that every CSS rule ends in a semicolon. Tool names belong in the Stack chips and timeline pills. Prose covers what the practice achieves.
- **Lean into industry language.** Use feature definition, bounds of scope, acceptance criteria, spec-driven engineering, implementation plan, technical architecture, headless, decoupled, incremental migration, and pre-sales. Plain-language paraphrase like "what the feature is" reads as reductive to this audience.
- **Avoid reductive phrasing.** "Choosing the stack" undersells architecture. "Product UI" undersells product frontends.
- **Keep it plain and concrete.** No airy, fluffy, or bro-ish phrasing, no idioms like "fair game", and no literary flourish. A little wit is fine when it's a specific, recognisable detail, like "far too many 1px spacer.gifs" or "one IE6 hack at a time".
- **Don't emphasise smallness.** Small PRs and small pieces were a pre-agentic virtue, and agentic work may trend the other way. Talk about reviewability and quality, not size. Use "lean" to mean few dependencies.
- **Use "I" sparingly.** Prefer constructions without a subject ("Owned frontend architecture…") or third-person practice ("The engineer directs…"). One "I" in a section heading or a key line is fine.
- **Keep a section's arc whole.** When you fix one line, reread its neighbours so the fix doesn't repeat or contradict them. Rewrite the whole section from scratch when patches start piling up.

### Mechanics

- **Oxford comma, always**: "TypeScript, React, and Vue". No exceptions.
- **British spelling** for a European audience: -ise, colour, non-profit, licence. Use 24-hour times.
- **Colons** introduce a list or an elaboration, which is the house rhythm. Avoid em dashes.
- **Bold** goes on the substance of a line: the list, the practice, or the payoff. Never bold scene-setting.
- Write "Internet" capitalised in the Web 1.0 entry, as it was written at the time.

### Section patterns

- **Hero lede.** Who, where, what, and in which languages, then the agentic multiplier: "connecting deep engineering experience with the multiplier of modern agentic engineering."
- **How I work.** Five phases of agentic engineering: Spec, Plan, Build, Verify, and Review. Each is one or two sentences describing the phase as best practice, with the bold on what the phase delivers. Spec defines acceptance criteria, Verify validates against them, and Review traces back to the spec.
- **Timeline.** Two short sentences per era. The first gives the feel of that moment on the web ("The early days of Netscape and a visual web, when the Internet was young."). The second says what Nathan did in it, ideally with one detail people who were there will recognise. The last entry ("The biggest shift since Netscape") deliberately echoes the first.
- **Timeline pills.** See "Tech pills" below.

### Tech pills

These are the chips under each timeline entry and on the work cards. They are the place for tool names, so prose doesn't need them.

**What makes the cut**

- Keep what defined the era or the work. Drop anything minor, generic, or interchangeable. Removed so far: Perl, Framesets, Typekit, Gravity Forms, Coda, Advanced Custom Fields, Composer, DigitalOcean, jQuery UI, GitHub, Flexbox, FitText, and Pattern Lab.
- Use the plainest name people used at the time: "GIFs", not "Animated GIFs". Don't list both a thing and its near-duplicate ("Frames", not "Frames" and "Framesets").
- If a tool is mentioned in the entry's prose, it should usually appear as a pill too.
- Don't repeat a pill that defined an earlier entry unless it's still central to this one. React keeps React, but Lodash and Karma stay in Mid 2010s.

**Order: group like with like, in this sequence**

1. **The entry's headline technology and its own stack**, together. WordPress, then PHP, MySQL, phpMyAdmin, WP-CLI, and WP REST API. Other CMSs like Drupal sit right after. Other examples: Flash, ActionScript, and SWFObject; React, Redux, React Router, and Create React App; Storybook, design tokens, Radix UI, and Chromatic; TypeScript, Next.js, and Node.
2. **Markup and language**: HTML, HTML5, JavaScript, and ES6.
3. **Style**: preprocessors (Sass, Less, Stylus), then their frameworks and grids (Compass, Susy, Bootstrap, 960 Grid), then methods and resets (BEM, normalize.css, CSS reset), then techniques (media queries, sprites, @font-face), then tooling (Autoprefixer).
4. **JavaScript libraries and frameworks**: jQuery, Harvey.js, Angular, Ember, Handlebars, React, Vue, Nuxt, and SwiftUI.
5. **Data and utilities**: GraphQL, Apollo Client, Supabase, Prisma, Zod, TanStack Query, Lodash, Underscore, and Moment.js.
6. **Testing**: Karma, Jasmine, Mocha, Jest, Testing Library, Cypress, Vitest, Playwright, and BrowserStack.
7. **Build and tooling**: task runners (Grunt, Gulp), package managers (Bower, Yarn, pnpm), bundlers (Browserify, Webpack, Vite), compilers (Babel), monorepo tooling (Lerna, Nx), linting (ESLint, Prettier), dev servers (Browsersync), editors (Dreamweaver, BBEdit, TextMate), and CI (GitHub Actions).
8. **Version control**: newer before older, so Git before SVN.
9. **Servers and delivery**: Apache, cPanel, MAMP, Vercel, AWS S3, and FTP. These go last because they're plumbing.
10. **Design and assets**: Atomic design, Sketch, Figma, and icon sets (Font Awesome, IcoMoon).

Skip any group an entry doesn't have. Within a group, put the most important item first. In very early entries, lead with what a page was made of and put delivery last: HTML, GIFs, Image maps, Frames, FTP.

The Stack section uses its own fixed groups (Agentic, Languages, Frameworks, Data, Style, Design, Planning, Ship, Legacy) in `app/components/Containers/Tools/toolsData.ts`. Timeline pills use the ordering above.

### Before and after

| Before | After |
| --- | --- |
| I do the thinking, they do the typing, and I own the result | connecting deep engineering experience with the multiplier of modern agentic engineering |
| what the user sees, what is out of scope, how we will know it works | feature definition, bounds of scope, and acceptance criteria |
| Tests are cheap now. | Verification is what makes agent-written code trustworthy. … Agents make tests cheap to write, so coverage goes well past what a deadline used to allow. |
| in parallel worktrees and subagents | Agents take on the rote implementation: the boilerplate and repetitive code engineers used to type and retype. |
| Pull requests small enough to review properly | Pull requests are built for confident review |
| Built my first websites by hand: tables for layout, spacer gifs for spacing. | The early days of Netscape and a visual web, when the Internet was young. Pages built by hand: tables for layout and far too many 1px spacer.gifs. |
