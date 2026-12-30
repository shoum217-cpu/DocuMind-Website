import { RELEASE_CONFIG } from '../config/release';

/**
 * Centralized changelog entries.
 * Add future verified releases at the top of this array.
 */
export const CHANGELOG_ENTRIES = [
  {
    version: `v${RELEASE_CONFIG.version}`,
    status: 'Official release',
    date: null, // Add verified release date if desired
    summary:
      'First official Windows x64 public release of DocuMind. Brings offline-first AI conversations, PDF understanding, screenshot analysis, and guided local setup into one desktop application.',
    features: [
      'Local AI conversations powered by Ollama',
      'Document retrieval and PDF-based question answering with local embeddings',
      'Multimodal image and screenshot understanding (optional vision model)',
      'Streaming responses with conversation history and pinned chats',
      'Study Materials library for summaries, flashcards, quizzes, and saved notes',
      'First-time guided setup wizard for MongoDB, Ollama, and AI model downloads',
      `Windows x64 desktop installer (${RELEASE_CONFIG.installerSize})`,
    ],
    improvements: [
      'Startup performance improvements for desktop workspace launch',
      'Organized settings for local profile, appearance, privacy, and AI models',
    ],
    limitations: [
      'The current Windows installer is unsigned',
      'Accounts, documents, and conversations are local to each machine with no automatic cross-device sync',
      'Windows x64 only in this release',
    ],
  },
];
