export interface Community {
  id: string;
  name: string;
  location: string;
  category: string;
  description: string;
  members: number;
  initials: string;
  accent: 'mint' | 'peach' | 'lavender' | 'blue' | 'gold' | 'rose';
  tags: string[];
}

/** Sample records keep the directory usable while an API is being connected. */
export const communities: Community[] = [
  {
    id: 'garissa-tech-circle',
    name: 'Garissa Tech Circle',
    location: 'Garissa, Kenya',
    category: 'Technology',
    description:
      'A welcoming space for learners and builders to practise digital skills, share projects, and learn from one another.',
    members: 128,
    initials: 'GT',
    accent: 'mint',
    tags: ['Technology', 'Learning', 'Projects'],
  },
  {
    id: 'dagahaley-youth-network',
    name: 'Dagahaley Youth Network',
    location: 'Dagahaley, Dadaab, Kenya',
    category: 'Youth Development',
    description:
      'Young people connecting through peer support, leadership activities, volunteering, and community initiatives.',
    members: 214,
    initials: 'DY',
    accent: 'peach',
    tags: ['Youth', 'Leadership', 'Volunteering'],
  },
  {
    id: 'women-in-digital',
    name: 'Women in Digital',
    location: 'Garissa County, Kenya',
    category: 'Technology',
    description:
      'A supportive network helping women explore digital careers, build confidence, and grow practical technology skills.',
    members: 86,
    initials: 'WD',
    accent: 'lavender',
    tags: ['Women', 'Technology', 'Mentorship'],
  },
  {
    id: 'community-readers-club',
    name: 'Community Readers Club',
    location: 'Dadaab, Kenya',
    category: 'Education',
    description:
      'Readers, students, and volunteers sharing books, study routines, and ideas for lifelong learning.',
    members: 73,
    initials: 'RC',
    accent: 'blue',
    tags: ['Reading', 'Education', 'Study'],
  },
  {
    id: 'young-entrepreneurs-forum',
    name: 'Young Entrepreneurs Forum',
    location: 'North Eastern Kenya',
    category: 'Entrepreneurship',
    description:
      'A place to test business ideas, learn from local entrepreneurs, and find collaborators for small ventures.',
    members: 59,
    initials: 'YE',
    accent: 'gold',
    tags: ['Business', 'Startups', 'Ideas'],
  },
  {
    id: 'football-for-all',
    name: 'Football for All',
    location: 'Dadaab, Kenya',
    category: 'Sports',
    description:
      'Bringing neighbours together through friendly football, teamwork, and inclusive community sport.',
    members: 142,
    initials: 'FA',
    accent: 'rose',
    tags: ['Football', 'Sports', 'Teamwork'],
  },
];
