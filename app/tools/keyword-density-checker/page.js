import KeywordDensityChecker from '@/components/KeywordDensityChecker';
import ToolDescription from '@/components/ToolDescription';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'Keyword Density Checker | Toolmint',
  description: 'Analyze keyword frequency, density percentage, and top repeated words in your content. Free SEO keyword analysis tool.',
  keywords: 'keyword density checker, keyword frequency, SEO keyword analysis, content optimization',
};

const descriptionData = {
  title: 'Strategic Keyword Intelligence',
  description: 'The Toolmint Keyword Density Checker goes beyond simple word counting. It provides editorial-grade keyword analysis that helps writers, SEO specialists, and content strategists optimize their text for search engines without falling into the trap of keyword stuffing. Our algorithm intelligently filters common stop-words and focuses on meaningful content terms.',
  features: [
    { title: 'Density Percentage', desc: 'Get precise keyword density calculations that align with SEO best practices, helping you maintain the ideal 1-3% density range.' },
    { title: 'Top Word Analysis', desc: 'Instantly identify the most frequently used words in your content, revealing unintentional repetition and dominant themes.' },
  ],
};

const faqData = [
  { question: 'What is a good keyword density percentage?', answer: 'Most SEO experts recommend a keyword density between 1-3%. Going above 3% may be flagged as keyword stuffing by search engines, while below 0.5% may not provide enough signal for ranking.' },
  { question: 'Does this tool count keyword phrases or just single words?', answer: 'Currently, the tool analyzes single-word frequency. For multi-word keyword phrases, enter the exact phrase in the target keyword field to get its frequency and density.' },
  { question: 'Are stop words filtered from the top words list?', answer: 'Yes, common short words (under 3 characters) like "a", "an", "is", "in" are filtered from the top words analysis to show only meaningful content terms.' },
  { question: 'Is my content stored when I use this tool?', answer: 'No. All analysis runs entirely in your browser. Your text never leaves your device and is never sent to any server.' },
  { question: 'Can I analyze content from a file?', answer: 'Yes, you can upload .txt, .md, .csv, and .html files using the Upload button in the toolbar.' },
];

export default function KeywordDensityCheckerPage() {
  return (
    <>
      <KeywordDensityChecker />
      <ToolDescription
        title={descriptionData.title}
        description={descriptionData.description}
        features={descriptionData.features}
        currentSlug="keyword-density-checker"
      />
      <FAQ faqs={faqData} />
      <CTABanner />
    </>
  );
}
