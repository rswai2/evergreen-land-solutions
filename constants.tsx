
import React from 'react';
import { Service, Testimonial, BeforeAfter } from './types';
import { Trees, Tractor, Shovel, ShieldCheck, Microscope, Leaf } from 'lucide-react';

export const SERVICES: Service[] = [
  {
    id: 'forestry',
    title: 'Sustainable Forestry',
    description: 'Long-term management plans that prioritize biodiversity and ecosystem health.',
    benefit: 'Increase forest value by 25% while preserving local wildlife.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop'
  },
  {
    id: 'land-clearing',
    title: 'Precision Land Clearing',
    description: 'Advanced mulching technology for efficient, low-impact site preparation.',
    benefit: '30% faster execution with zero debris hauling costs.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2626&auto=format&fit=crop'
  },
  {
    id: 'arboriculture',
    title: 'Advanced Arboriculture',
    description: 'Expert tree care and diagnosis for residential and commercial estates.',
    benefit: 'Reduce storm damage risk by 40% through proactive pruning.',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=2576&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'David Sterling',
    company: 'Sterling Property Dev.',
    quote: "EverGreen transformed our 50-acre site ahead of schedule. Their machinery is whisper-quiet compared to traditional crews.",
    avatar: 'https://i.pravatar.cc/150?u=david'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    company: 'EcoHabitats NGO',
    quote: "The only team we trust for delicate restoration work. They treat the land with genuine respect and scientific precision.",
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  }
];

export const PROJECTS: BeforeAfter[] = [
  {
    id: 'p1',
    before: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1200&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?q=80&w=1200&auto=format&fit=crop',
    title: 'Wildlife Habitat Restoration'
  }
];

export const GALLERY_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?q=80&w=1600&auto=format&fit=crop',
    title: 'Northern Red Deer',
    caption: 'Keystone species flourishing in restored secondary growth forests.'
  },
  {
    url: 'https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=1600&auto=format&fit=crop',
    title: 'Ancient Sequoia Stand',
    caption: 'Our selective thinning processes protect heritage giants like these.'
  },
  {
    url: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1600&auto=format&fit=crop',
    title: 'Gray Wolf Habitat',
    caption: 'Large-scale connectivity corridors maintained for apex predators.'
  },
  {
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop',
    title: 'Temperate Rainforest',
    caption: 'Maximizing canopy density to optimize local carbon sequestration.'
  },
  {
    url: 'https://images.unsplash.com/photo-1579349455387-39b1a0e88e8b?q=80&w=1600&auto=format&fit=crop',
    title: 'Great Horned Owl',
    caption: 'Proactive deadwood management preserves nesting sites for nocturnal hunters.'
  }
];

export const TRUST_LOGOS = [
  { name: 'FSC Certified', icon: <Leaf className="w-8 h-8 text-slate-400" /> },
  { name: 'ISA Arborist', icon: <Trees className="w-8 h-8 text-slate-400" /> },
  { name: 'Insured $10M', icon: <ShieldCheck className="w-8 h-8 text-slate-400" /> },
  { name: 'ISO 14001', icon: <Microscope className="w-8 h-8 text-slate-400" /> }
];
