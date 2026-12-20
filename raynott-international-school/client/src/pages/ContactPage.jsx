import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { ContactForm } from '../components/forms/ContactForm';
import { ContactInfoSection } from '../components/sections/ContactInfoSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import './ContactPage.css';

export default function ContactPage() {
  useDocumentMeta({
    title: 'Contact Us',
    description:
      'Contact Raynott International School in Kochi. View campus address, office hours, phone numbers, location map, and send a message.',
    path: '/contact',
  });

  return (
    <div className="contact-page">
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Raynott International School"
        subtitle="Reach out to our front office, admissions desk, or transport coordinator."
      />

      <section className="section">
        <div className="container stack-lg">
          <ContactInfoSection showMap />

          <div>
            <SectionHeading
              eyebrow="Write to Us"
              title="Send a Message"
              subtitle="Our administrative desk replies within one working day."
            />
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
