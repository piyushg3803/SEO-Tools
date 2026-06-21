import SlugGenerator from '@/components/SlugGenerator';
import ToolDescription from '@/components/ToolDescription';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'Slug Generator | Toolmint',
  description: 'Generate clean, SEO-friendly URL slugs from any title or text. Choose between hyphen and underscore separators.',
  keywords: 'slug generator, URL slug, SEO friendly URL, permalink generator, URL converter',
};

const descriptionData = {
  title: 'SEO-Optimized URL Slugs',
  description: 'The Toolmint Slug Generator transforms any page title, heading, or text into a clean, search-engine-friendly URL slug. Well-crafted slugs are a critical on-page SEO factor - they help search engines understand your page content and improve click-through rates by providing human-readable URLs. Our tool handles Unicode characters, special symbols, and edge cases to produce consistently clean output.',
  features: [
    { title: 'Smart Normalization', desc: 'Automatically strips accents, removes special characters, and collapses separators to produce the cleanest possible slug every time.' },
    { title: 'Dual Separator Modes', desc: 'Choose between hyphens (-) for standard URLs or underscores (_) for technical paths and file naming conventions.' },
  ],
};

const faqData = [
  { question: 'What is a URL slug?', answer: 'A URL slug is the part of a web address that comes after the domain name and identifies a specific page. For example, in "example.com/seo-tools", the slug is "seo-tools". Good slugs are short, descriptive, and use hyphens to separate words.' },
  { question: 'Which separator should I use - hyphen or underscore?', answer: 'Google recommends hyphens (-) for URL slugs as they treat hyphens as word separators. Underscores are better for file names and technical identifiers. For SEO purposes, always prefer hyphens.' },
  { question: 'Does it handle special characters and accents?', answer: 'Yes. The tool normalizes Unicode characters (like e ? e, n ? n), removes all special characters, and produces clean ASCII-only slugs.' },
  { question: 'Is there a length recommendation for slugs?', answer: 'SEO best practice suggests keeping slugs under 60 characters. Focus on 3-5 key words that describe the page content. Our tool shows the character count to help you stay within limits.' },
  { question: 'Can I use this for file naming?', answer: 'Absolutely. Switch to the underscore separator mode to generate clean file names suitable for code projects, assets, and technical documentation.' },
];

export default function SlugGeneratorPage() {
  return (
    <>
      <SlugGenerator />
      <ToolDescription title={descriptionData.title} description={descriptionData.description} features={descriptionData.features} currentSlug="slug-generator" />
      <FAQ faqs={faqData} />
      <CTABanner />
    </>
  );
}
