import Navigation from '@/components/landing/navigation';
import Footer from '@/components/landing/footer';

export default function PrivacyPolicy() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 container py-12 md:py-24 lg:py-32">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-4xl font-bold font-headline text-primary">Privacy Policy</h1>
          <p className="text-muted-foreground">Last Updated: July 29, 2024</p>

          <div className="space-y-6 text-muted-foreground">
            <p>
              CognEvo ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services.
            </p>

            <h2 className="text-2xl font-bold text-foreground">1. Information We Collect</h2>
            <p>We may collect information about you in a variety of ways. The information we may collect includes:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Personal Data:</strong> Personally identifiable information, such as your name, email address, and contact details, that you voluntarily give to us when you register with the service.
              </li>
              <li>
                <strong>User-Generated Content:</strong> Videos, audio recordings, text, images, technical documents, and associated metadata you upload to the service, which may contain personal and technical information.
              </li>
              <li>
                <strong>Usage Data:</strong> Information our servers automatically collect when you access the service, such as your IP address, browser type, operating system, access times, and the pages you have viewed directly before and after accessing the site.
              </li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground">2. How We Use Your Information</h2>
            <p>Having accurate information permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Create and manage your account.</li>
              <li>Provide, operate, and maintain our services.</li>
              <li>Process your User-Generated Content to transcribe, tag, index, and create derivative works (such as instructional videos).</li>
              <li>Improve, personalize, and expand our services.</li>
              <li>Understand and analyze how you use our services to train our AI models and enhance functionality.</li>
              <li>Communicate with you, either directly or through one of our partners, for customer service, to provide you with updates and other information relating to the service.</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground">3. Disclosure of Your Information</h2>
            <p>We may share information we have collected about you in certain situations:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>By Law or to Protect Rights:</strong> If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others.
              </li>
              <li>
                <strong>Third-Party Service Providers:</strong> We may share your information with third parties that perform services for us or on our behalf, including data analysis, hosting services, and customer service.
              </li>
              <li>
                <strong>Business Transfers:</strong> We may share or transfer your information in connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.
              </li>
              <li>
                <strong>Anonymized Data:</strong> We may share anonymized and aggregated data, which cannot be used to identify you, with our partners for research or to improve our services.
              </li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground">4. Cookies and Tracking Technologies</h2>
            <p>
                We may use cookies, web beacons, tracking pixels, and other tracking technologies on the Service to help customize the Service and improve your experience. When you access the Service, your personal information is not collected through the use of tracking technology. Most browsers are set to accept cookies by default. You can remove or reject cookies, but be aware that such action could affect the availability and functionality of the Service.
            </p>

            <h2 className="text-2xl font-bold text-foreground">5. Security of Your Information</h2>
            <p>
              We use administrative, technical, and physical security measures to help protect your information. While we have taken reasonable steps to secure the information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
            </p>

            <h2 className="text-2xl font-bold text-foreground">6. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
            </p>

            <h2 className="text-2xl font-bold text-foreground">7. Contact Us</h2>
            <p>If you have questions or comments about this Privacy Policy, please contact us at: <a href="mailto:contact@cognevo.com" className="text-primary hover:underline">contact@cognevo.com</a></p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
