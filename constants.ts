import { NavItem, Project, ServiceCard } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', view: 'home' },
  { label: 'Services', view: 'services' },
  { label: 'Philosophy', view: 'philosophy' },
  { label: 'Work', view: 'work' },
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Stan Ventures',
    category: 'Digital Performance',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    description: 'Scaling digital reach through data-driven SEO and high-performance web architecture.',
    link: 'https://www.stanventures.com/'
  },
  {
    id: 'p2',
    title: 'BALANI Custom',
    category: 'E-commerce Experience',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&q=80&w=1200',
    description: 'A bespoke digital storefront for luxury custom clothiers, blending tradition with tech.',
    link: 'https://www.balanicustom.com/'
  },
  {
    id: 'p3',
    title: 'HPA',
    category: 'Interactive Platform',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&q=80&w=1200',
    description: 'Dynamic user engagement platform designed for modern interactive systems and sports.',
    link: 'https://www.playhpa.com/'
  },
  {
    id: 'p4',
    title: 'Nura',
    category: 'Mobility Solutions',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=1200',
    description: 'Visualizing the future of e-mobility through clean design and efficient interfaces.',
    link: 'https://nuraemobility.co.in/'
  }
];

export const SERVICES_LIST: ServiceCard[] = [
  {
    title: 'Web Development',
    description: 'Building high-performance, responsive websites that serve as the technical backbone of your digital presence.',
    iconName: 'Code',
    tags: ['React', 'Full-stack', 'System Architecture']
  },
  {
    title: 'Digital Marketing',
    description: 'Aesthetic functionality meets strategic growth. We drive traffic and conversion through creative campaigns.',
    iconName: 'Globe',
    tags: ['SEO/SEM', 'Content Strategy', 'Social Media']
  },
  {
    title: '3D printing',
    description: 'Bridging the digital and physical worlds with precision additive manufacturing solutions.',
    iconName: 'Zap',
    tags: ['Prototyping', 'Additive Mfg', 'Custom Components']
  }
];