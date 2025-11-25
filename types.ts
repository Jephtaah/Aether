export interface Feature {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface SpecItem {
  label: string;
  value: string;
  detail: string;
}

export enum SectionId {
  HERO = 'hero',
  FEATURES = 'features',
  DESIGN = 'design',
  SPECS = 'specs',
  ORDER = 'order'
}