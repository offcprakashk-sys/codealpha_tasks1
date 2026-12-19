# Project memory

## Product intent & audience

- Personal developer portfolio for "Prakash K." — developer, creative thinker, lifelong learner.
- Audience: recruiters, collaborators, hackathon/club contacts. Must read as premium and professional, not a student template.
- Nine sections: Home (hero with real photo), About, Skills, Projects, Achievements, Leadership (Rotaract), Certifications, Contact, Footer.
- Featured content: "Smart IV Drips / Digital Case-Taking" project; National-Level Hackathon 4th Prize; Rotaract Club of PSNACET (office bearer, multimedia posting).
- Deployment target: GitHub Pages (main branch, root folder); README documents setup and update flow.

## Brand personality & voice

- Confident, warm, professional-first. Section headings are aspirational taglines: "Curious Mind. Practical Builder.", "Ideas Into Impact.", "Let's Build Something Meaningful."
- Personal narrative emphasizes CS, programming, web dev, creative problem-solving, continuous learning.

## Visual design & UX direction

- Palette: near-black #090909 bg, dark charcoal #151515 secondary, red #FF3030 primary accent, orange #FF7A1A secondary accent, text #F5F5F5, muted #AAAAAA.
- Signature motif: red→orange gradients (glowing portrait border, contact section background, ambient drifting glow).
- Hero: two-column — animated name reveal + intro + CTAs ("Explore My Work", "Get In Touch") left; real profile photo right in premium rounded frame with glow, floating animation, orbiting ring, floating coding/creative icons. Photo stacks below intro on mobile.
- Portrait asset expected at `assets/profile.webp`; must never be replaced with stock/AI imagery. Current file was corrupted/unreadable — user must re-upload; site shows broken image until then.
- Scroll-reveal fade-ups via Intersection Observer; smooth scrolling; hover lifts on buttons, glowing borders on cards, animated social icons, nav link underline/color transitions.
- Sticky nav: PK logo, transparent → blur on scroll, active-section highlight, responsive mobile menu, links open external sites in new tabs.
- Accessibility/perf: respect `prefers-reduced-motion`, semantic HTML, optimized image loading, avoid animation overload and extra colors/decoration.
- Rounded cards, subtle borders, soft glows, modern typography, consistent spacing.

## Decisions, constraints & rationale

- Built with Vite + React (user allowed React for maintainability), Tailwind, lucide-react icons; no extra UI/icon packages.
- Modules imported via `@/` alias; global tooling/design instructions live in `.bolt/prompt` and are followed there.
- All personal content centralized in one editable data file (commented) so the user can update projects, achievements, posters, links without touching components.
- Missing/empty links (GitHub repo, live demo, certificate image, event name/year) render as neat editable placeholders — never invented URLs or broken links.
- Social links (Email, GitHub, LinkedIn, Instagram) + reserved slots for future additions; all open in new tabs.
- Build verified passing.

## Open questions & assumptions

- Profile photo needs re-upload: supplied `assets/profile.webp` was corrupted; verify the replacement renders correctly (crop keeps face fully visible).
- Awaiting real values: project repo/live-demo URLs, certificate image, hackathon event name/year, Rotaract posters/gallery images, extra certifications.
- Additional social media links to be added later into reserved editable slots.
- Confirm GitHub Pages base-path config if deploying under a repo subpath (asset/icon paths).