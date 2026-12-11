import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const siteUrl = process.env.DOCUSAURUS_URL ?? "https://intelligencemurders.com";
const baseUrl = process.env.DOCUSAURUS_BASE_URL ?? "/";

// See the Epstein docs `exclude` below.
const EPSTEIN_DUPLICATES_OF_INTEL = [
  "Aaron_Swartz",
  "Diana_Spencer",
  "Isaac_Kappy",
  "Jenny_Moore",
  "Seth_Rich",
];

// Epstein profiles that duplicate an Intel profile but are still built. Their frontmatter
// sets canonical_url to the Intel profile (src/theme/DocItem/Metadata), so they are kept
// out of the sitemap: a sitemap must list only canonical URLs.
const NON_CANONICAL_PAGES = [
  "/epstein-murders/Details/Edmund_Safra/",
  "/epstein-murders/Details/Gary_Webb_Journalist/",
  "/epstein-murders/Details/Nikolai_Mushegian/",
];

const config: Config = {
  // Brand suffix appended to every <title> ("Virginia Giuffre | Intelligence Murders").
  // Kept short and matching the domain so profile titles are not truncated in Google
  // and navigational searches for the site name match. The homepage sets its own long title.
  title: "Intelligence Murders",
  tagline: "Intelligence Service Murdering Americans",
  favicon: "img/favicon.ico",

  future: {
    v4: true,
  },

  markdown: {
    format: "detect",
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  url: siteUrl,
  baseUrl,
  trailingSlash: true,

  organizationName: "BryanStarbuck",
  projectName: "Intel_Murder_Docus",

  onBrokenLinks: "throw",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'google-site-verification',
        content: 'dyttroI7C_kCpqpCQZrZ7juCWmwAhVK1Ri3ZaVIDsaU',
      },
    },
    // NOTE: do NOT add a site-wide <link rel="canonical"> here.
    // Docusaurus emits a correct per-page canonical automatically.
    // A global canonical here overrides every page's canonical to the
    // homepage, causing Google to treat all pages as "Alternate page
    // with proper canonical tag" and stop indexing them.
    {
      tagName: 'meta',
      attributes: {
        name: 'robots',
        content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'author',
        content: 'Intelligence Murders Investigation',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        property: 'og:site_name',
        content: 'Intelligence Murders',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'twitter:site',
        content: '@HolonCitizen',
      },
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Intelligence Murders',
        alternateName: 'Intelligence Service Murdering Americans',
        url: siteUrl + '/',
        description:
          'Investigative archive documenting 250+ suspicious deaths linked to intelligence agencies (CIA, MI6, Mossad, KGB/FSB/GRU, DINA, ISI) and the Jeffrey Epstein network — journalists, scientists, activists, witnesses, and elected leaders. Sourced research, timelines, cross-references.',
        inLanguage: 'en',
      }),
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Intelligence Murders',
        url: siteUrl + '/',
        logo: siteUrl + '/img/logo.svg',
        sameAs: [
          'https://uapmurders.com/',
        ],
      }),
    },
  ],

  clientModules: [require.resolve("./src/clientModules/ipfsVideoFallback.js")],

  presets: [
    [
      "classic",
      {
        docs: {
          path: "docs/Epstein",
          routeBasePath: "epstein-murders",
          sidebarPath: "./sidebarsEpstein.ts",
          exclude: [
            "**/CLAUDE.md", "**/claude.md", "**/README.md", "**/README.mdx",
            // Duplicates of Intel profiles. Deleted on 2026-05-07 (commit 4442c11, merged into the
            // Intel profile) and accidentally re-added on 2026-06-03. cloudfront-function.js 301s
            // these URLs to /intelligence-service-murders/Details/{Name}/, so building them only put
            // redirecting URLs in sitemap.xml ("Page with redirect" in Search Console).
            // Merge anything new in them into the Intel profile, then delete the files.
            ...EPSTEIN_DUPLICATES_OF_INTEL.map((n) => `Details/${n}.md`),
          ],
          showLastUpdateTime: true,
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
        sitemap: {
          lastmod: "date",
          changefreq: "weekly",
          priority: 0.7,
          ignorePatterns: ["/tags/**", "/404", "/404.html", "/404/", "/search/**", ...NON_CANONICAL_PAGES],
          filename: "sitemap.xml",
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "intelligence-service-murders",
        path: "docs/Intel",
        routeBasePath: "intelligence-service-murders",
        sidebarPath: "./sidebarsIntelligence.ts",
        exclude: ["**/CLAUDE.md", "**/claude.md", "**/README.md", "**/README.mdx"],
        showLastUpdateTime: true,
      },
    ],
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "havana-syndrome",
        path: "docs/Havana_Syndrome",
        routeBasePath: "havana-syndrome",
        sidebarPath: "./sidebarsHavanaSyndrome.ts",
        exclude: ["**/CLAUDE.md", "**/claude.md", "**/README.md", "**/README.mdx"],
        showLastUpdateTime: true,
      },
    ],
  ],

  themeConfig: {
    image: "img/cover.jpeg",
    metadata: [
      // Default for the homepage and index pages; profile pages override it with "article"
      // in src/theme/DocItem/Metadata.
      { property: "og:type", content: "website" },
      {
        name: "description",
        content:
          "Investigative archive of 250+ suspicious deaths connected to intelligence services (CIA, MI6, Mossad, KGB/FSB/GRU, DINA, ISI) and the Jeffrey Epstein network — journalists, scientists, activists, witnesses, and elected leaders.",
      },
      {
        name: "keywords",
        content:
          "intelligence service murders, CIA assassinations, MI6, Mossad, KGB, FSB, GRU, DINA, ISI, Jeffrey Epstein, Ghislaine Maxwell, political assassinations, journalist murders, scientist murders, Operation Condor, Church Committee, COINTELPRO, suspicious deaths, declassified documents, intelligence agencies, whistleblowers",
      },
      // NOTE: do NOT put og:url, og:title, og:description, og:image or twitter:title /
      // twitter:description here. themeConfig.metadata is emitted on EVERY page and overrides
      // Docusaurus's per-page values: before 2026-11-21 every profile told Google, X and
      // Facebook that its URL was the homepage and its title was the site title.
      // Docusaurus emits correct per-page og:url / og:title / og:description / og:image itself.
    ],
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Intel Murdering Americans",
      logo: {
        alt: "Site Logo",
        src: "img/logo.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "sidebar",
          position: "left",
          label: "Epstein Murders",
        },
        {
          type: "docSidebar",
          sidebarId: "sidebar",
          position: "left",
          label: "Intelligence Service Murders",
          docsPluginId: "intelligence-service-murders",
        },
        {
          type: "docSidebar",
          sidebarId: "sidebar",
          position: "left",
          label: "Havana Syndrome",
          docsPluginId: "havana-syndrome",
        },
      ],
    },
    footer: {
      style: "dark",
      copyright: `Copyright © ${new Date().getFullYear()} ACT 3 AI, Inc. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
