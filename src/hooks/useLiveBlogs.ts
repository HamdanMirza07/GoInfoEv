import { useEffect, useMemo, useState } from 'react';
import { BLOG_CATEGORIES } from '../data/allBlogPosts';
import {
  CONTENT_UPDATED_EVENT,
  fetchBlogsStateFromServer,
  mergeBlogsList,
  readLocalBlogsState,
  StoredBlogsState,
} from '../utils/contentStore';

export function useLiveBlogs() {
  const [blogsState, setBlogsState] = useState<StoredBlogsState>(() => readLocalBlogsState());

  useEffect(() => {
    let active = true;
    const syncBlogs = async (force = false) => {
      const next = await fetchBlogsStateFromServer(force);
      if (active) setBlogsState(next);
    };
    void syncBlogs(false);

    const onUpdated = () => {
      void syncBlogs(true);
    };
    window.addEventListener(CONTENT_UPDATED_EVENT, onUpdated);
    return () => {
      active = false;
      window.removeEventListener(CONTENT_UPDATED_EVENT, onUpdated);
    };
  }, []);

  const articles = useMemo(() => mergeBlogsList(blogsState), [blogsState]);

  const categories = useMemo(() => {
    const base: string[] = [...BLOG_CATEGORIES];
    const seen = new Set<string>(base);
    for (const post of articles) {
      const cat = String(post.category || '').trim();
      if (cat && !seen.has(cat)) {
        seen.add(cat);
        base.push(cat);
      }
    }
    return base;
  }, [articles]);

  const getCategoryCount = (cat: string) =>
    cat === 'All' ? articles.length : articles.filter((p) => p.category === cat).length;

  return {
    blogsState,
    articles,
    totalBlogsCount: articles.length,
    categories,
    getCategoryCount,
  };
}
