import regionalCover from '../assets/regional-narratives.avif'
import paintPortfolioCover from '../assets/paint-portfolio.avif'

export const immersiveExperiences = {
  serviceId: 'immersive',
  layout: 'wide-title',
  mobileTitleSize: 'clamp(34px, calc(14.28vw - 11.7px), 44px)',
  seo: {
    title: 'Immersive Experiences, AR/VR & Spatial Design | Studio Vitamin D',
    description: 'We design immersive experiences through AR/VR, mixed reality, digital twins, smart training and gamified environments that deepen engagement and brand impact.',
  },
  description: 'We craft immersive, interactive environments with AR, VR, and mixed reality—enabling users to experience your brand and products in entirely new ways. By weaving game mechanics into spatial and virtual experiences, we drive deeper engagement, learning, and brand impact.',
  intro: [
    'Blending digital and physical worlds, we spark curiosity and invite exploration. Each project encourages discovery and interaction, opening up new possibilities for how audiences connect with your brand.',
  ],
  groups: [
    {
      id: 'immersive-1',
      label: 'understand',
      items: [
        {
          title: 'User & Context Research',
          description: 'Exploring user needs, behaviors, and environmental contexts to ensure immersive experiences are intuitive, relevant, and accessible.',
        },
        {
          title: 'Technology & Platform Analysis',
          description: 'Identifying the best AR, VR, or mixed reality platforms and tools for your project, considering both current capabilities and future trends.',
        },
        {
          title: 'Experience Goals & Use Case Definition',
          description: 'Defining clear objectives and use cases for the immersive experience, aligning business goals with user expectations.',
        },
      ],
    },
    {
      id: 'immersive2',
      label: 'create',
      // The original page has two separate grids between Create and Realize.
      // Keep both inside the same scroll-spy section and retain the divider.
      blocks: [
        [
          {
            title: 'Concept & Narrative Development',
            description: 'Brainstorming and storyboarding immersive scenarios, narratives, and interactive elements that engage and delight users.',
          },
          {
            title: 'Spatial & Interaction Design',
            description: 'Designing intuitive virtual environments, object placement, and natural user interactions tailored to the unique demands of AR/VR and mixed reality.',
          },
          {
            title: 'Rapid Prototyping & Iteration',
            description: 'Building early prototypes—from sketches to interactive demos—to quickly test and refine concepts, ensuring comfort, usability, and emotional resonance.',
          },
          {
            title: 'Visual & Audio Strategy',
            description: 'Crafting compelling visuals, motion, and spatial audio that enhance immersion and guide users through the experience.',
          },
        ],
        [
          {
            title: 'Development & Integration',
            description: 'Bringing immersive concepts to life with robust code, 3D models, and seamless integration across devices and platforms.',
          },
          {
            title: 'User Testing & Feedback',
            description: 'Conducting iterative usability testing with real users to refine interactions, improve comfort, and maximize engagement.',
          },
          {
            title: 'Launch & Ongoing Optimization',
            description: 'Deploying the final experience, monitoring performance, and continuously optimizing based on user feedback and analytics.',
          },
        ],
      ],
    },
    {
      id: 'immersive3',
      label: 'realize',
      items: [
        {
          title: 'Brand Experience Elevation',
          description: 'Immersive Storytelling: Craft compelling, interactive narratives that bring your brand to life through AR/VR and mixed reality, creating memorable, emotionally engaging experiences for audiences.',
        },
        {
          title: 'Digital Twin Solutions',
          description: 'Create virtual replicas of physical systems, products, or environments, enabling real-time monitoring, predictive analytics, and scenario planning across industries like manufacturing, real estate, smart cities, and logistics.',
        },
        {
          title: 'B2B Applications',
          description: 'Virtual showrooms, remote collaboration, product demos, and enterprise solutions leveraging immersive technology for business innovation.',
        },
        {
          title: 'Smart Training',
          description: 'Advanced training and onboarding programs using immersive simulations for industries such as manufacturing, healthcare, and education.',
        },
        {
          title: 'Spatial Experiences',
          description: 'Virtual environments, interactive installations, and spatial computing for retail, real estate, and entertainment.',
        },
      ],
    },
  ],
  work: [
    {
      studyId: '3',
      cover: regionalCover,
      tags: ['Gamified Immersive Solutions', 'Communication Design'],
    },
    {
      href: '/case-study/reimagining-interior-paint-portfolio',
      title: 'Reimagining Interior Paint Portfolio',
      cover: paintPortfolioCover,
      tags: ['Communication Design'],
    },
  ],
}
