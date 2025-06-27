import Navigation from '@/components/landing/navigation';
import Footer from '@/components/landing/footer';

export default function TermsOfService() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 container py-12 md:py-24 lg:py-32">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-4xl font-bold font-headline text-primary">Terms of Service</h1>
          <p className="text-muted-foreground">Last Updated: {new Date().toLocaleDateString()}</p>

          <div className="space-y-6 text-muted-foreground">
            <p>
              Please read these Terms of Service ("Terms") carefully before using the CognEvo service ("Service") operated by CognEvo ("us", "we", or "our"). Your access to and use of the Service is conditioned upon your acceptance of and compliance with these Terms.
            </p>

            <h2 className="text-2xl font-bold text-foreground">1. Acceptance of Terms</h2>
            <p>By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you do not have permission to access the Service.</p>

            <h2 className="text-2xl font-bold text-foreground">2. User-Generated Content</h2>
            <p>
              Our Service allows you to post, link, store, share and otherwise make available certain information, including videos, audio, text, and documents ("User-Generated Content"). You are responsible for the User-Generated Content that you post to the Service, including its legality, reliability, and appropriateness.
            </p>
            <p>
              By posting User-Generated Content on or through the Service, you grant us a worldwide, non-exclusive, royalty-free, perpetual, irrevocable license to use, reproduce, modify, adapt, publish, translate, create derivative works from, distribute, and display such User-Generated Content in connection with operating and providing the Service.
            </p>
            <p>
              You represent and warrant that: (i) the User-Generated Content is yours (you own it) or you have the right to use it and grant us the rights and license as provided in these Terms, and (ii) the posting of your User-Generated Content on or through the Service does not violate the privacy rights, publicity rights, copyrights, contract rights or any other rights of any person.
            </p>
            
            <h2 className="text-2xl font-bold text-foreground">3. User Accounts</h2>
            <p>
              When you create an account with us, you guarantee that you are above the age of 18, and that the information you provide us is accurate, complete, and current at all times. You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password.
            </p>

            <h2 className="text-2xl font-bold text-foreground">4. Intellectual Property</h2>
            <p>
              The Service and its original content (excluding User-Generated Content), features and functionality are and will remain the exclusive property of CognEvo and its licensors.
            </p>

            <h2 className="text-2xl font-bold text-foreground">5. Termination</h2>
            <p>
              We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
            </p>

            <h2 className="text-2xl font-bold text-foreground">6. Limitation Of Liability</h2>
            <p>
              In no event shall CognEvo, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
            </p>
            
            <h2 className="text-2xl font-bold text-foreground">7. Disclaimer</h2>
            <p>
              Your use of the Service is at your sole risk. The Service is provided on an "AS IS" and "AS AVAILABLE" basis. The Service is provided without warranties of any kind, whether express or implied.
            </p>

            <h2 className="text-2xl font-bold text-foreground">8. Changes</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page.
            </p>

            <h2 className="text-2xl font-bold text-foreground">9. Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us at: <a href="mailto:contact@cognevo.com" className="text-primary hover:underline">contact@cognevo.com</a></p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
