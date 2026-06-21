import LoremIpsumGenerator from '@/components/LoremIpsumGenerator';
import ToolDescription from '@/components/ToolDescription';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'Lorem Ipsum Generator | Toolmint',
  description: 'Generate placeholder lorem ipsum text by words, sentences, or paragraphs. Free dummy text generator for designers and developers.',
  keywords: 'lorem ipsum generator, placeholder text, dummy text generator, filler text',
};

const descriptionData = {
  title: 'Professional Placeholder Content',
  description: 'The Toolmint Lorem Ipsum Generator produces high-quality placeholder text for designers, developers, and content strategists. Unlike basic generators that repeat the same block, our engine randomizes sentence structures while maintaining the classical Latin vocabulary, giving your mockups a more natural and realistic appearance.',
  features: [
    { title: 'Three Generation Modes', desc: 'Generate by exact word count, number of sentences, or number of paragraphs - giving you precise control over content length.' },
    { title: 'Statistical Feedback', desc: 'Instantly see word count, character count, sentence count, and paragraph count for your generated text in the metrics panel.' },
  ],
};

const faqData = [
  { question: 'What is Lorem Ipsum text?', answer: 'Lorem Ipsum is scrambled Latin text derived from Cicero\'s "De Finibus Bonorum et Malorum" (45 BC). It has been the industry standard for placeholder text since the 1500s, used by typesetters and now by web designers.' },
  { question: 'Can I generate a specific number of words?', answer: 'Yes. Switch to "Words" mode and enter your desired count. The generator will produce exactly that many words of Lorem Ipsum text.' },
  { question: 'Is the generated text randomized?', answer: 'Yes. While the vocabulary comes from the classical Lorem Ipsum corpus, sentence lengths and word order are randomized for each generation, giving you unique content every time.' },
  { question: 'Can I copy the generated text?', answer: 'Absolutely. Use the Copy button in the toolbar or the Copy button in the results header to copy the generated text to your clipboard instantly.' },
  { question: 'Is there a maximum generation limit?', answer: 'You can generate up to 100 units (words, sentences, or paragraphs) per generation. Since everything runs locally in your browser, there are no server limitations.' },
];

export default function LoremIpsumGeneratorPage() {
  return (
    <>
      <LoremIpsumGenerator />
      <ToolDescription
        title={descriptionData.title}
        description={descriptionData.description}
        features={descriptionData.features}
        currentSlug="lorem-ipsum-generator"
      />
      <FAQ faqs={faqData} />
      <CTABanner />
    </>
  );
}
