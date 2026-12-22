const icons = {
  digital: {
    icon: new URL('../pages/services/assets/design-for-digital.png', import.meta.url).href,
    mobileIcon: new URL('../pages/services/assets/digital-mobile.svg', import.meta.url).href,
  },
  storytelling: {
    icon: new URL('../pages/services/assets/storytelling-for-brands.png', import.meta.url).href,
    mobileIcon: new URL('../pages/services/assets/storytelling-mobile.svg', import.meta.url).href,
  },
  immersive: {
    icon: new URL('../pages/services/assets/immersive.png', import.meta.url).href,
    mobileIcon: new URL('../pages/services/assets/immersive-mobile.svg', import.meta.url).href,
  },
  product: {
    icon: new URL('../pages/services/assets/idea-to-product.png', import.meta.url).href,
    mobileIcon: new URL('../pages/services/assets/product-mobile.svg', import.meta.url).href,
  },
}

function service(id, title, titleLines, href, color, description, links) {
  return {
    id, title, titleLines, href, color, description,
    ...icons[id],
    links: links.map(([label, hash]) => ({ label, href: href + '#' + hash })),
  }
}

export const serviceCatalog = [
  service(
    'digital', 'design for digital', ['design for', 'digital'], '/design-for-digital',
    'rgb(211, 88, 80)',
    'We help organizations shape their digital presence blending smart tech, fresh thinking, and a sharp focus on user experience fit for the AI age. Our structured design process brings clarity, impact, and results you can measure.',
    [
      ['Design Audit & UX Research', 'understand'],
      ['User experience design & UI', 'create'],
      ['Design Systems', 'create'],
      ['Web & App development', 'realize'],
    ],
  ),
  service(
    'storytelling', 'storytelling for brands', ['storytelling', 'for brands'], '/storytelling-for-brands',
    'rgb(113, 182, 132)',
    'Whether you’re starting fresh or leveling up an existing brand, we craft stories and visuals that truly click with your audience building emotional connections that stick. Through communication design, illustration, motion, and gamification, we bring your brand to life across all touchpoints.',
    [
      ['Branding & Strategy', 'storytelling-1'],
      ['Communication Design', 'strorytelling-2'],
      ['Campaign Planning', 'strorytelling-2'],
      ['Motion Design', 'storytelling-3'],
    ],
  ),
  service(
    'immersive', 'immersive experiences', ['immersive', 'experiences'], '/immersive',
    'rgb(76, 195, 203)',
    'We create immersive, interactive environments using AR/VR and mixed reality, enabling new ways for users to connect with your brand and products. Our offerings now include gamified immersive solutions leveraging game mechanics within spatial and virtual experiences to drive engagement, learning, and brand impact.',
    [
      ['Brand Experience Elevation', 'immersive-1'],
      ['Digital Twin Solutions', 'immersive2'],
      ['Virtual Showrooms & Training', 'immersive2'],
      ['Gamified Immersive Solutions', 'immersive3'],
    ],
  ),
  service(
    'product', 'idea to product', ['idea to', 'product'], '/idea-to-product',
    'rgb(255, 147, 38)',
    'From concept to launch, we help you design and build digital products that are intuitive, engaging and aligns to business goals. With expertise across branding, UX, UI, and immersive tech, we make sure every product stands out and delivers real value.',
    [
      ['Research driven ideation', 'idea-1'],
      ['Brand Strategy', 'idea-2'],
      ['Prototype/MVP & user testing', 'idea-2'],
      ['UX/UI Design & Launch Support', 'idea-3'],
    ],
  ),
]

export function serviceIdentity(id) {
  const { title, href, color } = serviceCatalog.find(item => item.id === id)
  return { title, href, color }
}
