import unicefCover from '../assets/unicef-diets.avif'
import onixCover from '../assets/onix.avif'

export const ideaToProduct = {
  serviceId: 'product',
  layout: 'wide-title',
  mobileTitleSize: 'var(--detail-default-mobile-title-size)',
  sidebarTitleLines: ['idea to product'],
  desktopSectionGap: '74px',
  seo: {
    title: 'From Idea to Product: MVP, UX/UI & Product Design | Studio Vitamin D',
    description: 'We help founders and businesses turn ideas into products through research, product strategy, UX/UI design, MVP prototyping, testing and launch support.',
  },
  intro: [
    'We partner with you from day one—facilitating stakeholder workshops, analyzing the competition, and mapping your product ecosystem to set a strong foundation for success.',
  ],
  groups: [
    {
      id: 'idea-1',
      label: 'understand',
      items: [
        {
          title: 'Concept & Idea Evolution',
          description: 'Refine initial ideas into validated concepts through collaborative brainstorming.',
        },
        {
          title: 'Audience & Market Research',
          description: 'Gather insights on user needs and market trends to inform product direction.',
        },
        {
          title: 'Brand Strategy & Positioning',
          description: 'Define your brand’s unique identity and competitive edge in the marketplace.',
        },
        {
          title: 'Product UX Research',
          description: 'Study user behaviors and pain points to shape intuitive product experiences.',
        },
      ],
    },
    {
      id: 'idea-2',
      label: 'create',
      items: [
        {
          title: 'Build Prototype/MVP',
          description: 'Develop a functional prototype or minimum viable product for early validation.',
        },
        {
          title: 'Basic Branding & Visual Strategy',
          description: 'Craft a foundational brand identity and visual language for your product.',
        },
        {
          title: 'Conduct User Testing',
          description: 'Test your prototype with real users to gather feedback and refine the product.',
        },
        {
          title: 'Create Final Designs',
          description: 'Deliver polished, scalable designs and a robust design system for consistency.',
        },
      ],
    },
    {
      id: 'idea-3',
      label: 'realize',
      items: [
        {
          title: 'Development & Testing',
          description: 'Build and rigorously test the final product for quality and performance.',
        },
        {
          title: 'Building Brand & Communication Kit',
          description: 'Finalize comprehensive brand assets and messaging for launch.',
        },
        {
          title: 'Launch Support',
          description: 'Guide your product to market with strategic planning and ongoing support.',
        },
      ],
    },
  ],
  work: [
    {
      studyId: '4',
      cover: unicefCover,
      tags: ['Communication Design', 'Branding & Strategy', 'Campaign Planning'],
    },
    {
      studyId: '1',
      cover: onixCover,
      tags: ['Design Audit & UX Research', 'UX & UI', 'Design Systems'],
    },
  ],
}
