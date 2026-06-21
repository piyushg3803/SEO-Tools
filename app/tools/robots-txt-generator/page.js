import RobotsTxtGenerator from '@/components/RobotsTxtGenerator';
import ToolDescription from '@/components/ToolDescription';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'Robots.txt Generator | Toolmint',
  description: 'Build valid robots.txt files with allow/disallow rules, sitemap URL, and crawl delay settings. Download or copy instantly.',
  keywords: 'robots.txt generator, robots file creator, SEO robots.txt, crawl control',
};

const descriptionData = {
  title: 'Search Engine Crawl Control',
  description: 'The Toolmint Robots.txt Generator helps you create properly formatted robots.txt files that control how search engine crawlers interact with your website. A well-configured robots.txt file ensures that search engines index the right pages, respect your server resources, and discover your sitemap. Our tool supports multiple rules, user-agent targeting, and crawl delay settings.',
  features: [
    { title: 'Dynamic Rule Builder', desc: 'Add unlimited Allow and Disallow rules with an intuitive interface. Target specific paths like /admin/, /private/, or entire directories.' },
    { title: 'Download Ready', desc: 'Generate your robots.txt file and download it directly - ready to upload to your server root directory without any editing needed.' },
  ],
};

const faqData = [
  { question: 'What is a robots.txt file?', answer: 'A robots.txt file is a plain text file placed in your website root directory that tells search engine crawlers which pages they can and cannot access. It is the first file crawlers check before indexing your site.' },
  { question: 'Where should I upload the robots.txt file?', answer: 'Upload it to the root directory of your website so it is accessible at yourdomain.com/robots.txt. Most web hosts allow you to place files in the root via FTP or file manager.' },
  { question: 'What does User-Agent mean?', answer: 'User-Agent specifies which search engine bot the rules apply to. Using "*" means the rules apply to all bots. You can target specific bots like Googlebot or Bingbot for different crawl rules.' },
  { question: 'Should I include a sitemap URL?', answer: 'Yes! Including a Sitemap directive in your robots.txt helps search engines discover and crawl all your important pages. It is one of the easiest SEO wins.' },
  { question: 'Can robots.txt block pages from appearing in search results?', answer: 'Robots.txt controls crawling, not indexing. A disallowed page can still appear in search results if other pages link to it. To truly prevent indexing, use a "noindex" meta tag instead.' },
];

export default function RobotsTxtGeneratorPage() {
  return (
    <>
      <RobotsTxtGenerator />
      <ToolDescription title={descriptionData.title} description={descriptionData.description} features={descriptionData.features} currentSlug="robots-txt-generator" />
      <FAQ faqs={faqData} />
      <CTABanner />
    </>
  );
}
