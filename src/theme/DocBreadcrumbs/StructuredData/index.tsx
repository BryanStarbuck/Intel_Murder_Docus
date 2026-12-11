/**
 * Replaces the stock breadcrumb JSON-LD. The stock one had a single item whose URL
 * lacked the trailing slash (".../Virginia_Giuffre"), i.e. a URL that 301s; Google
 * wants every breadcrumb URL to be the canonical one. This emits
 * Home > Investigation > Page, all with trailing slashes.
 */
import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useDoc} from '@docusaurus/plugin-content-docs/client';

const SECTIONS: Record<string, string> = {
  'epstein-murders': 'Epstein Murders',
  'intelligence-service-murders': 'Intelligence Service Murders',
  'havana-syndrome': 'Havana Syndrome',
};

export default function DocBreadcrumbsStructuredData(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const {metadata} = useDoc();
  const site = siteConfig.url.replace(/\/$/, '');
  const withSlash = (p: string) => (p.endsWith('/') ? p : p + '/');

  const items: {name: string; item: string}[] = [{name: 'Home', item: site + '/'}];
  const section = metadata.permalink.split('/').filter(Boolean)[0];
  if (section && SECTIONS[section]) {
    items.push({name: SECTIONS[section], item: `${site}/${section}/`});
  }
  const pageUrl = site + withSlash(metadata.permalink);
  if (items[items.length - 1].item !== pageUrl) {
    items.push({name: metadata.title, item: pageUrl});
  }

  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.item,
    })),
  };
  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Head>
  );
}
