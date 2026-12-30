export const APP_SCREENSHOTS = [
  {
    id: 'workspace',
    label: 'Workspace',
    src: '/screenshots/workspace.png',
    width: 1726,
    height: 1076,
    alt: 'DocuMind desktop workspace showing chat history, quick actions, and local study prompt input.',
    caption: 'Your distraction-free local study space with quick actions and organized chat history.',
  },
  {
    id: 'pdf-chat',
    label: 'PDF Intelligence',
    src: '/screenshots/pdf-chat.png',
    width: 1907,
    height: 1103,
    alt: 'DocuMind answering a question about an uploaded PDF with structured bullet points.',
    caption: 'Upload PDFs and ask questions to receive structured answers grounded in your documents.',
  },
  {
    id: 'image-analysis',
    label: 'Image Understanding',
    src: '/screenshots/image-analysis.png',
    width: 1911,
    height: 1095,
    alt: 'DocuMind analyzing an attached screenshot of a coding problem and returning step-by-step code.',
    caption: 'Attach screenshots of problems, diagrams, or code for step-by-step explanations.',
  },
  {
    id: 'study-materials',
    label: 'Study Materials',
    src: '/screenshots/study-materials.png',
    width: 1417,
    height: 1062,
    alt: 'DocuMind Study Materials view organizing summaries, flashcards, quizzes, and saved notes.',
    caption: 'Keep generated summaries, flashcards, quizzes, and saved notes in one organized library.',
  },
  {
    id: 'settings',
    label: 'Settings',
    src: '/screenshots/settings.png',
    width: 1408,
    height: 698,
    alt: 'DocuMind Settings view showing profile, appearance, AI preferences, privacy, and local model controls.',
    caption: 'Manage your local profile, appearance, privacy settings, and downloaded AI models.',
  },
];

export const SHOWCASE_META = {
  label: 'Sample preview · Data Structures.pdf',
  disclaimer: 'Interactive sample preview using curated local data — no AI API or document upload.',
};

export const SHOWCASE_TABS = [
  { id: 'summary', label: 'Summary' },
  { id: 'questions', label: 'Questions' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'notes', label: 'Notes' },
];

export const SUMMARY_DATA = {
  lead: 'A stack is last-in, first-out (LIFO). A queue is first-in, first-out (FIFO). The difference is which end items leave from.',
  points: [
    {
      term: 'Stack',
      detail:
        'Elements are added and removed from the same end, called the top. Common operations are push, pop, and peek — each running in O(1) time.',
    },
    {
      term: 'Queue',
      detail:
        'Elements are inserted at the rear (enqueue) and removed from the front (dequeue), preserving arrival order for tasks like scheduling and buffering.',
    },
  ],
  footer: 'Key takeaway: choose a stack when reversing state or tracking nested calls; choose a queue when items must be processed fairly in arrival order.',
};

export const QUESTION_DATA = {
  prompt: 'Which data structure follows the FIFO principle?',
  options: [
    {
      id: 'stack',
      label: 'Stack',
      isCorrect: false,
      explanation:
        'A stack follows LIFO (Last-In, First-Out), so the most recently added item is removed first.',
    },
    {
      id: 'queue',
      label: 'Queue',
      isCorrect: true,
      explanation:
        'Correct. A queue follows FIFO (First-In, First-Out), meaning the earliest item enqueued is the first one dequeued.',
    },
    {
      id: 'tree',
      label: 'Tree',
      isCorrect: false,
      explanation:
        'A tree organizes data hierarchically using parent-child relationships rather than a strict FIFO removal order.',
    },
    {
      id: 'graph',
      label: 'Graph',
      isCorrect: false,
      explanation:
        'A graph represents connected nodes and edges for arbitrary relationships, not FIFO ordering.',
    },
  ],
};

export const FLASHCARD_DATA = [
  {
    id: 'lifo',
    front: 'What does LIFO stand for?',
    back: 'Last-In, First-Out. The most recently inserted element is the first one removed — the defining rule of a stack.',
  },
  {
    id: 'fifo',
    front: 'What does FIFO stand for?',
    back: 'First-In, First-Out. Elements leave in the exact order they arrived — the defining rule of a queue.',
  },
  {
    id: 'complexity',
    front: 'What is the time complexity of push and pop on a stack?',
    back: 'O(1) constant time, because both operations only interact with the top element of the stack.',
  },
  {
    id: 'use-cases',
    front: 'Name two everyday uses of a queue.',
    back: 'Print job scheduling and breadth-first search (BFS), where items or nodes must be processed in arrival order.',
  },
];

export const NOTES_DATA = {
  heading: 'Linear Data Structures — Quick Revision',
  sections: [
    {
      title: 'Core operations',
      bullets: [
        'Stack: push(x), pop(), peek(), isEmpty()',
        'Queue: enqueue(x), dequeue(), front(), isEmpty()',
      ],
    },
    {
      title: 'Typical applications',
      bullets: [
        'Stack: undo history, browser back button, call stack, balanced parentheses',
        'Queue: task scheduling, I/O buffers, breadth-first traversal',
      ],
    },
    {
      title: 'Exam reminder',
      bullets: [
        'Circular queues reuse empty front slots in fixed-size arrays to avoid unnecessary shifting.',
      ],
    },
  ],
};

export const FEATURES_DATA = [
  {
    id: 'summaries',
    title: 'Summaries',
    description: 'Understand the important ideas before reading a chapter in detail.',
    preview: {
      type: 'lines',
      lines: ['Main concepts', 'Key definitions', 'Chapter takeaway'],
    },
    wide: false,
  },
  {
    id: 'questions',
    title: 'Practice questions',
    description: 'Check your understanding with questions generated from your study materials.',
    preview: {
      type: 'choices',
      items: ['A · Stack', 'B · Queue'],
    },
    wide: false,
  },
  {
    id: 'flashcards',
    title: 'Flashcards',
    description: 'Strengthen recall through short, focused revision sessions.',
    preview: {
      type: 'card',
      label: 'LIFO',
      sub: 'Tap to reveal',
    },
    wide: false,
  },
  {
    id: 'notes',
    title: 'Notes',
    description: 'Keep important definitions, formulas and explanations together for quick revision.',
    preview: {
      type: 'notes',
      items: [
        'Stack — LIFO ordering, top access',
        'Queue — FIFO ordering, front & rear access',
        'Push / pop / enqueue / dequeue — O(1) time',
      ],
    },
    wide: true,
  },
];

export const SCREENSHOT_STEPS = [
  {
    id: 'step-1',
    expression: '2x + 6 = 14',
    note: 'Start with the given equation',
  },
  {
    id: 'step-2',
    expression: '2x = 8',
    note: 'Subtract 6 from both sides',
  },
  {
    id: 'step-3',
    expression: 'x = 4',
    note: 'Divide both sides by 2',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Install',
    description: 'Download DocuMind for Windows and complete the guided first-time setup.',
  },
  {
    number: '02',
    title: 'Add your materials',
    description: 'Upload a PDF, paste a screenshot or simply ask a question.',
  },
  {
    number: '03',
    title: 'Start studying',
    description: 'Explore explanations, create practice questions and revise with your local AI assistant.',
  },
];

export const SYSTEM_REQUIREMENTS = [
  {
    label: 'Platform',
    value: 'Windows x64',
  },
  {
    label: 'Internet',
    value: 'Required for initial dependency and model downloads.',
  },
  {
    label: 'AI model downloads',
    value: 'Approximately 2.8 GB for text and PDF capabilities.',
  },
  {
    label: 'Optional image understanding',
    value: 'Approximately 3.2 GB additional download.',
  },
  {
    label: 'Local services',
    value: 'MongoDB and Ollama, managed through guided setup.',
  },
  {
    label: 'Memory',
    value: '16 GB recommended for a more comfortable experience, pending broader hardware testing.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'what-is',
    question: 'What is DocuMind?',
    answer:
      'DocuMind is an offline-first AI-powered desktop study assistant for Windows. It helps students work with PDFs, screenshots, summaries, quizzes, flashcards, study notes, and general questions using locally running AI models.',
  },
  {
    id: 'offline',
    question: 'Does DocuMind work offline?',
    answer:
      'Yes. Once the initial setup and local AI model downloads are complete, DocuMind runs inference on your computer and you can continue studying without an internet connection.',
  },
  {
    id: 'storage',
    question: 'Where are my documents stored?',
    answer:
      'Your documents, generated study materials, and conversation history are stored locally on your Windows machine through the app’s local database rather than uploaded to a cloud service.',
  },
  {
    id: 'internet',
    question: 'Do I need an internet connection?',
    answer:
      'An internet connection is required during first-time setup to download dependencies and AI models. After setup finishes, regular studying and AI conversations work offline.',
  },
  {
    id: 'no-pdf',
    question: 'Can I use DocuMind without uploading a PDF?',
    answer:
      'Yes. You can start general AI conversations to explore concepts, get step-by-step mathematical explanations, or ask programming questions without attaching a document.',
  },
  {
    id: 'screenshots',
    question: 'Can DocuMind understand screenshots?',
    answer:
      'Yes. You can paste a screenshot of a problem, diagram, or code snippet and ask DocuMind to explain it. Image understanding requires downloading the optional vision model (approximately 3.2 GB).',
  },
  {
    id: 'programming',
    question: 'Do I need programming knowledge?',
    answer:
      'No. DocuMind includes a guided first-time setup that helps manage the required local services (MongoDB and Ollama) and model downloads without needing command-line experience.',
  },
  {
    id: 'model-downloads',
    question: 'Why does DocuMind require AI model downloads?',
    answer:
      'Because the AI runs directly on your own computer instead of on remote servers, the model weights must be saved locally. The core text and PDF setup is approximately 2.8 GB, with an optional 3.2 GB vision model for screenshots.',
  },
  {
    id: 'other-os',
    question: 'Is DocuMind available for macOS or Linux?',
    answer:
      'Currently, DocuMind is built for Windows x64 only. Support for macOS and Linux is not available in this release.',
  },
  {
    id: 'sync',
    question: 'Can I access my conversations on another computer?',
    answer:
      'No. Accounts, documents, and conversation history are currently local to each installation and do not automatically synchronize across devices.',
  },
];
