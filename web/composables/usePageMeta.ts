// title / description / canonical / og ของหน้าเนื้อหา (คู่มือ, เกี่ยวกับเรา ฯลฯ) ในที่เดียว
export function usePageMeta(o: { title: string; description: string; path: string; article?: boolean }) {
  const url = `https://bangkokflood.com${o.path}`
  useHead({
    title: `${o.title} | Bangkok Flood Watch`,
    meta: [
      { name: 'description', content: o.description },
      { property: 'og:title', content: o.title },
      { property: 'og:description', content: o.description },
      { property: 'og:url', content: url },
      { property: 'og:type', content: o.article ? 'article' : 'website' },
    ],
    link: [{ rel: 'canonical', href: url }],
    script: o.article
      ? [{
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: o.title,
            description: o.description,
            inLanguage: 'th',
            mainEntityOfPage: url,
            datePublished: '2026-12-05',
            dateModified: '2026-12-05',
            author: { '@type': 'Organization', name: 'Bangkok Flood Watch', url: 'https://bangkokflood.com/about/' },
            publisher: { '@type': 'Organization', name: 'Bangkok Flood Watch', url: 'https://bangkokflood.com/' },
          }),
        }]
      : [],
  })
}
