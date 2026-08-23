import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, FileText, CheckCircle2, MessageSquare } from 'lucide-react';
import { DENTAL_SERVICES_AR, DENTAL_SERVICES_EN } from '../data/labData';
import { PrescriptionFormData } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS, LAB_CONTENT_AR, LAB_CONTENT_EN } from '../data/translations';

interface PrescriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceName?: string;
}

export const PrescriptionModal: React.FC<PrescriptionModalProps> = ({
  isOpen,
  onClose,
  initialServiceName = ''
}) => {
  const { language, isArabic } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const lab = isArabic ? LAB_CONTENT_AR : LAB_CONTENT_EN;
  const services = isArabic ? DENTAL_SERVICES_AR : DENTAL_SERVICES_EN;

  const [formData, setFormData] = useState<PrescriptionFormData>({
    doctorName: '',
    clinicName: '',
    phone: '',
    patientInitials: '',
    serviceId: initialServiceName || services[0].name,
    toothNumbers: '',
    shade: isArabic ? 'A2 (VITA Classical)' : 'A2 (VITA Classical)',
    deliveryDate: '',
    notes: '',
    urgency: isArabic ? 'جدول معتاد (عادي)' : 'Standard'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateWhatsAppMessage = () => {
    if (isArabic) {
      return `*🦷 معمل حرفوش لتركيبات الأسنان - روشتة طلب معملي رقمي*
---------------------------------------
*اسم الطبيب:* د. ${formData.doctorName || 'غير محدد'}
*اسم العيادة / المركز:* ${formData.clinicName || 'غير محدد'}
*رقم هاتف الطبيب:* ${formData.phone || 'غير محدد'}
*كود / رمز المريض:* ${formData.patientInitials || 'سري / عام'}

*نوع التركيبة المطلوبة:* ${formData.serviceId}
*أرقام الأسنان:* ${formData.toothNumbers || 'حسب المسح الرقمي / المقاس'}
*درجة اللون (Shade):* ${formData.shade}
*تاريخ التسليم المطلوب:* ${formData.deliveryDate || 'الموعد المعتاد'}
*درجة الاستعجال:* ${formData.urgency}

*ملاحظات سريرية وتشريحية خاصة:*
${formData.notes || 'تشريح طبيعي مع تدرج لوني عالي الجمالية.'}
---------------------------------------
_تم الإرسال عبر البوابة الرقمية لمعمل حرفوش للأسنان_`;
    }

    return `*🦷 HARFOUSH DENTAL LAB - DIGITAL Rx PRESCRIPTION*
---------------------------------------
*Doctor Name:* Dr. ${formData.doctorName || 'Not specified'}
*Clinic / Hospital:* ${formData.clinicName || 'Not specified'}
*Doctor Contact:* ${formData.phone || 'Not specified'}
*Patient Code/ID:* ${formData.patientInitials || 'Anonymous'}

*Restoration Type:* ${formData.serviceId}
*Tooth Number(s):* ${formData.toothNumbers || 'As per scan'}
*Requested Shade:* ${formData.shade}
*Target Due Date:* ${formData.deliveryDate || 'Standard Schedule'}
*Urgency Priority:* ${formData.urgency}

*Clinical Notes & Instructions:*
${formData.notes || 'Standard anatomy, high esthetic contour.'}
---------------------------------------
_Sent via Harfoush Dental Lab Mobile Portal_`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${lab.phone1Raw}?text=${encodeURIComponent(msg)}`;
    setIsSubmitted(true);
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-xl max-h-[92vh] bg-[#060b11] border border-cyan-500/40 rounded-3xl overflow-hidden z-10 shadow-[0_0_60px_rgba(6,182,212,0.35)] flex flex-col"
        >
          {/* Top Bar */}
          <div className="p-5 border-b border-cyan-500/20 flex items-center justify-between bg-slate-950">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="text-start">
                <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">
                  {isArabic ? 'إرسال الحالات السريرية' : 'CLINICAL CASE SUBMISSION'}
                </span>
                <h2 className="text-lg sm:text-xl font-black text-white">
                  {t.rxModalTitle}
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-900 border border-cyan-500/30 text-cyan-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form / Success Screen */}
          <div className="p-5 sm:p-6 overflow-y-auto flex-1">
            {isSubmitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  {isArabic ? 'تم تجهيز بيانات الروشتة بنجاح!' : 'Prescription Generated!'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 max-w-md mx-auto leading-relaxed">
                  {isArabic 
                    ? 'تم تنسيق تفاصيل الحالة لفريق CAD/CAM المعملي. إذا لم يفتح واتساب تلقائياً، يرجى النقر على الزر بالأسفل للإرسال الفوري.'
                    : 'Your case details have been formatted for our CAD/CAM laboratory team. If WhatsApp didn\'t open automatically, click the button below to dispatch.'}
                </p>
                <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/${lab.phone1Raw}?text=${encodeURIComponent(generateWhatsAppMessage())}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>{isArabic ? 'فتح في تطبيق واتساب' : 'Open in WhatsApp'}</span>
                  </a>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      onClose();
                    }}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 border border-cyan-500/30 text-slate-300 hover:text-white text-xs font-semibold uppercase cursor-pointer"
                  >
                    {t.closeBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-start">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Doctor Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-1">
                      {isArabic ? 'اسم الطبيب المعالج *' : 'Doctor Name *'}
                    </label>
                    <input
                      type="text"
                      name="doctorName"
                      required
                      value={formData.doctorName}
                      onChange={handleChange}
                      placeholder={isArabic ? 'د. أحمد حسن' : 'Dr. Ahmed Hassan'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  {/* Clinic Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-1">
                      {isArabic ? 'اسم العيادة / المركز الطبي *' : 'Clinic / Practice Name *'}
                    </label>
                    <input
                      type="text"
                      name="clinicName"
                      required
                      value={formData.clinicName}
                      onChange={handleChange}
                      placeholder={isArabic ? 'عيادة إيليت سمايل للأسنان' : 'Elite Smile Dental Clinic'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-1">
                      {isArabic ? 'رقم هاتف الطبيب / العيادة *' : 'Doctor Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+20 10 0000 0000"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-white text-xs focus:outline-none focus:border-cyan-400 dir-ltr"
                    />
                  </div>

                  {/* Patient Initials */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-1">
                      {isArabic ? 'كود أو رمز المريض' : 'Patient Code / Initials'}
                    </label>
                    <input
                      type="text"
                      name="patientInitials"
                      value={formData.patientInitials}
                      onChange={handleChange}
                      placeholder={isArabic ? 'مثال: PT-9402 أو م.ك' : 'e.g. PT-9402 or M.K.'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-1">
                    {isArabic ? 'نوع التركيبة المطلوبة *' : 'Restoration Type / Service *'}
                  </label>
                  <select
                    name="serviceId"
                    value={formData.serviceId}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.name} className="bg-[#060b11] text-white">
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tooth Numbers & Shade */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-1">
                      {isArabic ? 'أرقام الأسنان (FDI / Universal) *' : 'Tooth Number(s) (FDI / Universal) *'}
                    </label>
                    <input
                      type="text"
                      name="toothNumbers"
                      required
                      value={formData.toothNumbers}
                      onChange={handleChange}
                      placeholder={isArabic ? 'مثال: #11, #12, #21 أو 14-24' : 'e.g. #11, #12, #21 or 14-24'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-1">
                      {isArabic ? 'درجة اللون (Shade Guide) *' : 'Shade System *'}
                    </label>
                    <input
                      type="text"
                      name="shade"
                      value={formData.shade}
                      onChange={handleChange}
                      placeholder="e.g. A1, A2, BL1, 1M1"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                {/* Delivery Date & Urgency */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-1">
                      {isArabic ? 'تاريخ التسليم المستهدف' : 'Target Due / Seating Date'}
                    </label>
                    <input
                      type="date"
                      name="deliveryDate"
                      value={formData.deliveryDate}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-1">
                      {isArabic ? 'أولوية التنفيذ' : 'Production Urgency'}
                    </label>
                    <select
                      name="urgency"
                      value={formData.urgency}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                    >
                      {isArabic ? (
                        <>
                          <option value="جدول معتاد (عادي)" className="bg-[#060b11]">الجدول الزمني المعتاد</option>
                          <option value="مستعجل عالي الأولوية (24-48 ساعة)" className="bg-[#060b11]">⚡ مستعجل عالي الأولوية (24-48 ساعة)</option>
                          <option value="طارئ في نفس اليوم" className="bg-[#060b11]">🚨 طارئ نفس اليوم (Same-Day Emergency)</option>
                        </>
                      ) : (
                        <>
                          <option value="Standard" className="bg-[#060b11]">Standard Schedule</option>
                          <option value="Rush (24-48h)" className="bg-[#060b11]">⚡ Rush Priority (24-48h)</option>
                          <option value="Emergency" className="bg-[#060b11]">🚨 Emergency Same-Day</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                {/* Clinical Notes */}
                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-1">
                    {isArabic ? 'تعليمات وملاحظات تشريحية وجمالية خاصة' : 'Special Anatomical / Characterization Instructions'}
                  </label>
                  <textarea
                    rows={3}
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder={isArabic ? 'مثال: تفاصيل تشريحية واضحة عند الحافة القاطعة، نقطة تماس محكمة أنسياً مع السن #21، مسافة تحضير 1.5 مم...' : 'e.g. Heavy characterization on incisal edge, tight contact mesial of #21, clearance 1.5mm...'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-white text-xs focus:outline-none focus:border-cyan-400"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isArabic ? 'إرسال تفاصيل الروشتة عبر واتساب للمعطيات' : 'Submit & Send Prescription via WhatsApp'}</span>
                  </button>
                  <p className="text-[10px] text-slate-400 text-center mt-2">
                    {isArabic ? 'سيقوم مسؤول استقبال الحالات الرقمية بالمعمل بتأكيد الاستلام خلال دقائق.' : 'Our digital laboratory dispatcher will confirm receipt within 15 minutes.'}
                  </p>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
