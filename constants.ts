
import { Trend, Generation, GenProfile } from './types';

export const TRENDS: Trend[] = [
  {
    id: 'y2k-revival',
    title: 'Estilo Retrô Y2K',
    description: 'A estética dos anos 2000 volta com jeans de cintura baixa e acessórios nostálgicos.',
    imageUrl: 'https://images.unsplash.com/photo-1618333234977-675c817c76f4?auto=format&fit=crop&q=80&w=800',
    author: 'Ana Silva',
    generation: Generation.GEN_Z,
    likes: 1240,
    history: 'Emergindo na virada do milênio, esta tendência foi impulsionada pela cultura pop, música e o boom da internet, refletindo otimismo tecnológico.',
    tips: [
      'Use calças de cintura baixa e cropped tops.',
      'Adicione acessórios como óculos de sol pequenos e bolsas baguette.',
      'Aposte em materiais metalizados e estampas divertidas.'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1545291730-fbfc856712c0?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1529139513066-55c29cc26f64?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&q=80&w=400'
    ]
  },
  {
    id: 'conscious-fashion',
    title: 'Moda Consciente',
    description: 'Priorize materiais orgânicos e peças atemporais para um guarda-roupa ético.',
    imageUrl: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=800',
    author: 'Eco Style',
    generation: Generation.MILLENNIALS,
    likes: 850
  },
  {
    id: 'deconstructed-tailoring',
    title: 'Alfaiataria Desconstruída',
    description: 'Silhuetas amplas e cortes modernos redefinem o clássico.',
    imageUrl: 'https://images.unsplash.com/photo-1594932224828-b4b059b6f6f9?auto=format&fit=crop&q=80&w=800',
    author: 'Vogue Tech',
    generation: Generation.GEN_X,
    likes: 920
  },
  {
    id: 'quiet-luxury',
    title: 'Quiet Luxury',
    description: 'Menos é mais. Peças de alta qualidade sem logotipos óbvios.',
    imageUrl: 'https://images.unsplash.com/photo-1539109132314-d49c02d21206?auto=format&fit=crop&q=80&w=800',
    author: 'The Minimalist',
    generation: Generation.BOOMERS,
    likes: 2100
  },
  {
    id: 'gorpcore',
    title: 'Gorpcore',
    description: 'Estilo utilitário de camping e trilha no asfalto das cidades.',
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
    author: 'Urban Scout',
    generation: Generation.GEN_Z,
    likes: 670
  }
];

export const GEN_PROFILES: GenProfile[] = [
  {
    id: 'gen-z',
    name: 'Geração Z',
    years: '1997-2012',
    description: 'Estilo Urbano e Influência Digital. Tendências rápidas, Y2K, oversized e sustentabilidade.',
    tags: ['Y2K', 'Eco', 'Digital'],
    imageUrl: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'millennials',
    name: 'Millennials',
    years: '1981-1996',
    description: 'Minimalismo e Conforto. Athleisure, jeans skinny, cores neutras e experiência.',
    tags: ['Skinny', 'Minimal', 'Comfort'],
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'gen-x',
    name: 'Geração X',
    years: '1965-1980',
    description: 'Rebeldia e Autenticidade. Grunge, punk, jeans rasgado e sobreposições.',
    tags: ['Grunge', 'Denim', 'Punk'],
    imageUrl: 'https://images.unsplash.com/photo-1475184478106-90bc0928c40f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'boomers',
    name: 'Baby Boomers',
    years: '1946-1964',
    description: 'Elegância e Tradição. Alfaiataria, estampas clássicas, qualidade e peças atemporais.',
    tags: ['Classic', 'Quality', 'Tailoring'],
    imageUrl: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=400'
  }
];
