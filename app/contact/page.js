import ContactForm from '@/components/ContactForm';
import '@/components/StaticPages.css';

export const metadata = {
  title: 'Contact Toolmint | Feedback & Support',
  description: 'Get in touch with Toolmint for feedback, support requests, bug reports, or suggestions related to our free online tools.',
  keywords: 'contact Toolmint, feedback, support, bug report, suggestions, free tools',
};

export default function ContactPage() {
  return (
    <>
      <section className="static-page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Have feedback, suggestions, or found an issue? We&apos;d love to hear from you.</p>
        </div>
      </section>

      <section className="static-content">
        <div className="static-content-inner">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
