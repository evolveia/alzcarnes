import { Facebook, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../utils/whatsapp';

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: Instagram,
    ariaLabel: 'Instagram da ALZ Comércio de Carnes',
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: Facebook,
    ariaLabel: 'Facebook da ALZ Comércio de Carnes',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: Linkedin,
    ariaLabel: 'LinkedIn da ALZ Comércio de Carnes',
  },
  {
    name: 'WhatsApp',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: MessageCircle,
    ariaLabel: 'WhatsApp da ALZ Comércio de Carnes',
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[#C5A059]/25 bg-[#050505] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-6 px-5 lg:px-8">
        <div className="flex items-center gap-5">
          {SOCIAL_LINKS.map(({ name, href, icon: Icon, ariaLabel }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ariaLabel}
              className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A059]/35 bg-[#5A1A26]/28 text-[#C5A059] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4B475] hover:bg-[#5A1A26]/65 hover:text-[#F5F5F5] hover:shadow-[0_0_24px_rgba(197,160,89,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </a>
          ))}
        </div>

        <p className="text-center text-xs tracking-wide text-[#A3A3A3]/80">
          © {new Date().getFullYear()} ALZ Comércio de Carnes. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
