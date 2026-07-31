export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "PixelMedia.space",
    "image": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630&q=80",
    "@id": "https://pixelmedia.space",
    "url": "https://pixelmedia.space",
    "telephone": "",
    "priceRange": "$$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Tallinn",
      "addressCountry": "EE"
    },
    "areaServed": ["GB", "EE", "Europe"],
    "description": "Elite Full-Stack Application Development and Data-Driven SEO Marketing.",
    "sameAs": [
      "https://github.com/rajankumar-ai"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}