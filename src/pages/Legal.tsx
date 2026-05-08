import { SEO } from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

export function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy — AI Background Remover"
        description="Our privacy policy. We process images entirely in your browser — your photos never leave your device. Read the full details here."
      />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <Badge variant="outline" className="mb-3">
          Legal
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-10">
          Last updated: January 2026
        </p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-5 text-foreground/90">
          <h2 className="text-xl font-bold mt-8">Our core promise</h2>
          <p>
            AI Background Remover processes every image entirely on your device,
            inside your web browser. Your images are never uploaded to our
            servers, never stored on our infrastructure, and never seen by us or
            any third party. This is the foundation of our product.
          </p>

          <h2 className="text-xl font-bold mt-8">What data we do collect</h2>
          <p>We collect a minimal amount of operational data:</p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              Anonymous usage analytics (page views, button clicks, errors) to
              improve the product.
            </li>
            <li>
              Browser type, device class and country (derived from IP) for
              compatibility and capacity planning.
            </li>
            <li>
              For Pro and Business plan customers: email address, billing
              information processed by our payment provider, and account
              preferences.
            </li>
          </ul>

          <h2 className="text-xl font-bold mt-8">What we do not collect</h2>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>The content of any image you process.</li>
            <li>
              Any derived information from your images, such as detected
              objects or extracted features.
            </li>
            <li>Your file system contents or any data outside the tool itself.</li>
          </ul>

          <h2 className="text-xl font-bold mt-8">Cookies</h2>
          <p>
            We use a small number of cookies for authentication on paid plans
            and for anonymous analytics. You can disable cookies in your
            browser; the free tool will continue to work normally.
          </p>

          <h2 className="text-xl font-bold mt-8">Third-party services</h2>
          <p>
            Our analytics provider receives only anonymized event data. Our
            payment provider receives only the information needed to process
            subscriptions. Neither receives any image content.
          </p>

          <h2 className="text-xl font-bold mt-8">Your rights</h2>
          <p>
            If you have an account with us you can export, modify or delete your
            account data at any time. Email us at hello@aibgremover.example with
            the request.
          </p>

          <h2 className="text-xl font-bold mt-8">Contact</h2>
          <p>
            Questions about this policy can be sent to
            hello@aibgremover.example.
          </p>
        </div>
      </article>
    </>
  );
}

export function Refund() {
  return (
    <>
      <SEO
        title="Refund & Return Policy — AI Background Remover"
        description="Our refund and return policy for Pro and Business plan subscriptions. We offer a 7-day money-back guarantee, no questions asked."
      />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <Badge variant="outline" className="mb-3">Legal</Badge>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">Refund &amp; Return Policy</h1>
        <p className="text-sm text-muted-foreground mb-10">Last updated: May 2026</p>

        <div className="space-y-5 text-foreground/90">
          <h2 className="text-xl font-bold mt-8">7-day money-back guarantee</h2>
          <p>
            If you are not satisfied with your Pro or Business plan subscription,
            you may request a full refund within <strong>7 calendar days</strong> of
            your initial purchase. No questions asked.
          </p>
          <p>
            To request a refund, email us at{" "}
            <a href="mailto:aibackgroundr@gmail.com" className="text-primary underline">
              aibackgroundr@gmail.com
            </a>{" "}
            with the subject line "Refund Request" and include your registered email
            address and order/transaction ID.
          </p>

          <h2 className="text-xl font-bold mt-8">Eligibility conditions</h2>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Refund requests must be made within 7 days of the original payment date.</li>
            <li>Requests submitted after 7 days will not be eligible for a refund but
              will benefit from the remaining subscription period.</li>
            <li>Refunds apply to the current billing cycle only; partial refunds are
              not provided for mid-cycle cancellations after the 7-day window.</li>
            <li>Promotional or discounted purchases may have separate refund conditions
              stated at the time of purchase.</li>
          </ul>

          <h2 className="text-xl font-bold mt-8">How refunds are processed</h2>
          <p>
            Approved refunds are processed through Lemon Squeezy, our payment provider,
            and are credited back to the original payment method within
            <strong> 5–10 business days</strong> depending on your financial institution.
          </p>
          <p>
            Once a refund is issued, your paid plan will be downgraded to the Free plan
            immediately.
          </p>

          <h2 className="text-xl font-bold mt-8">Non-refundable items</h2>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>API usage charges incurred beyond your plan's included credits.</li>
            <li>Any custom integrations or enterprise work performed under a separate
              service agreement.</li>
          </ul>

          <h2 className="text-xl font-bold mt-8">Renewals and cancellations</h2>
          <p>
            Subscriptions renew automatically each month. You can cancel your
            subscription at any time from your account dashboard. Cancellation stops
            future charges; your plan remains active until the end of the current
            billing period. Renewal charges are non-refundable after the 7-day window
            has passed for that billing cycle.
          </p>

          <h2 className="text-xl font-bold mt-8">Contact us</h2>
          <p>
            For all refund inquiries please contact our support team:
          </p>
          <ul className="list-none space-y-1 pl-0">
            <li>📧 Email: <a href="mailto:aibackgroundr@gmail.com" className="text-primary underline">aibackgroundr@gmail.com</a></li>
            <li>📞 Phone: <a href="tel:+923043103989" className="text-primary underline">+92-304-3103989</a></li>
            <li>🕐 Hours: Monday–Friday, 9 AM–6 PM PKT</li>
          </ul>
        </div>
      </article>
    </>
  );
}

export function ShippingPolicy() {
  return (
    <>
      <SEO
        title="Service Delivery Policy — AI Background Remover"
        description="How and when AI Background Remover delivers its services. All plans are activated instantly upon payment confirmation."
      />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <Badge variant="outline" className="mb-3">Legal</Badge>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">Service Delivery Policy</h1>
        <p className="text-sm text-muted-foreground mb-10">Last updated: May 2026</p>

        <div className="space-y-5 text-foreground/90">
          <p className="text-muted-foreground italic">
            Note: AI Background Remover is a 100% digital, software-as-a-service (SaaS)
            product. There are no physical goods, no shipping, and no delivery address
            required. This policy describes how our digital services are delivered.
          </p>

          <h2 className="text-xl font-bold mt-8">Instant digital delivery</h2>
          <p>
            All plans — Free, Pro, and Business — are activated and available
            immediately upon successful payment confirmation. No waiting period applies.
          </p>
          <p>
            The Free plan requires no payment and is available instantly on our website.
          </p>

          <h2 className="text-xl font-bold mt-8">Delivery method</h2>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              <strong>Free plan:</strong> Access is granted immediately on the website
              at <Link href="/" className="text-primary underline">aibackgroundremover.site</Link>.
            </li>
            <li>
              <strong>Pro &amp; Business plans:</strong> Upon payment confirmation via
              Lemon Squeezy, your account is upgraded automatically within minutes. A
              confirmation email is sent to the address you provided at checkout.
            </li>
            <li>
              <strong>API access (Business plan):</strong> Your API key is generated
              and delivered via email within 1 business hour of plan activation.
            </li>
          </ul>

          <h2 className="text-xl font-bold mt-8">Service availability</h2>
          <p>
            Our platform targets 99.9% uptime. Because the background-removal AI runs
            inside your browser using WebAssembly, the core tool continues to work
            even when offline (after the model has been cached on first use).
          </p>
          <p>
            Planned maintenance windows are announced at least 24 hours in advance via
            email to paid subscribers.
          </p>

          <h2 className="text-xl font-bold mt-8">Supported regions</h2>
          <p>
            AI Background Remover is available worldwide. Paid plans are currently
            processed in USD via Lemon Squeezy. No physical presence in Pakistan
            is required to use the service.
          </p>

          <h2 className="text-xl font-bold mt-8">Failed payment &amp; service interruption</h2>
          <p>
            If a payment fails or is declined, your account will revert to the Free
            plan. You will receive an email notification and can retry payment from
            the Pricing page. No service is provided for which payment has not been
            successfully received.
          </p>

          <h2 className="text-xl font-bold mt-8">Contact us</h2>
          <p>
            If you have not received your service activation email within 30 minutes
            of payment, please contact:
          </p>
          <ul className="list-none space-y-1 pl-0">
            <li>📧 Email: <a href="mailto:aibackgroundr@gmail.com" className="text-primary underline">aibackgroundr@gmail.com</a></li>
            <li>📞 Phone: <a href="tel:+923043103989" className="text-primary underline">+92-304-3103989</a></li>
            <li>🕐 Hours: Monday–Friday, 9 AM–6 PM PKT</li>
          </ul>
        </div>
      </article>
    </>
  );
}

export function Terms() {
  return (
    <>
      <SEO
        title="Terms of Service — AI Background Remover"
        description="The terms and conditions that govern your use of AI Background Remover. Plain language, no surprises."
      />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <Badge variant="outline" className="mb-3">
          Legal
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">Terms of Service</h1>
        <p className="text-sm text-muted-foreground mb-10">
          Last updated: January 2026
        </p>

        <div className="space-y-5 text-foreground/90">
          <h2 className="text-xl font-bold mt-8">Using the service</h2>
          <p>
            By using AI Background Remover you agree to these terms. The free
            tool is offered as-is, without warranties. Do not use the service to
            process content that is unlawful in your jurisdiction or that
            infringes on the rights of others.
          </p>

          <h2 className="text-xl font-bold mt-8">Your content</h2>
          <p>
            You retain full ownership of any image you process. We do not see,
            store or claim any rights over your images. Output images are yours
            to use however you wish.
          </p>

          <h2 className="text-xl font-bold mt-8">Paid plans</h2>
          <p>
            Pro and Business plans are billed monthly or annually in advance.
            Subscriptions can be canceled at any time and remain active until
            the end of the billing period. Refunds are handled case-by-case.
          </p>

          <h2 className="text-xl font-bold mt-8">Service availability</h2>
          <p>
            We aim for high uptime but do not guarantee uninterrupted service.
            Because the tool runs in your browser, you can continue using it
            offline once the AI model is cached.
          </p>

          <h2 className="text-xl font-bold mt-8">Acceptable use</h2>
          <p>
            Do not attempt to reverse engineer, abuse rate limits, or use the
            service in a way that harms other users or third parties. We reserve
            the right to suspend accounts that violate these conditions.
          </p>

          <h2 className="text-xl font-bold mt-8">Changes to these terms</h2>
          <p>
            We may update these terms from time to time. Material changes will
            be communicated via email for paid plan users.
          </p>

          <h2 className="text-xl font-bold mt-8">Contact</h2>
          <p>Questions about these terms: hello@aibgremover.example.</p>
        </div>
      </article>
    </>
  );
}
