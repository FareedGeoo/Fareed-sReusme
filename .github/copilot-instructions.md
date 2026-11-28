# Build a Premium Interactive Portfolio — Fareed George

Act as a senior creative frontend developer, UI/UX designer, motion designer, and technical architect.

Your task is to design and build a complete, production-ready personal portfolio website for **Fareed George**, a Senior Front-End Developer based in Cairo, Egypt.

This must not look like a generic developer portfolio template. It should feel like a carefully art-directed, highly interactive digital experience inspired by the visual creativity, typography, layout composition, and animation style of this reference:

**Design inspiration:**  
https://www.behance.net/gallery/204327437/Stefano-Bartoletti-Portfolio

Use the reference as creative inspiration, NOT as something to copy. Develop an original visual identity, layout, interactions, and component system.

The final website should communicate professional experience, technical credibility, creativity, and attention to detail while remaining easy for recruiters and potential employers to navigate.

---

# 1. Core project requirements

Build a complete portfolio with:

- React
- TypeScript
- Vite
- SCSS / Sass
- Framer Motion
- GSAP with ScrollTrigger
- Lucide React icons
- React Router for project case-study pages

Use modern React practices, reusable components, clean architecture, and strongly typed interfaces.

Use GSAP only where it provides meaningful scroll-based or timeline animations. Use Framer Motion for component transitions, interactive states, and page transitions.

Avoid unnecessary dependencies.

Do not use Three.js unless you can demonstrate a genuine design benefit and keep performance acceptable.

The website must be:

- Fully responsive.
- Accessible.
- SEO-friendly.
- Optimized for performance.
- Ready for deployment.
- Easy to maintain and extend.

Do not stop after creating a visual mockup. Implement the actual functioning website.

# 2. Creative direction

The website should have a distinctive editorial and experimental design.

Take inspiration from the reference's:

- Large expressive typography.
- Strong visual hierarchy.
- Unconventional layouts.
- Full-screen sections.
- Creative transitions.
- Scroll-based storytelling.
- Interactive project presentations.
- Layered compositions.
- Carefully controlled whitespace.
- Dynamic visual elements.

However, maintain professional clarity.

A recruiter should be able to find my experience, technical skills, projects, CV, and contact information without struggling through animations.

The overall experience should feel like a combination of:

- A creative developer portfolio.
- An editorial digital magazine.
- A professional interactive résumé.
- A modern digital product showcase.

Avoid generic gradients, excessive glassmorphism, repetitive cards, and standard template layouts.

Use purposeful decorative details such as grids, lines, typography, oversized numbers, subtle textures, and abstract geometric elements.

# 3. Four complete visual themes

One of the most important features is a theme switcher with four distinct visual identities.

All four themes must use the same content and website structure but have genuinely different visual presentations.

The themes must be implemented through a centralized design-token system using CSS variables or SCSS variables.

## Theme 1 — Midnight Cobalt

Default theme.

- Background: #171923
- Primary accent: #526BFF
- Main text: #F0EEE8
- Secondary text: #A9B2C8

Visual direction:

- Premium dark editorial aesthetic.
- Electric blue highlights.
- Clean geometric details.
- Strong contrast.
- Contemporary technology feel.
- Refined, sophisticated interactions.

## Theme 2 — Modern Earth

- Background: #182A25
- Primary accent: #B9D6A4
- Main text: #F3F0E8
- Secondary accent: #D2A16D

Visual direction:

- Natural, elegant, and calm.
- Forest-green surfaces.
- Sage highlights.
- Warm ivory typography.
- Copper decorative details.
- Organic shapes and subtle textures.

## Theme 3 — Creative Digital

- Background: #20202B
- Primary accent: #B7A0FF
- Main text: #F5F1FA
- Secondary accent: #FF977D

Visual direction:

- Playful, artistic, and expressive.
- Lavender and coral contrast.
- Experimental typography.
- Dynamic shapes.
- More energetic visual compositions.

## Theme 4 — Neo Brutalist

- Background: #111827
- Primary accent: #D4FF36
- Main text: #EDEDE7
- Secondary text: #777B83

Visual direction:

- Bold and unconventional.
- Acid-lime highlights.
- Strong borders.
- Oversized typography.
- Asymmetrical compositions.
- Strong graphic design language.

## Theme switcher behavior

Build a polished, easily discoverable theme switcher.

Requirements:

1. Allow switching between all four themes instantly.
2. No page reload.
3. Persist the selected theme using localStorage.
4. Use Midnight Cobalt as the initial theme.
5. Update all visual tokens, including backgrounds, text, buttons, cards, borders, decorative elements, hover states, and interactive components.
6. Add a clear visual indication of the active theme.
7. Include smooth but subtle transitions when changing themes.
8. Ensure all themes remain readable and accessible.
9. Make the switcher work on desktop and mobile.
10. Do not create four separate websites. Maintain one shared component system.

The theme switcher should feel like a deliberate design feature, not a generic settings dropdown.

# 4. Animation and interaction direction

Animation intensity: HIGH.

Create an immersive experience with meaningful interactions and advanced motion design.

Use:

- GSAP ScrollTrigger for scroll-based storytelling.
- Framer Motion for entrance animations and transitions.
- Smooth section transitions.
- Staggered text reveals.
- Image reveal animations.
- Project hover interactions.
- Animated navigation indicators.
- Scroll progress indicator.
- Interactive buttons.
- Subtle parallax effects.
- Carefully timed page transitions.

Potential interactions:

### Hero section

- Large typography reveal.
- Animated text entrance.
- Dynamic decorative elements.
- Subtle mouse-following visual element on desktop.
- Smooth entrance into the next section.

### About section

- Staggered content reveal.
- Animated numbers or visual indicators.
- Dynamic layout transitions.

### Projects section

- Interactive project previews.
- Image or mockup reveal on hover.
- Animated project titles.
- Smooth transitions into case studies.

### Navigation

- Fixed or intelligently sticky navigation.
- Animated active-section indicator.
- Smooth scrolling.
- Mobile navigation menu with animated opening and closing.

### Global motion rules

- Avoid animation overload.
- Do not sacrifice readability for animation.
- Avoid excessive cursor effects.
- Ensure animations work on touch devices.
- Respect `prefers-reduced-motion`.
- Disable or simplify expensive animations on smaller devices.
- Avoid layout shifts during animation.
- Ensure the website remains usable if JavaScript animations fail.

High animation intensity should mean high-quality motion design, not constant movement.

# 5. Website architecture and sections

Build the following complete website structure.

## A. Navigation

Create a refined navigation system containing:

- Home
- About
- Work
- Experience
- Skills
- Contact

Include:

- Theme switcher.
- Download CV action.
- Mobile navigation.
- Active section indication.

The navigation should remain accessible while scrolling.

## B. Hero section

Main heading:

**Fareed George**

Professional title:

**Senior Front-End Developer**

Main statement:

"I turn complex ideas into meaningful digital experiences."

Supporting description:

"I'm a Senior Front-End Developer with 6+ years of experience building responsive web applications, enterprise interfaces, and user-focused digital experiences.

I specialize in React, JavaScript, TypeScript, and modern UI development, combining engineering knowledge with a strong eye for design, usability, and accessibility."

Primary CTA:

Explore My Work

Secondary CTA:

Download My CV

Location and availability:

Cairo, Egypt · Open to Remote & On-site Opportunities

Design requirements:

- Make the hero visually memorable.
- Use large expressive typography.
- Create an original composition inspired by the reference.
- Use animated decorative elements.
- Make the professional title immediately understandable.
- Ensure the main CTA is visible without excessive scrolling.

Do not invent a profile photograph. Use an abstract graphic composition or typographic treatment unless an actual portrait is supplied.

## C. About section

Section title:

**Engineering meets creativity.**

Content:

"I've spent the past six years working across freelance projects, digital agencies, and enterprise environments, building interfaces for educational platforms, government applications, and business systems.

My experience has taught me how to work with both modern frontend technologies and established applications, translating complex requirements into responsive, maintainable, and user-friendly interfaces.

I enjoy the intersection of UI engineering and user experience — creating interfaces that are not only visually engaging but also accessible, practical, and reliable.

I'm continuously developing my expertise in React and TypeScript while expanding my approach to modern frontend architecture."

Include a visually engaging experience summary.

Do not invent achievements, statistics, awards, or client numbers.

## D. Selected work

Present four project categories.

Use visually distinctive project layouts rather than four identical cards.

Every project should have a dedicated case-study route.

### Project 1 — EduWave K12

Category: Educational Technology  
Role: Senior UI Developer  
Technologies:

- HTML
- CSS
- SCSS / Sass
- JavaScript
- jQuery
- Bootstrap
- ASP.NET WebForms environment

Description:

"Working on EduWave K12, an established educational platform, improving its user interface, responsiveness, customization, and accessibility."

My contributions:

- Developed and maintained responsive interface layouts.
- Worked with existing WebForms-based application structures.
- Implemented teacher accessibility features.
- Designed and implemented a voice-command interface.
- Worked on customizable themes, colors, and font sizes.
- Investigated and implemented Bootstrap compatibility and migration changes.

Case-study structure:

1. Project overview.
2. Development environment.
3. Challenges.
4. My responsibilities.
5. Accessibility features.
6. Voice-command interface.
7. UI customization.
8. Relevant screenshots or visual demonstrations.

Do not fabricate screenshots or claim ownership of the entire EduWave product.

### Project 2 — Government Digital Applications

Category: Government / Digital Services  
Role: Front-End Developer

Technologies:

- React
- TypeScript
- JavaScript
- Vite
- SCSS
- Bootstrap

Description:

"Contributed to government-focused digital applications, building frontend interfaces for structured workflows and service-oriented platforms."

My contributions:

- Developed frontend interfaces using React.
- Worked with TypeScript and modern frontend tooling.
- Built responsive UI components.
- Worked within existing project structures and development processes.
- Contributed to applications related to government digital services, including a Marshall Islands passport issuance project.

Case-study structure:

1. Project overview.
2. Technologies.
3. My role.
4. UI implementation.
5. Development challenges.
6. Screenshots and interface details.

Respect confidentiality. Do not expose private government data, restricted interfaces, personal information, or internal system details.

### Project 3 — Inventory Management System

Category: Business Application  
Role: Front-End Developer

Technologies:

- Vue.js
- JavaScript
- HTML
- CSS
- SCSS

Description:

"Worked on a stock management application, contributing to frontend interfaces designed to support inventory-related workflows."

Case-study structure:

1. Project overview.
2. Technologies.
3. My responsibilities.
4. Interface design and implementation.
5. Relevant screenshots.

Do not invent specific functionality that has not been confirmed.

### Project 4 — Additional Projects

Category: Selected Front-End Work

Use this section as a flexible area for additional freelance or personal projects.

Do not invent projects, names, screenshots, clients, or technologies.

Create a reusable project data structure so I can add projects later without changing the main components.

For unavailable project information, use a clear placeholder that is easy to replace.

## E. Professional experience

Create a visually interesting timeline or editorial experience layout.

### ITG
Senior UI Developer  
2024–2026

Worked on EduWave K12, focusing on frontend development, responsive interfaces, UI customization, accessibility, and voice-command interaction.

Technologies:

HTML, CSS, SCSS, JavaScript, jQuery, Bootstrap.

### GET Group Holdings Ltd
Front-End Developer  
November 2021 – November 2024

Worked on multiple frontend applications, including Vue-based inventory management and React-based government digital projects.

Technologies:

React, TypeScript, JavaScript, Vue.js, Vite, SCSS, Bootstrap, Jenkins, Git, Jest.

### Logic Designs
Front-End Developer  
May 2019 – November 2021

Developed responsive frontend templates and websites for portfolio, e-commerce, and e-learning projects.

Technologies:

HTML, CSS, JavaScript, jQuery, Bootstrap.

### Freelance
UI/UX & Front-End Developer  
January 2019 – Present

Worked on responsive websites and frontend interfaces for small businesses, with attention to usability, responsive layouts, and SEO-friendly implementation.

Technologies:

HTML, CSS, Bootstrap, JavaScript.

Do not invent employment achievements or numerical performance improvements.

Make dates and descriptions easy to edit from centralized content data.

## F. Technical skills

Organize skills into clear visual groups.

### Front-End Development

- React.js
- JavaScript
- TypeScript
- Vue.js
- HTML5
- CSS3

### UI Engineering

- SCSS / Sass
- Bootstrap
- Responsive Design
- Component Development
- CSS Architecture
- UI Customization

### Development Tools

- Vite
- Git
- GitHub
- Jenkins
- npm

### Testing and Quality

- Jest
- Test-Driven Development
- Accessibility
- Cross-Browser Compatibility
- Responsive Testing

Only display technologies that are genuinely part of my experience.

Do not invent proficiency levels or percentage-based skill indicators.

Make the skills section visually engaging through typography, layout, and interactive elements instead of generic progress bars.

## G. Contact section

Main heading:

**Have an idea? Let's build something meaningful.**

Supporting text:

"I'm open to new opportunities, interesting collaborations, and challenging frontend projects."

Contact information:

Email: fareedgeoo@gmail.com

GitHub: https://github.com/FareedGeoo

Location: Cairo, Egypt

Availability: Open to new opportunities.

Include:

- Email CTA.
- GitHub link.
- LinkedIn placeholder only if needed, clearly marked as requiring configuration.
- Download CV.
- A polished footer.

Do not invent a LinkedIn URL.

# 6. CV functionality

Create a dedicated Download CV button.

Requirements:

- Use a local PDF asset.
- Configure its location through a centralized constant.
- Provide a sensible fallback if the PDF has not yet been supplied.
- Do not generate a fake CV.
- Make it easy to replace the CV file later.

# 7. Project case-study pages

Each featured project should have its own route.

Suggested routes:

- `/projects/eduwave`
- `/projects/government-applications`
- `/projects/inventory-management`
- `/projects/additional-work`

Each case study should include:

- Project title.
- Category.
- Role.
- Technologies.
- Overview.
- Responsibilities.
- Challenges.
- Visual presentation.
- Back-to-projects navigation.
- Previous / next project navigation where appropriate.

Use a shared reusable case-study layout driven by typed project data.

If screenshots are unavailable, create elegant abstract mockup placeholders clearly marked for replacement.

Never fabricate real product screenshots or present fictional interfaces as actual work.

# 8. Responsive design

The website must be carefully designed for:

- Large desktop screens.
- Standard desktop screens.
- Tablets.
- Mobile phones.

Mobile design must be intentionally designed, not simply scaled down.

Requirements:

- No horizontal overflow.
- Readable typography.
- Touch-friendly controls.
- Appropriate spacing.
- Mobile navigation.
- Responsive project presentations.
- Optimized animations.
- Responsive case-study pages.
- Theme switcher accessible on mobile.

Test layouts at common widths, including 375px, 768px, 1024px, and 1440px.

# 9. Accessibility

Accessibility is a major part of my professional identity.

Follow WCAG 2.2 AA principles where practical.

Implement:

- Semantic HTML.
- Correct heading hierarchy.
- Keyboard navigation.
- Visible focus indicators.
- Accessible buttons and links.
- Appropriate ARIA labels.
- Sufficient contrast across all four themes.
- Screen-reader-friendly navigation.
- Reduced-motion support.
- Accessible theme switching.
- Accessible mobile navigation.
- Descriptive image alternative text.

Do not rely on color alone to communicate important information.

All interactive elements must be usable with a keyboard.

# 10. SEO and social sharing

Implement technical SEO.

Requirements:

- Unique page titles.
- Meta descriptions.
- Canonical URL configuration.
- Open Graph metadata.
- Twitter card metadata.
- Semantic page structure.
- Descriptive URLs.
- Proper heading hierarchy.
- Sitemap.xml.
- robots.txt.
- Favicon configuration.
- Appropriate structured data using Schema.org Person and WebSite where applicable.

Use configurable production-domain values.

Do not invent a domain. Use a clearly marked configuration placeholder until the real domain is known.

Ensure project routes can be crawled and shared correctly.

# 11. Performance and quality

Optimize for real-world performance.

Requirements:

- Lazy-load project images where appropriate.
- Optimize image formats and dimensions.
- Avoid unnecessarily large dependencies.
- Avoid excessive DOM nodes.
- Minimize layout shifts.
- Use animation cleanup correctly.
- Kill GSAP ScrollTrigger instances when components unmount.
- Prevent animation memory leaks.
- Avoid unnecessary React re-renders.
- Use code splitting where appropriate.
- Provide loading and error states when necessary.

Aim for strong Lighthouse scores in:

- Performance.
- Accessibility.
- Best Practices.
- SEO.

Do not sacrifice accessibility or usability just to achieve a high performance score.

# 12. Code architecture

Use a clean and maintainable project structure.

Suggested structure:

```text
src/
├── assets/
│   ├── images/
│   ├── icons/
│   └── documents/
├── components/
│   ├── common/
│   ├── navigation/
│   ├── layout/
│   ├── animations/
│   ├── projects/
│   └── theme/
├── sections/
│   ├── Hero/
│   ├── About/
│   ├── Projects/
│   ├── Experience/
│   ├── Skills/
│   └── Contact/
├── pages/
│   ├── Home/
│   ├── ProjectDetails/
│   └── NotFound/
├── data/
│   ├── projects.ts
│   ├── experience.ts
│   └── skills.ts
├── hooks/
├── styles/
│   ├── abstracts/
│   ├── base/
│   ├── components/
│   ├── themes/
│   └── main.scss
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

You may improve the structure if there is a clear architectural benefit.

Use:

- Strong TypeScript types.
- Reusable components.
- Centralized content data.
- Centralized theme configuration.
- Consistent naming.
- Reusable animation utilities.
- Clean SCSS architecture.

Avoid putting all website content and styling in one giant component.

# 13. Content and configuration

Keep editable information centralized.

Create a configuration file for:

- Name.
- Professional title.
- Email.
- Location.
- GitHub URL.
- LinkedIn URL, initially empty.
- CV path.
- Website domain.
- Availability status.
- Social links.

Keep projects, experience, and skills in separate typed data files.

This will make future content updates straightforward.

# 14. Development workflow

Before implementation:

1. Inspect the existing repository.
2. Identify the current framework and installed dependencies.
3. Review the existing file structure.
4. Preserve existing useful code.
5. Identify missing assets and content.
6. Propose the implementation plan.

Then implement the complete website.

Work in logical phases:

**Phase 1:** Project setup, architecture, global styles, and theme system.

**Phase 2:** Navigation, hero, and main homepage sections.

**Phase 3:** Project presentation and individual case-study pages.

**Phase 4:** GSAP and Framer Motion animations.

**Phase 5:** Responsive optimization and accessibility.

**Phase 6:** SEO, performance, testing, and deployment preparation.

Do not stop after each phase to request approval. Continue through the full implementation unless a genuinely blocking issue requires my input.

When information or assets are missing, use clear placeholders and document exactly what needs to be supplied.

Do not invent professional facts to fill gaps.

# 15. Testing and deployment readiness

Before declaring the project complete:

- Run the production build.
- Run TypeScript checks.
- Run available linting.
- Resolve all build errors.
- Check all routes.
- Test all four themes.
- Test theme persistence.
- Test mobile navigation.
- Test keyboard accessibility.
- Test reduced-motion behavior.
- Check responsive layouts.
- Check project navigation.
- Verify external links.
- Verify the CV fallback.
- Check browser console errors.

Prepare deployment configuration suitable for common static hosting providers such as Vercel or Netlify.

Configure SPA route fallback behavior so refreshing a project route does not return a 404.

Include a comprehensive README with:

- Installation instructions.
- Development commands.
- Build commands.
- Project structure.
- Theme system explanation.
- Content editing instructions.
- How to add a new project.
- How to replace the CV.
- How to configure the production domain.
- Deployment instructions.

# 16. Final creative expectations

The finished result should feel:

- Distinctive.
- Premium.
- Creative.
- Technically impressive.
- Professional.
- Responsive.
- Accessible.
- Fast.
- Cohesive.

The most important design objective is to create a portfolio that makes a recruiter think:

"This developer understands frontend engineering, but also understands how to create exceptional user experiences."

Do not settle for a generic portfolio template.

Prioritize visual quality, meaningful interactions, clean implementation, and professional credibility.

**Final instruction:** Build the complete working portfolio, not just a plan or prototype. Make reasonable design decisions independently, document any missing assets or information, and ensure the final result is ready for me to review and deploy.

## Overrides (these win over anything above)
- Ignore section 14 (workflow) and the "do not stop" instruction. Work on ONE phase per request, run `npm run build` and `npx tsc --noEmit`, fix errors, then stop and summarize.
- Do not use Three.js.
- Smooth scrolling: use CSS `scroll-behavior: smooth` (disabled under prefers-reduced-motion). Do not add Lenis.
- Contrast: Midnight Cobalt accent #526BFF and Neo Brutalist secondary text #777B83 fail AA for small text. Use them only for large text, borders, and decoration. Define a lighter `--color-accent-text` / `--color-text-muted` token per theme (>= 4.5:1) for small text and links.
- SEO: this is a Vite SPA. Use react-helmet-async for per-route title/meta, and add static prerendering for all routes at build time so OG tags work per project page.
- Fonts: self-host via @fontsource (no Google CDN). Display: TODO_PICK. Text: TODO_PICK.
- Missing content must use the literal marker `TODO_REPLACE` so it is searchable. Never invent content.