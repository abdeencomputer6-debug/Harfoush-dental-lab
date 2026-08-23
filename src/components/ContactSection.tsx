import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Facebook, 
  Instagram, 
  Youtube, 
  Check, 
  ExternalLink,
  Copy
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS, LAB_CONTENT_AR, LAB_CONTENT_EN } from '../data/translations';

interface ContactSectionProps {
  onOpenRx: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenRx }) => {
  const { language, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const lab = isArabic ? LAB_CONTENT_AR : LAB_CONTENT_EN;

  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  return (
    <section id="contact" className="py-12 sm:py-16 border-t border-cyan-500/20 relative">
      {/* Background Accent Glow */}
      <div className="absolute top-1/4 right-5 w-72 h-72 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold tracking-widest uppercase mb-2">
            <Phone className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.contactBadge}</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black text-white tracking-wide uppercase">
            {t.contactHeading}
          </h2>
          <p className="text-xs sm:text-sm text-cyan-300/90 font-semibold mt-1">
            {t.contactSubheading}
          </p>
        </div>

        {/* Main Contact Container */}
        <div className="glass-card rounded-2xl sm:rounded-3xl border border-cyan-500/30 p-5 sm:p-7 shadow-[0_10px_40px_rgba(0,0,0,0.5)] space-y-4">
          
          {/* 1. Phone 1 */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/70 border border-cyan-500/20 hover:border-cyan-400 transition-all group">
            <a
              id="contact-phone-1-link"
              href={`tel:${lab.phone1Raw}`}
              className="flex items-center gap-3.5 flex-1 min-w-0"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(6,182,212,0.3)] shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0 text-start">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">{t.phoneLine1}</span>
                <span className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors font-mono dir-ltr inline-block">
                  {lab.phone1}
                </span>
              </div>
            </a>

            <button
              onClick={() => handleCopy(lab.phone1, 'phone1')}
              className="p-2 text-slate-400 hover:text-cyan-300 transition-colors rounded-lg hover:bg-slate-900 cursor-pointer"
              title={isArabic ? 'نسخ رقم الهاتف' : 'Copy Phone Number'}
            >
              {copiedText === 'phone1' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* 2. Phone 2 */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/70 border border-cyan-500/20 hover:border-cyan-400 transition-all group">
            <a
              id="contact-phone-2-link"
              href={`tel:${lab.phone2Raw}`}
              className="flex items-center gap-3.5 flex-1 min-w-0"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(6,182,212,0.3)] shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div className="min-w-0 text-start">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">{t.phoneLine2}</span>
                <span className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors font-mono dir-ltr inline-block">
                  {lab.phone2}
                </span>
              </div>
            </a>

            <button
              onClick={() => handleCopy(lab.phone2, 'phone2')}
              className="p-2 text-slate-400 hover:text-cyan-300 transition-colors rounded-lg hover:bg-slate-900 cursor-pointer"
              title={isArabic ? 'نسخ رقم الهاتف' : 'Copy Phone Number'}
            >
              {copiedText === 'phone2' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* 3. Email */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/70 border border-cyan-500/20 hover:border-cyan-400 transition-all group">
            <a
              id="contact-email-link"
              href={`mailto:${lab.email}`}
              className="flex items-center gap-3.5 flex-1 min-w-0"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(6,182,212,0.3)] shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0 text-start">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">{t.emailLabel}</span>
                <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors truncate block">
                  {lab.email}
                </span>
              </div>
            </a>

            <button
              onClick={() => handleCopy(lab.email, 'email')}
              className="p-2 text-slate-400 hover:text-cyan-300 transition-colors rounded-lg hover:bg-slate-900 cursor-pointer"
              title={isArabic ? 'نسخ البريد الإلكتروني' : 'Copy Email'}
            >
              {copiedText === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* 4. Facebook */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/70 border border-cyan-500/20 hover:border-cyan-400 transition-all group">
            <a
              id="contact-facebook-link"
              href={lab.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3.5 flex-1 min-w-0"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(6,182,212,0.3)] shrink-0">
                <Facebook className="w-4 h-4" />
              </div>
              <div className="min-w-0 text-start">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">{t.facebookLabel}</span>
                <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                  {lab.facebook}
                </span>
              </div>
            </a>
            <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0" />
          </div>

          {/* 5. Address / Location */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/70 border border-cyan-500/20 hover:border-cyan-400 transition-all group">
            <a
              id="contact-map-location-link"
              href={lab.locationMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3.5 flex-1 min-w-0"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(6,182,212,0.3)] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0 text-start">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">{t.addressLabel}</span>
                <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                  {lab.location}
                </span>
              </div>
            </a>
            <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0" />
          </div>

          {/* Direct Green WHATSAPP US Button */}
          <div className="pt-2">
            <a
              id="contact-main-whatsapp-btn"
              href={`https://wa.me/${lab.phone1Raw}?text=${encodeURIComponent(isArabic ? 'مرحباً معمل حرفوش لتركيبات الأسنان، أود الاستفسار عن خدماتكم وإرسال حالة سنية.' : 'Hello Harfoush Dental Lab, I would like to inquire about your services and send a dental case.')}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white font-extrabold text-sm sm:text-base tracking-wider uppercase flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:shadow-[0_0_40px_rgba(16,185,129,0.7)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageSquare className="w-5 h-5 fill-white" />
              <span>{t.whatsappBtn}</span>
            </a>
          </div>

          {/* FOLLOW US Section */}
          <div className="pt-4 text-center">
            <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-3">
              {t.followUsTitle}
            </p>
            <div className="flex items-center justify-center gap-3">
              {/* Facebook */}
              <a
                id="social-fb-btn"
                href={lab.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-[#1877f2]/20 border border-[#1877f2]/50 text-[#1877f2] hover:bg-[#1877f2] hover:text-white flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                title="Facebook"
              >
                <Facebook className="w-5 h-5 fill-current" />
              </a>

              {/* Instagram */}
              <a
                id="social-insta-btn"
                href={lab.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-[#e4405f]/20 border border-[#e4405f]/50 text-[#e4405f] hover:bg-[#e4405f] hover:text-white flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                title="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>

              {/* YouTube */}
              <a
                id="social-yt-btn"
                href={lab.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-[#ff0000]/20 border border-[#ff0000]/50 text-[#ff0000] hover:bg-[#ff0000] hover:text-white flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                title="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>

              {/* TikTok */}
              <a
                id="social-tiktok-btn"
                href={lab.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-slate-800 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 flex items-center justify-center transition-all hover:scale-110 shadow-lg font-bold text-xs"
                title="TikTok"
              >
                <span className="font-mono">TK</span>
              </a>
            </div>
          </div>

          {/* Stylized Dark Architectural Map Canvas */}
          <div className="mt-6 rounded-2xl overflow-hidden border border-cyan-500/30 bg-slate-950 relative group">
            <div className="relative h-44 sm:h-52 w-full bg-[#0a111a] overflow-hidden flex items-center justify-center">
              {/* Map grid lines */}
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `radial-gradient(circle, #06b6d4 1px, transparent 1px), linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)`,
                  backgroundSize: '24px 24px, 48px 48px, 48px 48px'
                }}
              />

              {/* Glowing lines */}
              <svg className="absolute inset-0 w-full h-full opacity-40 pointer-events-none" viewBox="0 0 400 200">
                <path d="M 0 100 Q 150 120 200 80 T 400 110" stroke="#0891b2" strokeWidth="4" fill="none" />
                <path d="M 120 0 L 200 80 L 240 200" stroke="#0284c7" strokeWidth="3" fill="none" />
                <path d="M 0 40 Q 200 40 400 160" stroke="#334155" strokeWidth="2" fill="none" />
              </svg>

              {/* Glowing Location Pin at Center */}
              <a
                href={lab.locationMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="relative z-10 flex flex-col items-center group/pin cursor-pointer"
              >
                <div className="relative">
                  <div className="absolute -inset-2 bg-cyan-400/40 rounded-full blur-md animate-ping" />
                  <div className="w-10 h-10 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.8)] group-hover/pin:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 fill-slate-950 text-cyan-300" />
                  </div>
                </div>
                
                {/* Location Callout Tag */}
                <div className="mt-2 px-3 py-1 rounded-lg bg-black/90 backdrop-blur-md border border-cyan-400 text-xs font-bold text-white shadow-xl flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{lab.name}</span>
                </div>
                <span className="text-[10px] text-cyan-300/80 font-medium mt-0.5 text-center px-4">
                  {lab.location}
                </span>
              </a>

              {/* Direct Maps Action Overlay */}
              <div className={`absolute bottom-2 ${isArabic ? 'left-2' : 'right-2'}`}>
                <a
                  href={lab.locationMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-slate-900/90 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 text-[11px] font-semibold flex items-center gap-1.5 transition-all shadow-md"
                >
                  <span>{t.openMapsBtn}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Doctor Order Trigger */}
          <div className="pt-2 text-center">
            <button
              id="contact-send-case-rx-btn"
              onClick={onOpenRx}
              className="text-xs text-slate-300 hover:text-cyan-300 underline underline-offset-4 cursor-pointer font-medium"
            >
              {isArabic 
                ? 'هل تريد إرسال تفاصيل حالة سنية خاصة أو روشتة طلب معملي؟ انقر هنا لتعبئة النموذج الرقمي'
                : 'Need to submit a specific clinical case prescription? Click here to fill digital Rx.'}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
