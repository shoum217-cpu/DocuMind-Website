import { RELEASE_CONFIG } from '../config/release';

/**
 * Public roadmap data. Items may change as feedback progresses.
 */
export const ROADMAP_SECTIONS = [
  {
    id: 'available',
    title: 'Available',
    subtitle: `Included in DocuMind v${RELEASE_CONFIG.version}.`,
    items: [
      'Offline AI conversations',
      'PDF understanding and document retrieval',
      'Screenshot understanding (optional vision model)',
      'Summaries and practice questions',
      'Flashcards and saved study notes',
      'Local accounts and conversation history',
      'Windows x64 desktop application',
    ],
  },
  {
    id: 'in-development',
    title: 'In development',
    subtitle: 'Active focus areas for upcoming improvements.',
    items: [
      'Installation experience improvements',
      'Broader hardware and Windows compatibility refinements',
      'Performance and responsiveness optimizations',
    ],
  },
  {
    id: 'exploring',
    title: 'Exploring',
    subtitle: 'Directions under consideration for future versions — no dates promised.',
    items: [
      'Embedded database architecture',
      'Simplified local AI runtime management',
      'Optional account synchronization',
      'Wider operating system support',
      'Improved memory and resource efficiency',
    ],
  },
];
