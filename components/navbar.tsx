import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  Navbar,
  NavbarLogo,
  NavBody,
  NavItems
} from "@/components/ui/resizable-navbar";
import { Globe } from "lucide-react";
import { useState } from "react";

interface NavbarComponentProps {
  lang: 'en' | 'es';
  setLang: (lang: 'en' | 'es') => void;
  t: any;
  scrollToSection: (id: string) => void;
}

export function NavbarComponent({ lang, setLang, t, scrollToSection }: NavbarComponentProps) {
  const navItems = [
    {
      name: t.nav.services,
      link: "#services",
    },
    {
      name: t.nav.work,
      link: "#work",
    },
    {
      name: t.nav.studio,
      link: "#ai-studio",
    },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <Navbar>
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo />
        <NavItems items={navItems} />
        <div className="flex items-center gap-3 relative z-20">
          <button 
            onClick={() => setLang(lang === 'en' ? 'es' : 'en')} 
            className="text-xs uppercase tracking-widest text-neutral-400 hover:text-brand-accent transition-colors flex items-center gap-2 px-3 py-2 rounded-full hover:bg-white/5"
          >
            <Globe size={12} /> 
            <span className="font-medium">{lang.toUpperCase()}</span>
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-5 py-2 rounded-full bg-brand-accent text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-accent/90 transition-all duration-200 hover:shadow-lg hover:shadow-brand-accent/20"
          >
            {t.nav.talk}
          </button>
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          {navItems.map((item, idx) => (
            <a
              key={`mobile-link-${idx}`}
              href={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className="relative text-neutral-300 hover:text-white transition-colors text-sm uppercase tracking-widest"
            >
              <span className="block">{item.name}</span>
            </a>
          ))}
          <button 
            onClick={() => {
              setLang(lang === 'en' ? 'es' : 'en');
              setIsMobileMenuOpen(false);
            }} 
            className="text-xs uppercase tracking-widest text-neutral-400 hover:text-brand-accent transition-colors flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-white/5"
          >
            <Globe size={12} /> 
            <span className="font-medium">{lang === 'en' ? 'SWITCH TO ES' : 'CAMBIAR A EN'}</span>
          </button>
          <div className="flex w-full flex-col gap-3 mt-4">
            <button
              onClick={() => {
                scrollToSection('contact');
                setIsMobileMenuOpen(false);
              }}
              className="w-full px-5 py-3 rounded-full bg-brand-accent text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-accent/90 transition-all"
            >
              {t.nav.talk}
            </button>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
