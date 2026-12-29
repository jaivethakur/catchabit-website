import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        amazonPpc: resolve(import.meta.dirname, 'amazon-ppc-management.html'),
        amazonAccount: resolve(import.meta.dirname, 'amazon-account-management.html'),
        amazonListing: resolve(import.meta.dirname, 'amazon-listing-optimization.html'),
        freeAudit: resolve(import.meta.dirname, 'free-amazon-audit.html'),
        acosCalculator: resolve(import.meta.dirname, 'tools/amazon-acos-calculator.html'),
        aboutUs: resolve(import.meta.dirname, 'about-us.html'),
        caseStudies: resolve(import.meta.dirname, 'case-studies.html'),
        guides: resolve(import.meta.dirname, 'guides.html'),
        guideAcosSpike: resolve(import.meta.dirname, 'guides/amazon-acos-spike-flat-cpc.html'),
        guideBidMath: resolve(import.meta.dirname, 'guides/amazon-499-bid-ceiling-math.html'),
        guideRetailReadiness: resolve(import.meta.dirname, 'guides/amazon-retail-readiness-before-ads.html'),
        guideWeeklyReport: resolve(import.meta.dirname, 'guides/amazon-weekly-ppc-reporting-template.html'),
        privacy: resolve(import.meta.dirname, 'privacy-policy.html'),
        terms: resolve(import.meta.dirname, 'terms-and-conditions.html'),
        refund: resolve(import.meta.dirname, 'refund-policy.html'),
        notFound: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
});
