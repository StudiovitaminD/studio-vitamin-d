export const faqs = [
  {
    question: 'What services does Studio Vitamin D offer?',
    answer: 'Studio Vitamin D is a strategic experience design studio offering UX/UI design, UX research, design systems, web and app development, branding and strategy, communication design, campaign planning, motion design, immersive experiences, gamification, and digital product development.',
  },
  {
    question: 'What type of projects does Studio Vitamin D work on?',
    answer: 'We work on a wide range of projects, including digital products, websites, mobile and web applications, enterprise platforms, design systems, brand identities, communication campaigns, immersive experiences, and new product concepts—from early-stage ideas to launch and beyond.',
  },
  {
    question: 'Does Studio Vitamin D work with startups as well as enterprises?',
    answer: 'Yes. We work with startups, enterprises, global brands, and organizations. Depending on the project, we can support you from the initial idea and research stage or join an existing team to solve specific design, technology, or communication challenges.',
  },
  {
    question: 'How does Studio Vitamin D approach a new project?',
    answer: 'We typically begin by understanding the problem, users, business goals, and context. Depending on the project, this can include discovery workshops, research, audits, competitor and trend analysis, ideation, prototyping, testing, design, development, and launch support.',
  },
  {
    question: 'Can Studio Vitamin D help if we already have an existing product or website?',
    answer: 'Yes. We can evaluate an existing digital experience through design audits, heuristic evaluation, UX research, and competitor or trend analysis. We identify usability and design gaps and provide actionable recommendations for improvement.',
  },
  {
    question: 'Do you provide both design and development?',
    answer: 'Yes. Our digital practice covers UX/UI design, design systems, web development, app development, API integrations, CMS integration and customization, performance optimization, and technical implementation. This allows us to support projects from strategy and design through development and launch.',
  },
  {
    question: 'Can you help us develop a brand from scratch or refresh an existing brand?',
    answer: 'Yes. Our branding and storytelling practice covers audience and market research, brand discovery and positioning, brand strategy, concept development, logo and visual identity design, packaging, communication design, motion, campaigns, and brand consistency.',
  },
  {
    question: 'Do you offer immersive experiences, AR/VR, and gamification?',
    answer: 'Yes. We create immersive and interactive experiences using AR, VR, mixed reality, spatial experiences, digital twins, virtual showrooms and training solutions, and gamified experiences designed to increase engagement, learning, and brand impact.',
  },
  {
    question: 'What industries does Studio Vitamin D work with?',
    answer: 'We are domain agnostic and work across areas including technology and IT, AI, SaaS, finance and fintech, healthcare and wellness, education and edtech, retail and ecommerce, real estate and hospitality, media and entertainment, and other sectors.',
  },
  {
    question: 'How can I start a project with Studio Vitamin D?',
    answer: 'You can get started by contacting Studio Vitamin D with your project requirements, business goals, or the challenge you are trying to solve. We can then discuss the scope, understand your needs, and identify the most suitable way to work together.',
  },
]

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://www.vitamin-d.in/faq#faq',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
}
