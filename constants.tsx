
import { WorkExperience, Skill } from './types';

export const EXPERIENCES: WorkExperience[] = [
  {
    id: '1',
    title: 'Senior Sous Chef',
    hotel: 'Old Palace – Sahl Hasheesh',
    location: 'Sahl Hasheesh, Egypt',
    period: 'Feb 2023 – Present',
    details: [
      'Assisted in food service operations and team training',
      'Maintained consistency in food presentation',
      'Overseeing high-end fine dining operations'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200' 
  },
  {
    id: '2',
    title: 'Sous Chef',
    hotel: 'Jaz Aquamarine Resort',
    location: 'Hurghada, Egypt',
    period: 'Aug 2021 – Feb 2023',
    details: [
      'Managed food preparation in high-capacity kitchen',
      'Ensured compliance with safety standards',
      'Optimized kitchen workflow for buffet and A La Carte'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '3',
    title: 'Junior Sous Chef',
    hotel: 'Old Palace – Sahl Hasheesh',
    location: 'Sahl Hasheesh, Egypt',
    period: 'June 2008 – Aug 2021',
    details: [
      'Leading kitchen operations with focus on quality and hygiene',
      'Supervising kitchen staff and supporting executive chef',
      'Menu development and food cost control'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '4',
    title: 'First Commis Chef',
    hotel: 'Holiday Inn – Safaga',
    location: 'Safaga, Egypt',
    period: 'Dec 1998 – Aug 2008',
    details: [
      'Supported food prep and maintained kitchen hygiene',
      'Learned international culinary techniques',
      'Excelled in multi-cultural kitchen environments'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=1200'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Kitchen Leadership', level: 95, category: 'Management' },
  { name: 'Menu Development', level: 90, category: 'Culinary' },
  { name: 'Food Safety (HACCP)', level: 100, category: 'Safety' },
  { name: 'International Cuisine', level: 85, category: 'Culinary' },
  { name: 'Team Training', level: 92, category: 'Management' },
  { name: 'Food Cost Control', level: 88, category: 'Management' }
];

export const CERTIFICATIONS = [
  'HACCP Certification',
  'Menu Planning Specialist',
  'First Aid Certified',
  'Safety Committee Training',
  'Technical High School Graduate'
];
