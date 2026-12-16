export default function StructuredData({ route, faqs, pricing }) {
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${route.source} to ${route.target} migration`,
      serviceType: 'Accounting data migration',
      url: route.url,
      provider: { '@type': 'Organization', name: 'WOW BookSwitch', url: 'https://wowbookswitch.com' },
      offers: { '@type': 'Offer', price: String(pricing.basePerFile), priceCurrency: 'USD', description: 'Per company file, including the current fiscal year and three prior years.' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', 'https://wowbookswitch.com'], ['Services', 'https://wowbookswitch.com/services'], [`${route.source} to ${route.target}`, route.url]]
        .map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
