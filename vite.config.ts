import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { CANONICAL_ORIGIN } from './src/seo/seoConfig';
import { generateRobotsTxt } from './src/seo/ssrHtml';

function syncSeoArtifactsPlugin(): Plugin {
  const buildSeoFiles = () => {
    const rootDir = __dirname;
    const robotsTxt = generateRobotsTxt(CANONICAL_ORIGIN);

    const publicDir = path.join(rootDir, 'public');
    if (fs.existsSync(publicDir)) {
      fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
      const stalePublicSitemap = path.join(publicDir, 'sitemap.xml');
      if (fs.existsSync(stalePublicSitemap)) {
        fs.unlinkSync(stalePublicSitemap);
      }
    }

    const distDir = path.join(rootDir, 'dist');
    if (fs.existsSync(distDir)) {
      fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
      const staleDistSitemap = path.join(distDir, 'sitemap.xml');
      if (fs.existsSync(staleDistSitemap)) {
        fs.unlinkSync(staleDistSitemap);
      }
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
          navigateFallbackDenylist: [/^\/api\//, /^\/robots\.txt$/, /^\/sitemap\.xml$/, /^\/llms\.txt$/],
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
      minify: 'esbuild',
      cssMinify: true,
      sourcemap: false,
      target: 'esnext',
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('preload-helper') || id.includes('commonjsHelpers')) {
              return 'vendor-react';
            }
            if (id.includes('/src/data/allBlogPosts')) return 'data-blogs';
            if (id.includes('/src/data/evModels')) return 'data-ev-models';
            if (id.includes('node_modules')) {
              if (id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler')) {
                return 'vendor-react';
              }
              if (id.includes('lucide-react')) return 'vendor-icons';
              if (id.includes('leaflet')) return 'vendor-leaflet';
              if (id.includes('jszip')) return 'vendor-zip';
              if (id.includes('/d3') || id.includes('d3-')) return 'vendor-d3';
              if (id.includes('firebase')) return 'vendor-firebase';
              if (id.includes('@vis.gl/react-google-maps')) return 'vendor-maps';
            }
            return undefined;
          },
        },
      },
    },
  };
});
