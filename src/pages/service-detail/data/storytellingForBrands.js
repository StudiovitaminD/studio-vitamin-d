import regionalCover from '../assets/regional-narratives.avif'
import unicefCover from '../assets/unicef-diets.avif'

export const storytellingForBrands = {
  serviceId: 'storytelling',
  layout: 'wide-title',
  titleLines: ['storytelling for', 'brands'],
  seo: {
    title: 'Brand Strategy, Branding & Storytelling for Brands | Studio Vitamin D',
    description: 'We help brands grow through strategic storytelling, branding, communication design, packaging, motion design and campaigns that create lasting connections.',
  },
  description: "Whether you're starting fresh or leveling up an existing brand, we craft stories and visuals that truly click with your audience— building emotional connections that stick. Through communication design, illustration, and motion, we bring your brand to life across all touchpoints.",
  intro: [
    'We collaborate closely with your team to uncover unique brand truths and translate them into compelling, authentic stories. Our process includes strategic planning and cross-channel execution, ensuring your narrative is consistent, distinctive, and adaptable for evolving market needs.',
  ],
  // Preserve the original Framer IDs, including the historical typo,
  // so existing Services links and bookmarked deep links still work.
  groups: [
    {
      id: 'storytelling-1',
      label: 'understand',
      items: [
        {
          title: 'Audience & Market Research',
          description: 'We dive deep into understanding your audience—their needs, behaviors, and aspirations—while mapping current market trends. This ensures your communication is creative, relevant, and impactful.',
        },
        {
          title: 'Brand Discovery & Positioning',
          description: 'We help define what your brand stands for—its core values, voice, and unique market position—laying the foundation for all future creative and strategic decisions.',
        },
        {
          title: 'Channel & Context Analysis',
          description: 'From print to digital, we analyze where and how your audience interacts with content, identifying the most effective platforms and contexts for message delivery.',
        },
      ],
    },
    {
      id: 'strorytelling-2',
      label: 'create',
      items: [
        {
          title: 'Brand Strategy & Concept Development',
          description: 'We shape bold brand strategies and creative concepts that set the direction for all communication and engagement efforts.',
        },
        {
          title: 'Branding and Logo Design',
          description: "We build bold, meaningful visual identities and logos that not only reflect your brand's essence but also set it apart in a crowded market.",
        },
        {
          title: 'Packaging Design',
          description: 'We design packaging that’s as functional as it is beautiful — eye-catching, brand aligned, and engineered to captivate consumers at first glance.',
        },
        {
          title: 'Storytelling- Illustration & Motion Design',
          description: 'We craft compelling brand narratives through original illustrations and motion graphics — helping your story come alive in ways that inform, move, and inspire.',
        },
        {
          title: 'Campaign Strategy',
          description: 'We develop cohesive campaign strategies that align messaging, design, and media, ensuring your brand communicates with clarity, purpose, and consistency across every touchpoint.',
        },
        {
          title: 'Gamification for Brand Engagement',
          description: 'We integrate game mechanics and interactive experiences into your brand strategy, creating playful, memorable ways for audiences to connect with your brand and deepen engagement.',
        },
      ],
    },
    {
      id: 'storytelling-3',
      label: 'realize',
      items: [
        {
          title: 'Production & Implementation',
          description: 'We translate ideas into reality - executing designs with precision across mediums, from print and packaging to digital screens and environmental graphics.',
        },
        {
          title: 'Feedback & Optimization',
          description: 'We measure what matters. Post-launch, we gather feedback and performance metrics to fine-tune your communication and keep improving results.',
        },
        {
          title: 'Brand Consistency & Management',
          description: 'We help maintain brand integrity by ensuring all expressions — across platforms, teams, and timelines — are aligned with your visual and verbal guidelines.',
        },
      ],
    },
  ],
  work: [
    {
      studyId: '3',
      cover: regionalCover,
      tags: ['Communication Design', 'Gamified Immersive Solutions'],
    },
    {
      studyId: '4',
      cover: unicefCover,
      tags: ['Branding & Strategy', 'Communication Design', 'Campaign Planning'],
    },
  ],
}
