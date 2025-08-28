"use client";
import { SiteThemeProvider } from '@/components/sections/ThemeProvider';
import SimpleHero from '@/components/sections/layouts/hero/SimpleHero';
import MinimalAbout from '@/components/sections/layouts/about/MinimalAbout';
import PricingBento from '@/components/bento/PricingBento';
import SimpleKPIBento from '@/components/bento/SimpleKPIBento';
import LogoFooter from '@/components/sections/layouts/footer/LogoFooter';
import GradientFooter from '@/components/sections/layouts/footer/GradientFooter';
import BubbleButton from '@/components/buttons/BubbleButton';

const Home = () => {
  const handleContactClick = () => {
    alert('Contact form submission');
  };

  return (
    <SiteThemeProvider theme={{ styleVariant: 'funAndTrendy', colorTemplate: 1, textAnimation: 'slide' }}>
      <section id="hero" className="bg-gradient-to-br from-[#FFFFFF] to-[#F7F8FB] py-16">
        <SimpleHero title="Your Brand Title" description="Your brand description goes here." primaryButtonText="Get Started" secondaryButtonText="Learn More" />
      </section>
      <section id="about" className="py-16">
        <MinimalAbout description="Here is a brief introduction of the brand and its mission." />
      </section>
      <section id="offerings" className="py-16">
        <PricingBento items={
          [
            { badge: 'Basic', price: '$10', features: ['Feature 1', 'Feature 2'] },
            { badge: 'Pro', price: '$20', features: ['Feature 1', 'Feature 2', 'Feature 3'] },
          ]
        } />
      </section>
      <section id="testimonials" className="py-16">
        <div className="text-center">
          <h2 className="text-3xl font-semibold mb-4">Testimonials</h2>
          <blockquote className="text-lg italic">“This service changed my life!” - Jane Doe</blockquote>
          <blockquote className="text-lg italic">“Highly recommend to everyone.” - John Smith</blockquote>
        </div>
      </section>
      <section id="terms" className="py-16">
        <div>
          <h3 className="font-semibold mb-2">Terms and Conditions</h3>
          <p>Summarize your terms here. Read the full terms <a href="#">here</a>.</p>
        </div>
      </section>
      <section id="policy" className="py-16">
        <div>
          <h3 className="font-semibold mb-2">Privacy Policy</h3>
          <p>We value your privacy. Here are the data handling bullet points...</p>
        </div>
      </section>
      <section id="contact" className="py-16">
        <div>
          <h3 className="font-semibold mb-4">Contact Us</h3>
          <form className="flex flex-col gap-4">
            <input type="text" placeholder="Name" className="border rounded p-2" required />
            <input type="email" placeholder="Email" className="border rounded p-2" required />
            <textarea placeholder="Message" className="border rounded p-2" required></textarea>
            <div className="flex items-center">
              <input type="checkbox" id="privacyConsent" className="mr-2" required />
              <label htmlFor="privacyConsent">I consent to the privacy policy.</label>
            </div>
            <BubbleButton text="Submit" onClick={handleContactClick} className="bg-[#0F7BFF] text-white" />
          </form>
        </div>
      </section>
      <footer className="bg-[#F3F4F6] py-4">
        <LogoFooter columns={
            [
              {
                title: 'Social Media',
                items: [
                  { label: 'Privacy Policy', onClick: () => alert('View Privacy Policy') },
                  { label: 'Terms of Service', onClick: () => alert('View Terms') }
                ]
              }
            ]
          } />
        <GradientFooter items={
            [
              { label: 'Privacy Policy', onClick: () => alert('View Privacy Policy') },
              { label: 'Terms of Service', onClick: () => alert('View Terms') }
            ]
          } />
      </footer>
    </SiteThemeProvider>
  );
};

export default Home;