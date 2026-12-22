import onixCover from '../assets/onix.avif'
import decorProCover from '../assets/decor-pro.avif'

export const designForDigital = {
  serviceId: 'digital',
  seo: {
    title: 'UI/UX Design, Web & App Development Services | Studio Vitamin D',
    description: 'We design intuitive digital experiences through UX research, UI/UX design, design systems, websites and app development built for growth and usability.',
  },
  intro: [
    'Our UX design approach combines empathy with structured methods to create intuitive, delightful digital experiences. We prioritize seamless user engagement and scalable solutions that drive meaningful business results.',
  ],
  groups: [
    {
      id: 'understand',
      label: 'understand',
      items: [
        {
          title: 'Design Audit & Heuristic',
          description: 'Evaluating existing interfaces reveals usability strengths and areas for improvement, ensuring a smoother, more accessible user experience.',
        },
        {
          title: 'Competition and Trend Analysis',
          description: 'Analyzing competitors and market trends inspires innovative solutions, helping your product stay relevant and distinctive in a crowded landscape.',
        },
        {
          title: 'UX Research',
          description: 'Mapping user behaviors and journeys creates a clear, empathetic foundation for intuitive digital products and experiences.',
        },
      ],
    },
    {
      id: 'create',
      label: 'create',
      items: [
        {
          title: 'User Experience Design',
          description: 'Crafting intuitive, user-centered experiences makes navigation seamless and interactions meaningful, delighting users at every stage of their journey.',
        },
        {
          title: 'Interaction Design',
          description: 'Designing logical, engaging interactions guides users effortlessly through tasks, ensuring clarity and satisfaction with each digital interaction.',
        },
        {
          title: 'UI & Visual Strategy',
          description: 'Developing visually compelling, cohesive interfaces aligns with your brand and enhances both aesthetic appeal and overall usability.',
        },
        {
          title: 'Information Design',
          description: 'Transforming complex data into clear, visually engaging graphics makes information accessible and easy to understand for everyone.',
        },
        {
          title: 'Digital Illustration',
          description: 'Custom illustrations add personality and charm, reinforcing brand identity and enriching the overall user experience.',
        },
        {
          title: 'Design Systems',
          description: 'Building comprehensive design systems ensures consistency, efficiency, & scalability across all digital products and platforms.',
        },
      ],
    },
    {
      id: 'realize',
      label: 'realize',
      items: [
        {
          title: 'Web Development',
          description: "We design and build modern, responsive websites that not only look great but also perform flawlessly across all devices. Whether it's a marketing site, e-commerce platform, or a custom web application, we ensure clean code, SEO-friendly architecture, and lightning-fast performance.",
          features: [
            'Custom websites built from scratch',
            'Frontend frameworks like React, fastn, nextjs',
            'Backend solutions with Node.js, Python, or PHP',
            'API development and integrations',
            'Optimization for speed, security, and accessibility',
          ],
        },
        {
          title: 'App Development',
          description: 'From idea to launch, we develop mobile and web apps that offer seamless user experiences and scalable performance. We take care of everything from UI/UX design to backend development and testing.',
          features: [
            'Native and cross-platform mobile apps (iOS & Android)',
            'Internal tools and dashboards',
            'MVPs for startups and quick validation',
          ],
        },
        {
          title: 'CMS Integration & Customization',
          description: 'Empowering your team to manage content easily. We help you choose and implement the right Content Management System for your needs—whether it’s headless or traditional—and tailor it to match your brand and workflows.',
          features: [
            'CMS selection (WordPress, Strapi)',
            'Theme and plugin development',
            'Headless CMS setup and integration',
            'Custom admin interfaces',
            'Migration from legacy systems',
          ],
        },
        {
          title: 'Other services',
          description: 'We go beyond just code to offer a full range of development and product services',
          features: [
            'Website & app maintenance',
            'Performance audits and optimization',
            'DevOps and deployment setup',
            'Technical consulting and prototyping',
          ],
        },
      ],
    },
  ],
  // Reuse the homepage case-study identity and tags; only these thumbnails
  // differ from the homepage's wide scroll cards.
  work: [
    { studyId: '1', cover: onixCover },
    { studyId: '2', cover: decorProCover, title: 'One stop platform for Interior Designers' },
  ],
}
