import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { EV_MODELS } from './src/data/evModels';
import { ALL_BLOG_POSTS } from './src/data/allBlogPosts';
import { CANONICAL_ORIGIN } from './src/seo/seoConfig';
import { generateRobotsTxt, generateSitemapXml } from './src/seo/ssrHtml';

function syncSeoArtifactsPlugin(): Plugin {
  const buildSeoFiles = () => {
    const rootDir = __dirname;
    let models = EV_MODELS;
    const customCatPath = path.join(rootDir, 'custom_catalog.json');
    try {
      if (fs.existsSync(customCatPath)) {
        const parsed = JSON.parse(fs.readFileSync(customCatPath, 'utf-8'));
        if (Array.isArray(parsed) && parsed.length > 0) {
          models = parsed;
        }
      }
    } catch {
      // fallback to EV_MODELS
    }

    let mergedBlogs = ALL_BLOG_POSTS;
    const customBlogsPath = path.join(rootDir, 'custom_blogs.json');
    try {
      if (fs.existsSync(customBlogsPath)) {
        const parsedBlogs = JSON.parse(fs.readFileSync(customBlogsPath, 'utf-8'));
        const deletedSet = new Set<string>(Array.isArray(parsedBlogs?.deletedIds) ? parsedBlogs.deletedIds : []);
        const customMap = new Map<string, any>();
        for (const b of Array.isArray(parsedBlogs?.customBlogs) ? parsedBlogs.customBlogs : []) {
          if (b && b.id && !deletedSet.has(b.id)) customMap.set(b.id, b);
        }
        const baseFiltered = ALL_BLOG_POSTS.filter((b) => !deletedSet.has(b.id) && !customMap.has(b.id));
        mergedBlogs = [...Array.from(customMap.values()), ...baseFiltered];
      }
    } catch {
      // fallback to ALL_BLOG_POSTS
    }

    const sitemapXml = generateSitemapXml(models, mergedBlogs, CANONICAL_ORIGIN);
    const robotsTxt = generateRobotsTxt(CANONICAL_ORIGIN);

    const publicDir = path.join(rootDir, 'public');
    if (fs.existsSync(publicDir)) {
      fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
      fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
    }

    const distDir = path.join(rootDir, 'dist');
    if (fs.existsSync(distDir)) {
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
      fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
    }
  };

  return {
    name: 'goinfoev-sync-seo-artifacts',
    buildStart() {
      buildSeoFiles();
    },
    closeBundle() {
      buildSeoFiles();
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      syncSeoArtifactsPlugin(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
        manifest: {
          id: '/',
          name: 'GoInfoEV - Electric Vehicle Hub & Calculators',
          short_name: 'GoInfoEV',
          description: 'Electric mobility platform, fleet catalog, and advanced EV calculators for Pakistan.',
          theme_color: '#071B2B',
          background_color: '#F5F8F6',
          display: 'standalone',
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
          ],
        },
        selfDestroying: true,
        devOptions: {
          enabled: false,
          type: 'module',
        },
        workbox: {
          cleanupOutdatedCaches: true,
          skipWaiting: true,
          clientsClaim: true,
          navigateFallbackDenylist: [/^\/api\//, /^\/robots\.txt$/, /^\/sitemap\.xml$/],
        },
      }),
    ],
    define: {
      'process.env.GOOGLE_MAPS_PLATFORM_KEY': JSON.stringify(
        process.env.VITE_GOOGLE_MAPS_API_KEY ||
          process.env.GOOGLE_MAPS_PLATFORM_KEY ||
          process.env.GOOGLE_MAPS_API_KEY ||
          ''
      )
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    build: {
      sourcemap: false,
      target: 'esnext',
    },
  };
});
