import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ViewControlsBar } from './components/ViewControlsBar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { VideoSection } from './components/VideoSection';
import { ContactSection } from './components/ContactSection';
import { ScreensOverviewSection } from './components/ScreensOverviewSection';
import { Footer } from './components/Footer';
import { NavigationDrawer } from './components/NavigationDrawer';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { WhyChooseUsModal } from './components/WhyChooseUsModal';
import { PrescriptionModal } from './components/PrescriptionModal';
import { ScanQRModal } from './components/ScanQRModal';
import { DentalService } from './types';
import { MessageSquare } from 'lucide-react';
import { useLanguage } from './context/LanguageContext';
import { LAB_CONTENT_AR, LAB_CONTENT_EN } from './data/translations';

export default function App() {
  const { isArabic } = useLanguage();
  const lab = isArabic ? LAB_CONTENT_AR : LAB_CONTENT_EN;

  // Navigation & Drawer States
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isPhoneFrame, setIsPhoneFrame] = useState(false);

  // Modals
  const [selectedService, setSelectedService] = useState<DentalService | null>(null);
  const [isWhyChooseUsOpen, setIsWhyChooseUsOpen] = useState(false);
  const [isRxModalOpen, setIsRxModalOpen] = useState(false);
  const [rxPresetService, setRxPresetService] = useState<string>('');
  const [isQROpen, setIsQROpen] = useState(false);

  // Smooth scroll to section
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRxWithService = (serviceName?: string) => {
    setRxPresetService(serviceName || '');
    setIsRxModalOpen(true);
  };

  // Observe scroll position to highlight active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'services', 'gallery', 'video', 'contact'];
      const scrollPosition = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#060b11] text-slate-100 selection:bg-cyan-500 selection:text-black">
      
      {/* Top Header */}
      <Header
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenQR={() => setIsQROpen(true)}
        onOpenRx={() => handleOpenRxWithService()}
        onNavigate={handleNavigate}
      />

      {/* View Controls & Fast Navigation Bar */}
      <ViewControlsBar
        isPhoneFrame={isPhoneFrame}
        onTogglePhoneFrame={() => setIsPhoneFrame(!isPhoneFrame)}
        onOpenQR={() => setIsQROpen(true)}
        onOpenRx={() => handleOpenRxWithService()}
        onOpenWhyChooseUs={() => setIsWhyChooseUsOpen(true)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Content Layout Container */}
      <main className="w-full">
        {isPhoneFrame ? (
          /* Phone Mockup Showcase Mode (Simulating Phone in Reference Image) */
          <div className="py-8 sm:py-12 px-4 flex justify-center bg-gradient-to-b from-[#060b11] via-[#0b1420] to-[#060b11] min-h-screen">
            <div className="relative w-full max-w-[420px] rounded-[48px] bg-[#060b11] border-[10px] border-[#1e293b] shadow-[0_0_80px_rgba(6,182,212,0.35),0_25px_50px_-12px_rgba(0,0,0,0.9)] overflow-hidden">
              
              {/* Phone Dynamic Island / Speaker cutout */}
              <div className="sticky top-0 z-30 bg-[#060b11] pt-3 pb-2 px-6 flex items-center justify-between border-b border-cyan-500/20">
                <span className="text-[11px] font-mono text-cyan-300 font-bold">9:41</span>
                <div className="w-20 h-4 bg-slate-900 rounded-full border border-cyan-500/30 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400/80 animate-pulse" />
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono">
                  <span>5G</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Inner Phone Content Scroll Container */}
              <div className="max-h-[82vh] overflow-y-auto">
                <HeroSection
                  onExploreServices={() => handleNavigate('services')}
                  onOpenWhyChooseUs={() => setIsWhyChooseUsOpen(true)}
                />
                <AboutSection />
                <ServicesSection
                  onSelectService={(s) => setSelectedService(s)}
                  onOpenWhyChooseUs={() => setIsWhyChooseUsOpen(true)}
                  onOpenRx={() => handleOpenRxWithService()}
                />
                <GallerySection />
                <VideoSection />
                <ContactSection onOpenRx={() => handleOpenRxWithService()} />
                <Footer
                  onScrollToTop={handleScrollToTop}
                  onOpenQR={() => setIsQROpen(true)}
                  onOpenWhyChooseUs={() => setIsWhyChooseUsOpen(true)}
                />
              </div>

            </div>
          </div>
        ) : (
          /* Full Responsive App Mode (Mobile-First responsive container) */
          <div className="w-full">
            <HeroSection
              onExploreServices={() => handleNavigate('services')}
              onOpenWhyChooseUs={() => setIsWhyChooseUsOpen(true)}
            />
            <AboutSection />
            <ServicesSection
              onSelectService={(s) => setSelectedService(s)}
              onOpenWhyChooseUs={() => setIsWhyChooseUsOpen(true)}
              onOpenRx={() => handleOpenRxWithService()}
            />
            <GallerySection />
            <VideoSection />
            <ContactSection onOpenRx={() => handleOpenRxWithService()} />
            <ScreensOverviewSection onNavigate={handleNavigate} />
            <Footer
              onScrollToTop={handleScrollToTop}
              onOpenQR={() => setIsQROpen(true)}
              onOpenWhyChooseUs={() => setIsWhyChooseUsOpen(true)}
            />
          </div>
        )}
      </main>

      {/* Floating Action Button (Quick WhatsApp Direct Chat) */}
      <aside 
        aria-label="Quick contact actions" 
        className={`fixed bottom-5 ${isArabic ? 'left-5' : 'right-5'} z-40 flex flex-col items-end gap-2.5`}
      >
        <a
          id="floating-whatsapp-btn"
          href={`https://wa.me/${lab.phone1Raw}?text=${encodeURIComponent(isArabic ? 'مرحباً معمل حرفوش لتركيبات الأسنان، أود الاستفسار عن خدماتكم المعملية.' : 'Hello Harfoush Dental Lab, I would like to inquire about your dental laboratory services.')}`}
          target="_blank"
          rel="noreferrer"
          aria-label={isArabic ? 'تواصل فوري عبر واتساب مع معمل حرفوش' : 'Direct WhatsApp Contact with Harfoush Dental Lab'}
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white flex items-center justify-center shadow-[0_0_25px_rgba(16,185,129,0.7)] hover:scale-110 active:scale-95 transition-all duration-300 group"
          title={isArabic ? 'تواصل فوري عبر واتساب' : 'Direct WhatsApp Contact'}
        >
          <MessageSquare className="w-6 h-6 fill-white" />
        </a>
      </aside>

      {/* Navigation Drawer */}
      <NavigationDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleNavigate}
        onOpenPrescription={() => handleOpenRxWithService()}
        onOpenQRModal={() => setIsQROpen(true)}
        onOpenWhyChooseUs={() => setIsWhyChooseUsOpen(true)}
      />

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenRx={(serviceName) => handleOpenRxWithService(serviceName)}
      />

      {/* Why Choose Us Modal */}
      <WhyChooseUsModal
        isOpen={isWhyChooseUsOpen}
        onClose={() => setIsWhyChooseUsOpen(false)}
        onOpenRx={() => handleOpenRxWithService()}
      />

      {/* Digital Lab Rx / Prescription Modal */}
      <PrescriptionModal
        isOpen={isRxModalOpen}
        onClose={() => setIsRxModalOpen(false)}
        initialServiceName={rxPresetService}
      />

      {/* Scan QR / Poster Showcase Modal */}
      <ScanQRModal
        isOpen={isQROpen}
        onClose={() => setIsQROpen(false)}
      />

    </div>
  );
}
