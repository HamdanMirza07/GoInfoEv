import type { BlogPost } from '../components/BlogsPage';

export type BlogLanguage = 'en';

export interface LanguageOption {
  id: BlogLanguage;
  label: string;
  sublabel: string;
  fontClass: string;
  dir: 'ltr';
}

export const BLOG_LANGUAGES: LanguageOption[] = [
  {
    id: 'en',
    label: 'English',
    sublabel: 'Standard',
    fontClass: 'font-sans',
    dir: 'ltr'
  }
];

export const UI_TRANSLATIONS = {
  en: {
    badge: 'Pakistan EV Intelligence & Knowledgebase',
    heroTitle: 'Electric Vehicle',
    heroHighlight: 'Expert Guides & Insights',
    heroSubtitle:
      'In-depth analytical articles, battery maintenance walkthroughs, NEPRA tariff analysis, and range optimization tips for Pakistani EV owners.',
    searchPlaceholder: 'Search articles by topic, battery type, or repair guide...',
    backToArticles: 'Back to All Articles',
    relatedToolPrompt: 'Try Related Interactive Tool:',
    shareBtn: 'Share Guide',
    keyTakeaways: 'Key Takeaways & Summary',
    articlesCount: 'Articles Collection',
    showingCategory: 'Showing Category',
    copiedNotice: 'Link Copied!',
    readArticle: 'Read Full Guide',
    closeBtn: 'Back to Blogs',
    authorLabel: 'Author',
    takeawaysTitle: 'Key Takeaways'
  }
} as const;

export function getTranslatedPost(post: BlogPost, _lang: BlogLanguage = 'en'): BlogPost {
  return post;
}
