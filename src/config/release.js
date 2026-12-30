/**
 * Centralized release and site configuration for DocuMind.
 *
 * Update this single file when publishing a new release —
 * all version labels, download links, checksums, and file sizes
 * across the website are derived from this configuration.
 */
export const RELEASE_CONFIG = {
  appName: 'DocuMind',
  tagline: 'Learn anywhere. Stay offline.',
  siteUrl: null, // Set to verified production HTTPS origin when deployed (no trailing slash)
  version: '1.0.0',
  platform: 'Windows x64',
  installerFilename: 'DocuMind-Setup.exe',
  installerSize: '145.68 MB',
  installerUrl:
    'https://github.com/shoum217-cpu/DocuMind/releases/download/v1.0.0/DocuMind-Setup.exe',
  releaseUrl: 'https://github.com/shoum217-cpu/DocuMind/releases/tag/v1.0.0',
  sha256: 'baad1fd9b420c999987fbc538d6592a10d613be1f877dccbf7081a14e8df488c',
  releaseStatus: 'available',
  releaseNote: 'Official public release',
  githubUrl: 'https://github.com/shoum217-cpu/DocuMind',
  githubIssuesUrl: 'https://github.com/shoum217-cpu/DocuMind/issues',
  githubBugUrl: 'https://github.com/shoum217-cpu/DocuMind/issues/new?labels=bug',
  githubFeatureUrl: 'https://github.com/shoum217-cpu/DocuMind/issues/new?labels=enhancement',
  releaseNotesPath: '/changelog',
  developerName: 'Shoumil Mandal',
  developerGithubUrl: 'https://github.com/shoum217-cpu',
  portfolioUrl: 'https://itsmeshoum.vercel.app/',
  linkedinUrl: 'https://www.linkedin.com/in/shoumil-mandal-742750379/',
};

export const isDownloadAvailable = Boolean(
  RELEASE_CONFIG.releaseStatus === 'available' && RELEASE_CONFIG.installerUrl
);

export const RELEASE_META = [
  RELEASE_CONFIG.platform,
  `v${RELEASE_CONFIG.version}`,
  RELEASE_CONFIG.installerSize,
]
  .filter(Boolean)
  .join(' · ');
