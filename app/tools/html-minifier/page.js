import HTMLMinifier from '@/components/HTMLMinifier';
import ToolDescription from '@/components/ToolDescription';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'HTML Minifier | Toolmint',
  description: 'Compress HTML code by removing comments, whitespace, and unnecessary characters. See compression percentage instantly.',
  keywords: 'HTML minifier, HTML compressor, minify HTML, compress HTML, reduce file size',
};

const descriptionData = {
  title: 'High-Performance HTML Compression',
  description: 'The Toolmint HTML Minifier strips unnecessary characters from your HTML code without affecting functionality. By removing comments, collapsing whitespace, and eliminating redundant formatting, our tool can significantly reduce file sizes - improving page load times and Core Web Vitals scores. Every byte matters for SEO, and minified HTML is a quick win for any website.',
  features: [
    { title: 'Smart Compression', desc: 'Removes HTML comments, collapses whitespace between tags, and trims unnecessary spaces while preserving the structural integrity of your markup.' },
    { title: 'Instant Metrics', desc: 'See original size, minified size, and exact compression percentage immediately - so you know exactly how much you are saving.' },
  ],
};

const faqData = [
  { question: 'Will minification break my HTML?', answer: 'No. Our minifier only removes characters that have no effect on how browsers render your page - comments, extra whitespace, and redundant spaces. The HTML structure and functionality remain identical.' },
  { question: 'How much compression can I expect?', answer: 'Typical compression ranges from 10-40% depending on how much whitespace and comments exist in your source HTML. Well-formatted code with lots of indentation will see the highest savings.' },
  { question: 'Does it minify inline CSS or JavaScript?', answer: 'Currently, the tool focuses on HTML-level minification (whitespace, comments, tag spacing). Inline CSS and JavaScript within the HTML are preserved as-is. For CSS/JS minification, use dedicated tools.' },
  { question: 'Can I upload HTML files?', answer: 'Yes. Click the Upload button to load .html, .htm, or .txt files directly. The tool will process the file content and show the minified output.' },
  { question: 'Is my code stored on any server?', answer: 'No. All processing happens entirely in your browser using client-side JavaScript. Your code never leaves your device.' },
];

export default function HTMLMinifierPage() {
  return (
    <>
      <HTMLMinifier />
      <ToolDescription title={descriptionData.title} description={descriptionData.description} features={descriptionData.features} currentSlug="html-minifier" />
      <FAQ faqs={faqData} />
      <CTABanner />
    </>
  );
}
