import SitemapGenerator from '@/components/SitemapGenerator';
import ToolDescription from '@/components/ToolDescription';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'Sitemap Generator | Toolmint',
  description: 'Generate valid XML sitemaps with custom URL priorities and change frequencies. Download as a ready-to-upload XML file.',
  keywords: 'sitemap generator, XML sitemap, SEO sitemap, sitemap creator, search engine sitemap',
};

const descriptionData = {
  title: 'Structured Search Engine Discovery',
  description: 'The Toolmint Sitemap Generator creates properly formatted XML sitemaps that help search engines discover, crawl, and index your website pages efficiently. A sitemap acts as a roadmap for search engine bots, listing all important URLs along with metadata about each page - when it was last updated, how often it changes, and its relative priority. This is especially critical for large websites, new sites, or pages with poor internal linking.',
  features: [
    { title: 'Per-URL Configuration', desc: 'Set custom change frequency (daily, weekly, monthly) and priority (0.0-1.0) for each URL, giving search engines precise crawling guidance.' },
    { title: 'Instant XML Download', desc: 'Generate a standards-compliant XML sitemap and download it as a file - ready to upload to your server and submit to Google Search Console.' },
  ],
};

const faqData = [
  { question: 'What is an XML sitemap?', answer: 'An XML sitemap is a file that lists all important URLs on your website in a format that search engines can easily read. It includes metadata like last modification date, change frequency, and priority for each URL.' },
  { question: 'How do I submit my sitemap to Google?', answer: 'Upload the sitemap.xml file to your website root, then submit it through Google Search Console under "Sitemaps". You can also reference it in your robots.txt file with a Sitemap directive.' },
  { question: 'What priority values should I use?', answer: 'Priority ranges from 0.0 to 1.0. Use 1.0 for your homepage and most important pages, 0.8 for key category pages, 0.5-0.6 for regular content pages, and lower values for less important pages like legal notices.' },
  { question: 'What change frequency should I set?', answer: 'Set it based on how often the page content actually changes. "Daily" for blogs or news, "weekly" for product pages, "monthly" for about pages, and "yearly" for legal pages.' },
  { question: 'Is there a URL limit for sitemaps?', answer: 'The XML sitemap standard supports up to 50,000 URLs per file. Our tool is designed for smaller sitemaps. For very large sites, you would need a sitemap index file referencing multiple sitemap files.' },
];

export default function SitemapGeneratorPage() {
  return (
    <>
      <SitemapGenerator />
      <ToolDescription title={descriptionData.title} description={descriptionData.description} features={descriptionData.features} currentSlug="sitemap-generator" />
      <FAQ faqs={faqData} />
      <CTABanner />
    </>
  );
}
