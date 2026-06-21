import PasswordGenerator from '@/components/PasswordGenerator';
import ToolDescription from '@/components/ToolDescription';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'Password Generator | Toolmint',
  description: 'Generate strong, secure passwords with customizable length and character types. Visual strength indicator included.',
  keywords: 'password generator, secure password, random password, strong password generator',
};

const descriptionData = {
  title: 'Cryptographically Inspired Passwords',
  description: 'The Toolmint Password Generator creates strong, randomized passwords that resist brute-force and dictionary attacks. With fine-grained control over length and character composition, you can generate passwords that meet any security policy - from corporate IT requirements to personal account protection. Every password is generated entirely in your browser with no server interaction.',
  features: [
    { title: 'Visual Strength Meter', desc: 'Instantly assess password strength with our color-coded indicator that evaluates length, character diversity, and overall complexity.' },
    { title: 'Guaranteed Diversity', desc: 'When multiple character types are selected, the generator ensures at least one character from each type is included, then shuffles for randomness.' },
  ],
};

const faqData = [
  { question: 'How are the passwords generated?', answer: 'Passwords are generated using Math.random() in your browser. For each selected character type (uppercase, lowercase, numbers, symbols), at least one character is guaranteed, then the remaining length is filled randomly and the result is shuffled.' },
  { question: 'Are generated passwords stored anywhere?', answer: 'No. Everything happens locally in your browser. No passwords are ever transmitted to any server or stored in any database. Once you navigate away, the password is gone unless you copied it.' },
  { question: 'What makes a strong password?', answer: 'A strong password is at least 12 characters long and includes a mix of uppercase letters, lowercase letters, numbers, and special symbols. Our strength meter evaluates all these factors.' },
  { question: 'What password length should I use?', answer: 'For most purposes, 16 characters is ideal. For high-security accounts (banking, email), use 20+ characters. Our tool supports up to 64 characters.' },
  { question: 'Can I exclude confusing characters like 0/O or 1/l?', answer: 'Not yet - this is a planned feature. Currently, all characters in each category are included in the generation pool.' },
];

export default function PasswordGeneratorPage() {
  return (
    <>
      <PasswordGenerator />
      <ToolDescription title={descriptionData.title} description={descriptionData.description} features={descriptionData.features} currentSlug="password-generator" />
      <FAQ faqs={faqData} />
      <CTABanner />
    </>
  );
}
