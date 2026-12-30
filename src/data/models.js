/**
 * Centralized AI model metadata and download size estimates (in GB).
 * Used by the Interactive Download Size Calculator and System Requirements.
 */
export const MODEL_OPTIONS = [
  {
    id: 'chat',
    capability: 'DocuMind Chat',
    modelName: 'Qwen3 4B Instruct',
    sizeGb: 2.5,
    sizeLabel: '2.5 GB',
    required: true,
    description: 'Core local language model for conversations, summaries, quizzes, and flashcards.',
  },
  {
    id: 'embeddings',
    capability: 'Document Understanding',
    modelName: 'Nomic Embed Text',
    sizeGb: 0.274,
    sizeLabel: '274 MB',
    required: true,
    description: 'Generates local vector embeddings for semantic PDF search and retrieval.',
  },
  {
    id: 'vision',
    capability: 'Image Understanding',
    modelName: 'Qwen2.5 VL 3B',
    sizeGb: 3.2,
    sizeLabel: '3.2 GB',
    required: false,
    description: 'Optional multimodal vision model for explaining screenshots, diagrams, and code.',
  },
];

export function formatEstimatedDownload(totalGb) {
  if (totalGb >= 1) {
    const rounded = totalGb >= 5.95 ? 6 : Number(totalGb.toFixed(1));
    return `~${rounded} GB`;
  }
  return `~${Math.round(totalGb * 1000)} MB`;
}
