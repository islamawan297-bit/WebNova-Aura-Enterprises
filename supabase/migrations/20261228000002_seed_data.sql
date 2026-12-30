-- WebNova Aura Enterprises — Initial Seed Data
-- Run after 20261228000001_initial_schema.sql

insert into public.site_settings (
  site_key,
  site_name,
  tagline,
  contact_email,
  contact_phone,
  contact_location,
  social_links
)
values (
  'primary',
  'WebNova Aura Enterprises',
  'Transforming Ideas Into Powerful Digital Experiences.',
  'demo@example.com',
  '+92 300 0000000 (DEMO)',
  'Sample location — Pakistan (DEMO)',
  '{"github": "", "linkedin": "", "x": ""}'::jsonb
)
on conflict (site_key) do nothing;

insert into public.page_content (page_slug, hero_eyebrow, hero_title, hero_subtitle, body_sections, is_published)
values
  (
    'home',
    'WebNova Aura Enterprises',
    'Transforming Ideas Into Powerful Digital Experiences.',
    'We design and engineer fast, accessible, and conversion-ready websites for ambitious businesses. Every interface is built on modern Next.js and TypeScript architecture with precision visual craft.',
    '{"ctaPrimary": "Get a Quote", "ctaSecondary": "Explore Our Work"}'::jsonb,
    true
  ),
  (
    'about',
    'About The Agency',
    'Engineering Focused Digital Craft at WebNova Aura Enterprises',
    'We combine modern frontend architecture with intentional dark-mode visual design to help organizations present their work with clarity and confidence.',
    '{"missionTitle": "Purpose-Built Websites Without Unnecessary Complexity", "approachTitle": "Design and Code Working as One System"}'::jsonb,
    true
  ),
  (
    'services',
    'Our Services',
    'Focused Web Engineering Capabilities',
    'Each engagement is scoped around clear deliverables, responsive precision, and maintainable modern code.',
    '{}'::jsonb,
    true
  ),
  (
    'portfolio',
    'Portfolio Concepts',
    'Demonstration Concepts & UI Architecture',
    'The projects below are fictional demonstration concepts created to showcase layout structure, visual hierarchy, and frontend engineering standards.',
    '{}'::jsonb,
    true
  ),
  (
    'process',
    'Our Process',
    'From Discovery to Verified Delivery',
    'Every engagement follows a clear, six-stage workflow so you always know what is being built, reviewed, and verified.',
    '{}'::jsonb,
    true
  ),
  (
    'contact',
    'Contact',
    'Let’s Discuss Your Next Web Project',
    'Use the enquiry form below to outline your goals, or review the demonstration contact details alongside it.',
    '{}'::jsonb,
    true
  )
on conflict (page_slug) do nothing;

insert into public.services (slug, title, short_description, description, icon_key, deliverables, cta_label, cta_href, sort_order, is_published)
values
  (
    'business-website',
    'Business Website Development',
    'Multi-page corporate platforms engineered for clarity, speed, and credibility.',
    'Custom-designed business websites structured around your brand positioning, service architecture, and lead generation goals. Built with modern Next.js and TypeScript for reliable performance across every screen size.',
    'building',
    '["Responsive multi-page architecture", "Technical SEO & structured metadata", "Accessible UI & clean component system", "Fast page loads & asset optimization"]'::jsonb,
    'Request Business Quote',
    '/contact?service=business-website',
    1,
    true
  ),
  (
    'landing-page',
    'Landing Page Development',
    'Focused, high-clarity campaign and product pages built to convert attention into action.',
    'Conversion-oriented landing pages with clear visual hierarchy, persuasive section flow, and frictionless calls to action. Ideal for product launches, service campaigns, and targeted lead capture.',
    'rocket',
    '["Conversion-focused section hierarchy", "Mobile-first responsive layout", "Validated lead capture forms", "Performance-tuned interactive UI"]'::jsonb,
    'Plan a Landing Page',
    '/contact?service=landing-page',
    2,
    true
  ),
  (
    'ecommerce-website',
    'E-commerce Website Development',
    'Modern digital storefronts designed for smooth browsing, clear product discovery, and trust.',
    'Scalable e-commerce web experiences featuring intuitive catalog filtering, structured product detail pages, and streamlined checkout flows designed to reduce friction on both mobile and desktop.',
    'shopping-bag',
    '["Product catalog & category filtering UI", "Responsive product detail layouts", "Cart & checkout experience architecture", "SEO-ready product page structure"]'::jsonb,
    'Discuss Storefront',
    '/contact?service=ecommerce-website',
    3,
    true
  ),
  (
    'redesign-maintenance',
    'Website Redesign & Maintenance',
    'Modernizing legacy interfaces and keeping production web applications fast, secure, and current.',
    'Comprehensive visual and technical upgrades for existing websites that feel outdated or slow, paired with structured ongoing maintenance for UI refinements, dependency updates, and stability checks.',
    'refresh',
    '["UI/UX audit & visual modernization", "Accessibility & responsive remediation", "Core performance & code cleanup", "Ongoing updates & technical support"]'::jsonb,
    'Upgrade Existing Site',
    '/contact?service=redesign-maintenance',
    4,
    true
  )
on conflict (slug) do nothing;

insert into public.portfolio_projects (slug, title, category, badge_label, summary, highlights, tech_stack, mockup_variant, sort_order, is_published)
values
  (
    'real-estate-concept',
    'Real Estate Website Concept',
    'Property & Architecture Showcase',
    'Demo Concept — Not a Client Project',
    'A conceptual luxury property discovery platform featuring structured neighborhood filtering, architectural specification cards, and private viewing enquiry flows.',
    '["Interactive property search & filter layout", "High-contrast dark gallery presentation", "Structured floorplan & specification blocks"]'::jsonb,
    '["Next.js", "TypeScript", "Tailwind CSS", "App Router"]'::jsonb,
    'real-estate',
    1,
    true
  ),
  (
    'ecommerce-concept',
    'E-commerce Website Concept',
    'Direct-to-Consumer Storefront',
    'Demo Concept — Not a Client Project',
    'A conceptual modern hardware and lifestyle storefront built around clean product comparison, variant selection states, and a distraction-free slide-over bag experience.',
    '["Category & attribute filter bar", "Editorial product showcase grid", "Streamlined cart summary interface"]'::jsonb,
    '["Next.js", "React", "TypeScript", "Tailwind CSS"]'::jsonb,
    'ecommerce',
    2,
    true
  ),
  (
    'business-agency-concept',
    'Business Agency Website Concept',
    'B2B Consulting & Digital Studio',
    'Demo Concept — Not a Client Project',
    'A conceptual corporate consulting presence designed to communicate complex technical capabilities through modular service matrices, case study structures, and clear enquiry paths.',
    '["Executive-grade dark visual system", "Modular capability & process breakdown", "Accessible multi-step contact flow"]'::jsonb,
    '["Next.js", "TypeScript", "Tailwind CSS", "Accessible UI"]'::jsonb,
    'agency',
    3,
    true
  )
on conflict (slug) do nothing;

insert into public.faqs (question, answer, sort_order, is_published)
values
  (
    'What does a typical project timeline look like?',
    'Timelines depend on scope and complexity. A focused landing page typically takes 1 to 2 weeks, a multi-page business website takes 3 to 5 weeks, and larger e-commerce or custom web applications are scoped by milestone during Planning.',
    1,
    true
  ),
  (
    'How are design and development revisions handled?',
    'Structured review checkpoints are built into the Planning, Design, and Testing stages. Gathering consolidated feedback at each milestone keeps iterations focused and prevents late-stage rework.',
    2,
    true
  ),
  (
    'Do we need to provide all text and imagery upfront?',
    'Having core brand copy and assets early helps speed up layout decisions, though we also define clear content slots during Planning so you know exactly what headlines, descriptions, and media are needed for each section.',
    3,
    true
  ),
  (
    'Is ongoing maintenance available after launch?',
    'Yes. Through our Website Redesign & Maintenance service, we support routine dependency updates, UI enhancements, accessibility checks, and performance monitoring as your site evolves.',
    4,
    true
  ),
  (
    'How are project quotations structured?',
    'Every quotation is tailored to your actual deliverables—page count, custom interactive components, integrations, and timeline—so you receive a transparent scope breakdown with no hidden extras.',
    5,
    true
  );

insert into public.seo_settings (page_slug, meta_title, meta_description, og_title, og_description, no_index)
values
  ('home', 'WebNova Aura Enterprises | Transforming Ideas Into Powerful Digital Experiences', 'WebNova Aura Enterprises crafts high-performance business websites, landing pages, and e-commerce platforms with Next.js, TypeScript, and modern UI engineering.', 'WebNova Aura Enterprises | Modern Web Design & Development Agency', 'Transforming ideas into powerful digital experiences with modern Next.js architecture.', false),
  ('about', 'About | WebNova Aura Enterprises', 'Learn about WebNova Aura Enterprises mission, engineering philosophy, and core values.', 'About | WebNova Aura Enterprises', 'Modern web design and full-stack engineering focused on clarity and accessibility.', false),
  ('services', 'Services | WebNova Aura Enterprises', 'Explore web development services: Business Website Development, Landing Pages, E-commerce, and Redesign & Maintenance.', 'Services | WebNova Aura Enterprises', 'Structured web development services tailored for clarity and speed.', false),
  ('portfolio', 'Portfolio | WebNova Aura Enterprises', 'Explore conceptual website demonstrations by WebNova Aura Enterprises.', 'Portfolio | WebNova Aura Enterprises', 'Fictional demonstration concepts showcasing modern dark UI architecture.', false),
  ('process', 'Process & FAQ | WebNova Aura Enterprises', 'Learn how WebNova Aura Enterprises takes projects from Discovery through Delivery.', 'Process & FAQ | WebNova Aura Enterprises', 'Six-stage web development workflow and frequently asked questions.', false),
  ('contact', 'Contact | WebNova Aura Enterprises', 'Contact WebNova Aura Enterprises to discuss your next web project.', 'Contact | WebNova Aura Enterprises', 'Start a conversation about your next web development project.', false)
on conflict (page_slug) do nothing;
