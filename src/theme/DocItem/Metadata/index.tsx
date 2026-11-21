/**
 * Wraps the stock DocItem/Metadata (title, description, keywords, image, canonical)
 * and adds what Docusaurus does not emit itself:
 *
 *  - og:type "article" + article:modified_time on profile pages (Details/).
 *  - schema.org Article JSON-LD whose `about` is the Person the profile covers,
 *    so Google can tie "Virginia Giuffre" queries to the page as an entity page.
 *  - frontMatter.canonical_url: for a page that duplicates another profile, points
 *    the canonical (and og:url) at the profile that should rank. Keep such pages out
 *    of sitemap.xml too (NON_CANONICAL_PAGES in docusaurus.config.ts).
 */
import React, {type ReactNode} from 'react';
import Metadata from '@theme-original/DocItem/Metadata';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useDoc} from '@docusaurus/plugin-content-docs/client';

type FrontMatterExtra = {canonical_url?: string; image?: string};

export default function MetadataWrapper(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const {metadata, frontMatter, assets} = useDoc();
  const fm = frontMatter as typeof frontMatter & FrontMatterExtra;

  const site = siteConfig.url.replace(/\/$/, '');
  const pageUrl = site + metadata.permalink;
  const canonical = fm.canonical_url || pageUrl;
  const isProfile = metadata.permalink.includes('/Details/');

  const rawImage = assets.image ?? fm.image ?? siteConfig.themeConfig.image;
  const image =
    typeof rawImage === 'string'
      ? /^https?:\/\//.test(rawImage)
        ? rawImage
        : site + '/' + rawImage.replace(/^\//, '')
      : undefined;

  const modified = metadata.lastUpdatedAt
    ? new Date(metadata.lastUpdatedAt).toISOString()
    : undefined;

  const org = {
    '@type': 'Organization',
    name: 'Intelligence Murders',
    url: site + '/',
  };

  const jsonLd = isProfile
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: metadata.title,
        name: metadata.title,
        description: metadata.description,
        url: canonical,
        mainEntityOfPage: {'@type': 'WebPage', '@id': canonical},
        inLanguage: 'en',
        ...(image ? {image: [image]} : {}),
        ...(modified ? {dateModified: modified} : {}),
        author: org,
        publisher: org,
        isPartOf: {'@type': 'WebSite', name: 'Intelligence Murders', url: site + '/'},
        about: {'@type': 'Person', name: metadata.title},
      }
    : null;

  return (
    <>
      <Metadata />
      <Head>
        {fm.canonical_url && <link rel="canonical" href={fm.canonical_url} />}
        {fm.canonical_url && <meta property="og:url" content={fm.canonical_url} />}
        {isProfile && <meta property="og:type" content="article" />}
        {isProfile && modified && (
          <meta property="article:modified_time" content={modified} />
        )}
        {jsonLd && (
          <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        )}
      </Head>
    </>
  );
}
