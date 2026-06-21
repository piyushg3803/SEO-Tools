import MetaTagGenerator from '@/components/MetaTagGenerator';
import ToolDescription from '@/components/ToolDescription';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'Meta Tag Generator | Toolmint',
  description: 'Generate SEO-optimized HTML meta tags including title, description, keywords, author, charset, and robots directives.',
  keywords: 'meta tag generator, SEO meta tags, HTML meta tags, meta description generator',
};

const descriptionData = {
  title: 'SEO-Ready Meta Tags in Seconds',
  description: 'The Toolmint Meta Tag Generator helps you create properly formatted HTML meta tags that search engines use to understand and index your pages. Well-crafted meta tags improve click-through rates in search results, control how bots crawl your site, and ensure proper character encoding. Simply fill in the form fields and get production-ready HTML code instantly.',
  features: [
    { title: 'Complete Tag Suite', desc: 'Generates title, description, keywords, author, charset, viewport, and robots meta tags - everything needed for a properly configured HTML head.' },
    { title: 'Robots Control', desc: 'Fine-tune how search engines interact with your page by setting index/noindex and follow/nofollow directives directly from the form.' },
  ],
};

const faqData = [
  { question: 'What meta tags are most important for SEO?', answer: 'The title tag and meta description are the most impactful for SEO. The title tag directly affects rankings, while the meta description influences click-through rates in search results. Both should be unique for every page.' },
  { question: 'How long should my meta description be?', answer: 'Google typically displays 150-160 characters of a meta description. Keep it concise, compelling, and include your primary keyword naturally. Our tool does not enforce a limit, but shorter is better.' },
  { question: 'What charset should I choose?', answer: 'UTF-8 is the universal standard and works for virtually all languages and special characters. Only use alternatives (UTF-16, ISO-8859-1, Windows-1252) if you have a specific legacy requirement.' },
  { question: 'What do the robots directives mean?', answer: '"Index" allows search engines to include your page in results. "Follow" allows them to follow links on your page. Setting "noindex" hides the page from search results; "nofollow" prevents link equity from passing.' },
  { question: 'Where do I paste the generated tags?', answer: 'Copy the generated code and paste it inside the <head> section of your HTML document, before the closing </head> tag. Most CMS platforms also have dedicated fields for these values.' },
];

export default function MetaTagGeneratorPage() {
  return (
    <>
      <MetaTagGenerator />
      <ToolDescription title={descriptionData.title} description={descriptionData.description} features={descriptionData.features} currentSlug="meta-tag-generator" />
      <FAQ faqs={faqData} />
      <CTABanner />
    </>
  );
}
