import JSONFormatter from '@/components/JSONFormatter';
import ToolDescription from '@/components/ToolDescription';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'JSON Formatter | Toolmint',
  description: 'Beautify, minify and validate JSON data instantly. Spot syntax errors with line and column numbers.',
  keywords: 'JSON formatter, JSON beautifier, JSON minifier, JSON validator, format JSON online',
};

const descriptionData = {
  title: 'Professional JSON Processing',
  description: 'The Toolmint JSON Formatter is an essential developer tool for working with JSON data. Whether you are debugging API responses, formatting configuration files, or compressing JSON payloads, our tool provides instant beautification, minification, and validation with detailed error reporting. Syntax errors are pinpointed to the exact line and column, saving you hours of debugging.',
  features: [
    { title: 'Dual-Mode Formatting', desc: 'Switch between Beautify (indented, readable) and Minify (compact, production-ready) modes with a single click.' },
    { title: 'Error Detection', desc: 'Invalid JSON is caught instantly with detailed error messages including the exact position, line number, and column where the parse failure occurred.' },
  ],
};

const faqData = [
  { question: 'What is the difference between beautify and minify?', answer: 'Beautify adds proper indentation and line breaks to make JSON human-readable. Minify removes all unnecessary whitespace to create the smallest possible output - ideal for API payloads and production configs.' },
  { question: 'How does validation work?', answer: 'When you click "Format JSON", the tool attempts to parse your input as JSON. If parsing fails, it displays a detailed error message with the exact position of the syntax error, including line and column numbers.' },
  { question: 'What JSON features are supported?', answer: 'The tool supports all standard JSON types: objects, arrays, strings, numbers, booleans, and null. It does not support JSON5 extensions like comments or trailing commas.' },
  { question: 'Can I format large JSON files?', answer: 'Yes. Since processing happens entirely in your browser, there are no server limits. Files up to several megabytes can be processed, though very large files may take a moment.' },
  { question: 'Is my data secure?', answer: 'Absolutely. All processing runs locally in your browser. Your JSON data is never transmitted to any server or stored anywhere.' },
];

export default function JSONFormatterPage() {
  return (
    <>
      <JSONFormatter />
      <ToolDescription title={descriptionData.title} description={descriptionData.description} features={descriptionData.features} currentSlug="json-formatter" />
      <FAQ faqs={faqData} />
      <CTABanner />
    </>
  );
}
