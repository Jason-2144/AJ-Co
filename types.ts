export type ViewType = 'home' | 'services' | 'philosophy' | 'work';

export interface NavItem {
  label: string;
  view: ViewType;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  link?: string;
  year: string;
}

export interface ServiceCard {
  title: string;
  description: string;
  iconName: string;
  tags: string[];
}
