/** Public destinations used by the app menu. */
export const PRODUCT_LINKS = {
  docs: 'https://openfilm.dev/docs/',
  github: 'https://github.com/Flowthread/CapyCutt',
  feedback: 'https://github.com/Flowthread/CapyCutt/issues/new/choose',
} as const;

export function communityChannels() {
  return [
    { id: 'github', href: 'https://github.com/Flowthread/CapyCutt/discussions' },
  ] as const;
}

export const CREATOR_HANDLE = 'Flowthread';

/** Direct profile URLs. */
export const CREATOR_CHANNELS = [
  { id: 'github', href: 'https://github.com/Flowthread' },
  { id: 'instagram', href: `https://www.instagram.com/${CREATOR_HANDLE}/` },
  { id: 'youtube', href: `https://www.youtube.com/@${CREATOR_HANDLE}` },
] as const;
