import ContactSection, { ContactList } from '../components/ContactSection';
import { usePageTitle } from '../hooks/usePageTitle';

const Contact = () => {
  usePageTitle('Contact');

  return (
    <>
      <header className="max-w-[52rem] pb-12 md:pb-16">
        <p className="eyebrow m-0">Contact</p>
        <h1 className="display-lg mt-5 mb-0">
          Let's build something <em>useful</em> together.
        </h1>
        <p className="lead mt-6 mb-0 max-w-[58ch]">
          I'm open to internships, collaboration and backend or full-stack engineering roles.
        </p>
      </header>

      <ContactList />

      <div className="mt-16 md:mt-24">
        <ContactSection title="The quickest way to reach me is email." />
      </div>
    </>
  );
};

export default Contact;
