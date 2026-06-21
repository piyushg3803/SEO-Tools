import CaseConverter from '@/components/CaseConverter';
import ToolDescription from '@/components/ToolDescription';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'Case Converter | Toolmint',
  description: 'Convert text to UPPERCASE, lowercase, Capitalize Words, Sentence case, or tOGGLE cASE instantly. Free online text case converter.',
  keywords: 'case converter, uppercase converter, lowercase converter, text case changer, capitalize text',
};

const descriptionData = {
  title: 'Precision Typography Control',
  description: 'The Toolmint Case Converter is an essential formatting utility for writers, developers, and content creators who need to quickly transform text case without manual re-typing. Whether you are standardizing headings, formatting code identifiers, or cleaning up copy-pasted content, our tool handles every conversion with zero-latency performance.',
  features: [
    { title: 'Five Conversion Modes', desc: 'Switch between UPPERCASE, lowercase, Capitalize Words, Sentence case, and tOGGLE cASE with a single click.' },
    { title: 'Instant Preview', desc: 'See your converted text immediately in the results panel with one-click copy to clipboard functionality.' },
  ],
};

const faqData = [
  { question: 'What case conversion options are available?', answer: 'We offer five modes: UPPERCASE (all caps), lowercase (all small), Capitalize Words (first letter of each word), Sentence case (first letter of each sentence), and tOGGLE cASE (inverts current casing).' },
  { question: 'Does it preserve special characters and numbers?', answer: 'Yes. Only alphabetic characters are affected by case conversion. Numbers, symbols, punctuation, and whitespace remain exactly as they are.' },
  { question: 'Can I convert text from a file?', answer: 'Currently, you can paste text directly or use the Paste button to pull from your clipboard. File upload support follows the same pattern as our other tools.' },
  { question: 'Is there a character limit?', answer: 'No. The conversion happens entirely in your browser, so there is no server-imposed limit. Extremely large texts (1M+ characters) may take a brief moment.' },
  { question: 'Is my text stored anywhere?', answer: 'No. All processing happens locally in your browser. Nothing is transmitted to any server.' },
];

export default function CaseConverterPage() {
  return (
    <>
      <CaseConverter />
      <ToolDescription
        title={descriptionData.title}
        description={descriptionData.description}
        features={descriptionData.features}
        currentSlug="case-converter"
      />
      <FAQ faqs={faqData} />
      <CTABanner />
    </>
  );
}
