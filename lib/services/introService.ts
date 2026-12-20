import { ensureMarkedInstance } from '@/lib/services/markedService';
import config from '@/content/config.json';

const introductions = config.introductions;

interface Introduction {
  title: string;
  body?: string;
  content: string;
  media?: string;
  fallbackMedia?: string;
}

function parseIntro(introduction: (typeof introductions)[number]): Introduction {
  const marked = ensureMarkedInstance();

  if ('content' in introduction && introduction.content) {
    return introduction as Introduction;
  }

  return {
    title: introduction.title,
    content: (marked.parseInline(introduction.body || '') as string) || '',
    media: introduction.media,
    fallbackMedia: introduction.fallbackMedia,
  };
}

export async function getIntros() {
  return introductions.map((introduction) => parseIntro(introduction));
}
