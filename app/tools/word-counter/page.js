import WordCounter from '@/components/WordCounter';
import ToolDescription from '@/components/ToolDescription';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'Word Counter | Toolmint',
  description: 'Count words, characters, sentences, and paragraphs instantly. Analyze your text with editorial precision using Toolmint.',
  keywords: 'word counter, character counter, sentence counter, text analysis, word count tool',
};

const descriptionData = {
  title: 'Professional Text Analysis',
  description: 'The Toolmint Word Counter is more than just a digit-tallying script. It is an editorial-grade analysis engine designed for writers, editors, and students who demand absolute precision in their technical specifications. Our tool utilizes advanced tokenization to differentiate between standard prose, hyphenated compounds, and alphanumeric sequences.',
  features: [
    { title: 'Real-Time Counting', desc: 'Experience zero-latency updates as you type, providing immediate feedback on word, character, and sentence counts.' },
    { title: 'Semantic Logic', desc: 'Our algorithm understands the nuances of punctuation, ensuring that your metadata doesn\'t skew your final word tally.' },
  ],
};

const faqData = [
  { question: 'How accurate is the word count compared to Microsoft Word?', answer: 'Our engine uses a standard white-space tokenization logic that aligns closely with major word processors, with enhanced detection for special characters and formatting markers. Results are within 99.9% accuracy for standard text.' },
  { question: 'Are my texts saved on your servers?', answer: 'No. All text analysis happens entirely in your browser using client-side JavaScript. Your content never leaves your device and is never transmitted to any server. Your privacy is our priority.' },
  { question: 'Does it count words in uploaded files?', answer: 'Yes, you can upload .txt, .md, .csv, and .html files. The tool extracts the text content from these files and performs the same comprehensive analysis as manually typed text.' },
  { question: 'Can it detect character counts including spaces?', answer: 'Absolutely. Our analysis provides both total character count (including spaces) and character count without spaces, giving you complete flexibility for different content requirements.' },
  { question: 'Is there a word limit for analysis?', answer: 'There is no hard limit. Since all processing happens locally in your browser, you can analyze documents of any size. However, extremely large documents (100,000+ words) may take slightly longer to process.' },
];

export default function WordCounterPage() {
  return (
    <>
      <WordCounter />
      <ToolDescription
        title={descriptionData.title}
        description={descriptionData.description}
        features={descriptionData.features}
        currentSlug="word-counter"
      />
      <FAQ faqs={faqData} />
      <CTABanner />
    </>
  );
}
