import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AIConsultant } from './components/AIConsultant';
import { Button } from './components/Button';
import { CursorFollower } from './components/CursorFollower';
import { NavbarComponent } from './components/navbar';
import { useMedia } from './hooks/use-media';
import { useTranslate } from './hooks/use-translate';
import { cn } from './lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const isMobile = useMedia("(max-width: 768px)");

  const { t, lang, setLang } = useTranslate();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      lenis.destroy();
    };
  }, []);

  useGSAP(() => {
    // 1. Hero Text Entrance (Staggered)
    const tl = gsap.timeline();
    
    tl.from(".hero-line", {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: "power4.out",
      delay: 0.2
    })
    .from(".hero-sub", {
      y: 20,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    }, "-=0.8")
    .from(".hero-actions", {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.8");

    // 2. Services Section: Staggered Fade Up
    gsap.utils.toArray<HTMLElement>(".service-card").forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          toggleActions: "play none none none"
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      });
    });

    // 3. Work Section: Parallax Background Text
    gsap.to(".work-bg-text", {
      scrollTrigger: {
        trigger: "#work",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      xPercent: 15, // Move text horizontally
      ease: "none"
    });

    // 4. Work Section: Image Reveal & Parallax
    gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
      const img = card.querySelector("img");
      
      // Card fade up
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none none"
        },
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      // Image subtle scale/parallax
      if (img) {
        gsap.fromTo(img, 
          { scale: 1.2 },
          {
            scale: 1,
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          }
        );
      }
    });

    // 5. AI Studio Scale Up
    gsap.from(".ai-studio-container", {
      scrollTrigger: {
        trigger: "#ai-studio",
        start: "top 80%",
        toggleActions: "play none none none"
      },
      scale: 0.95,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });

    // 6. Philosophy Section
    gsap.from(".philosophy-text", {
      scrollTrigger: {
        trigger: ".philosophy-section",
        start: "top 75%",
        toggleActions: "play none none none"
      },
      x: -50,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });
    
    gsap.from(".philosophy-graphic", {
      scrollTrigger: {
        trigger: ".philosophy-section",
        start: "top 75%",
        toggleActions: "play none none none"
      },
      x: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.2
    });

    // 7. Footer Reveal
    gsap.from(".footer-title", {
      scrollTrigger: {
        trigger: "footer",
        start: "top 80%",
        toggleActions: "play none none none"
      },
      y: 100,
      opacity: 0,
      duration: 1,
      ease: "power4.out"
    });

    // 8. Video Scroll Animation
    if (videoContainerRef.current ) {
      gsap.fromTo(videoContainerRef.current, 
        { 
          scale: 0.7,
          borderRadius: "2rem",
          y: 20,  
        },
        {
          y: 50,
          scale: 1.09,
          borderRadius: "4rem",
          scrollTrigger: {
            trigger: ".video-section",
            end: "center center",
            scrub: 0.8,
          },
          ease: "power1.inOut"
        }
      );
    }

  }, { scope: mainRef });

  const services = t.services.items;

  const projects = [
    {
      client: "Privated Client",
      title: "CRM System for a FinTech Company",
      img: "https://res.cloudinary.com/dygkkpr6f/image/upload/v1764732845/Captura_de_pantalla_2025-07-21_112251_mj5xmm.png"
    },
    {
      client: "Guaca del Reloj",
      title: "Ecommerce Website and Admin Panel",
      img: "https://res.cloudinary.com/dygkkpr6f/image/upload/v1763147820/ecommerce_zemok6.png"
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={mainRef} className="bg-brand-black min-h-screen text-white selection:bg-brand-accent selection:text-white cursor-default">
      <CursorFollower />
      
      {/* Navigation */}
      <NavbarComponent 
        lang={lang}
        setLang={setLang}
        t={t}
        scrollToSection={scrollToSection}
      />


      {/* Hero Section */}
      <section className="relative  min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-6xl">
            <h1 className="text-7xl md:text-[8rem]  font-display font-normal leading-[0.85] tracking-tight mb-16">
              <div className="overflow-hidden"><span className="hero-line block">{t.hero.line1}</span></div>
              <div className="overflow-hidden">
                <span className="hero-line block text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-500 italic pr-4">
                  {t.hero.line2}
                </span>
              </div>
            </h1>
            <div className="flex flex-col md:flex-row gap-12 md:items-end justify-between border-t border-white/10 pt-12 hero-sub">
              <p className="max-w-lg text-xl text-neutral-400 font-light leading-relaxed">
                <span className="text-white font-medium">Fill Step</span> {t.hero.sub.replace('Fill Step', '')}
              </p>
              <div className="flex gap-6 hero-actions">
                <Button onClick={() => scrollToSection('ai-studio')}>{t.hero.start}</Button>
                <Button variant="outline" icon={false} onClick={() => scrollToSection('work')}>{t.hero.view}</Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Element */}
        <div className="absolute right-0 top-1/4 w-1/3 h-1/2 bg-gradient-to-b from-brand-accent/20 to-transparent blur-[120px] rounded-full pointer-events-none " />
      </section>



      <section className="video-section w-full h-[100vh] flex items-center justify-center py-8 rounded-full ">
        <div ref={videoContainerRef} className="h-full mx-auto overflow-hidden relative shadow-2xl">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className={cn(
              "w-full object-cover",
              isMobile ? "h-[60vh]" : "h-[85vh]"
            )}
          >

            <source src="https://res.cloudinary.com/dygkkpr6f/video/upload/v1764705962/video_online-video-cutter.com_jzbaac.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/20" />
        </div>
      </section>


      {/* Services Section */}
      <section id="services" className="py-32 border-b border-neutral-900 pt-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
            <div className="md:col-span-4 service-card">
              <h2 className="text-sm font-bold uppercase tracking-widest text-brand-accent mb-6">{t.services.expertise}</h2>
              <h3 className="text-5xl md:text-7xl font-display font-normal mb-8 leading-tight">{t.services.title} <br/> <span className="italic text-neutral-500">{t.services.titleItalic}</span> & <br/> {t.services.titleEnd}</h3>
              <p className="text-neutral-400 mb-10 text-lg leading-relaxed">{t.services.desc}</p>
              <Button variant="minimal" onClick={() => scrollToSection('contact')}>{t.services.all}</Button>
            </div>
            <div className="md:col-span-8 grid gap-6">
              {services.map((s, i) => (
                <div key={i} className="service-card group border border-neutral-800/50 p-10 hover:bg-neutral-900/30 transition-all duration-500 hover:border-brand-accent/30 rounded-sm">
                  <div className="flex justify-between items-start mb-6">
                    <h4 className="text-3xl font-display font-normal group-hover:italic transition-all duration-300">{s.title}</h4>
                    <ArrowUpRight className="text-neutral-700 group-hover:text-brand-accent transition-colors transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                  <p className="text-neutral-400 mb-8 max-w-xl text-lg font-light">{s.desc}</p>
                  <div className="flex gap-3 flex-wrap">
                    {s.tags.map((t, idx) => (
                      <span key={idx} className="text-xs border border-neutral-800 px-4 py-1.5 rounded-full text-neutral-500 uppercase tracking-wider">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="py-32 overflow-hidden relative">
        <div className="container mx-auto px-6 md:px-12 mb-20 relative z-10">
          <h2 className="work-bg-text text-[12rem] md:text-[20rem] font-display font-normal text-neutral-900/30 absolute left-[-20%] right-0 top-0 pointer-events-none select-none -z-10 whitespace-nowrap italic opacity-20">
            {t.work.bgText}
          </h2>
          <div className="flex justify-between items-end mb-24 relative z-10 pt-32 border-b border-white/10 pb-8">
            <div>
              <h3 className="text-5xl md:text-7xl font-display font-normal">{t.work.featured} <span className="italic text-neutral-500">{t.work.projects}</span></h3>
            </div>
            <Button variant="outline" className="hidden md:flex">{t.work.viewArchive}</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-y-32">
            {projects.map((p, i) => (
              <div key={i} className={`project-card group ${i === 1 ? 'md:mt-32' : ''}`}>
                <div className="relative overflow-hidden mb-8 aspect-[4/3] w-full">
                  <img 
                    src={p.img} 
                    alt={p.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500" />
                  <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <span className="text-xs uppercase tracking-widest">{t.work.viewCase}</span>
                  </div>
                </div>
                <div className="flex justify-between items-end border-b border-neutral-800 pb-6">
                  <div>
                    <span className="text-xs text-brand-accent uppercase tracking-widest mb-3 block">{p.client}</span>
                    <h4 className="text-3xl md:text-4xl font-display font-normal group-hover:italic transition-all duration-300">{p.title}</h4>
                  </div>
                  <span className="text-xs text-neutral-500  px-3 py-1 ">2024</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Feature Section */}
      <section id="ai-studio" className="py-32 bg-neutral-950 border-t border-neutral-900">
        <div className="container mx-auto px-6 md:px-12 text-center ai-studio-container">
          <span className="inline-block py-1 px-3 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">
            {t.ai.badge}
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            {t.ai.title} <br /> <span className="text-neutral-600">{t.ai.titleEnd}</span>
          </h2>
          <div className="mb-16">
            <AIConsultant />
          </div>
        </div>
      </section>

      {/* Philosophy / About */}
      <section className="philosophy-section py-40 bg-white text-brand-black overflow-hidden relative">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="philosophy-text order-2 md:order-1">
              <h2 className="text-6xl md:text-8xl font-display font-normal mb-10 leading-[0.9]">
                {t.philosophy.title} <br/> <span className="italic text-neutral-400">{t.philosophy.titleItalic}</span>
              </h2>
              <p className="text-xl md:text-2xl text-neutral-600 leading-relaxed mb-12 font-light">
                {t.philosophy.desc}
              </p>
              <ul className="space-y-6 mb-12">
                {t.philosophy.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-6 text-xl font-display">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-accent/10 text-brand-accent">
                      <CheckCircle2 size={18} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="default" className="border hover:bg-neutral-100 hover:text-black">{t.philosophy.button}</Button>
            </div>
            <div className="philosophy-graphic order-1 md:order-2 bg-neutral-50 p-16 aspect-square flex items-center justify-center relative overflow-hidden rounded-full">
              {/* Abstract Graphic Placeholder */}
              <div className="w-full h-full border border-neutral-200 rounded-full relative animate-[spin_60s_linear_infinite]">
                 <div className="absolute inset-12 border border-neutral-300 rounded-full"></div>
                 <div className="absolute inset-24 border border-neutral-300 rounded-full"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display font-bold text-[10rem] opacity-5 italic">FS</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-brand-black pt-32 pb-12 border-t border-neutral-900 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
            <div>
              <h2 className="footer-title text-7xl md:text-9xl font-display font-normal mb-10 leading-none">
                {t.footer.title} <br/> <span className="italic text-neutral-500">{t.footer.titleItalic}</span>
              </h2>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="w-full md:w-auto px-8 py-4 text-lg">{t.footer.start}</Button>
                <Button variant="outline" className="w-full md:w-auto px-8 py-4 text-lg">{t.footer.book}</Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm text-neutral-400 uppercase tracking-widest">
              <div>
                <h4 className="text-white mb-6">{t.footer.socials}</h4>
                <ul className="space-y-4">
                  <li><a href="#" className="hover:text-brand-accent">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-brand-accent">Twitter / X</a></li>
                  <li><a href="#" className="hover:text-brand-accent">Instagram</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white mb-6">{t.footer.contact}</h4>
                <ul className="space-y-4">
                  <li>hello@fillstep.com</li>
                  <li>+1 (555) 123-4567</li>
                  <li>San Francisco, CA</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-end pt-12 border-t border-neutral-900">
            <div className="text-neutral-600 text-sm">
              &copy; 2024 {t.footer.rights}
            </div>
            <div className="text-[12rem] leading-[0.8] font-display font-bold text-neutral-900 select-none pointer-events-none -mb-16 -mr-6 opacity-50">
              FILL
            </div>
          </div>
        </div>
      </footer>
      
      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
    </div>
  );
}