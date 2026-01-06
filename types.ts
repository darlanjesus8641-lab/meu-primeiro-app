
export enum Generation {
  ALL = 'Todos',
  GEN_Z = 'Geração Z',
  MILLENNIALS = 'Millennials',
  GEN_X = 'Geração X',
  BOOMERS = 'Boomers'
}

export interface Trend {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  author: string;
  generation: Generation;
  likes: number;
  history?: string;
  tips?: string[];
  gallery?: string[];
}

export interface GenProfile {
  id: string;
  name: string;
  years: string;
  description: string;
  tags: string[];
  imageUrl: string;
}
