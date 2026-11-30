import Image from "next/image";
import Link from "next/link";
import { appUrl } from "@/lib/config";
import { NotificationLink } from "@/components/notifications";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" aria-label="Propingo home" className="footer-brand">
            <Image src="/brand/logo-black.png" alt="" width={190} height={60} />
          </Link>
          <p>WhatsApp conversations, campaigns and automation in one platform.</p>
        </div>
        <div>
          <h2>Product</h2>
          <Link href="/features">All features</Link>
          <Link href="/features/inbox">Team inbox</Link>
          <Link href="/features/whatsapp-campaigns">Campaigns</Link>
          <Link href="/features/chatbot">Chatbot</Link>
          <Link href="/features/message-templates">Templates</Link>
        </div>
        <div>
          <h2>Solutions</h2>
          <Link href="/solutions">All solutions</Link>
          <Link href="/solutions/real-estate">Real estate</Link>
          <Link href="/solutions/ecommerce">E-commerce</Link>
          <Link href="/solutions/customer-support">Customer support</Link>
        </div>
        <div>
          <h2>Company</h2>
          <Link href="/pricing">Pricing</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          <NotificationLink href={appUrl} message="Opening your Propingo workspace..." delay>Login</NotificationLink>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Propingo. All rights reserved.</span>
        <span>WhatsApp Business API platform</span>
      </div>
    </footer>
  );
}
