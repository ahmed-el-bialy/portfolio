import React, { useState, useMemo, useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown, MessageCircle, Mail, ArrowUpRight } from 'lucide-react';
import { RevealOnScroll, SectionReveal } from './RevealOnScroll';
import { usePlayStoreAppStats } from '../services/playStoreService';
import { AHMED_CONFIG } from '../data/config';

interface FaqEntry {
  q: string;
  a: string;
}

interface FaqAccordionItemProps {
  faq: FaqEntry;
  idx: number;
  isOpen: boolean;
  onToggle: (idx: number) => void;
}

const FaqAccordionItem: React.FC<FaqAccordionItemProps> = React.memo(
  ({ faq, idx, isOpen, onToggle }) => {
    const panelId = `faq-panel-${idx}`;
    const btnId = `faq-btn-${idx}`;

    return (
      <RevealOnScroll delay={idx * 0.03}>
        <div
          className={`card-shimmer rounded-2xl bg-white dark:bg-[#0f1117] border overflow-hidden transition-[border-color,box-shadow] duration-200 hover:shadow-sm ${
            isOpen
              ? 'border-[#0284ff]/45'
              : 'border-slate-200 dark:border-white/10 hover:border-[#0284ff]/40'
          }`}
        >
          <button
            id={btnId}
            type="button"
            onClick={() => onToggle(idx)}
            className="w-full min-h-[52px] flex items-center justify-between gap-3 p-4 sm:p-5 text-start font-bold text-slate-900 dark:text-white text-sm sm:text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284ff]/40 rounded-2xl"
            aria-expanded={isOpen}
            aria-controls={panelId}
          >
            <span className="flex items-center gap-3 min-w-0">
              <span className="font-mono tabular-nums text-xs font-bold text-[#0369a1] dark:text-[#38bdf8] shrink-0">
                0{idx + 1}.
              </span>
              <span>{faq.q}</span>
            </span>
            <ChevronDown
              size={17}
              className={`text-slate-600 dark:text-slate-400 transition-transform duration-200 shrink-0 ${
                isOpen ? 'rotate-180 text-[#0369a1] dark:text-[#38bdf8]' : ''
              }`}
            />
          </button>

          <div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            data-open={isOpen ? 'true' : 'false'}
            className="grid-accordion"
          >
            <div className="grid-accordion-inner">
              <div className="px-4 pb-5 sm:px-5 sm:pb-5 pt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/8">
                {faq.a}
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    );
  }
);

FaqAccordionItem.displayName = 'FaqAccordionItem';

export const FAQSection: React.FC = () => {
  const { lang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { data: playStats } = usePlayStoreAppStats('com.ahmed.revio');

  const downloadsText = playStats?.downloads || '43+';
  const ratingClauseEn = playStats?.rating ? ` and ★ ${playStats.rating} rating` : '';
  const ratingClauseAr = playStats?.rating ? ` وتقييم ★ ${playStats.rating}` : '';

  const faqs = useMemo<FaqEntry[]>(
    () => [
      {
        q:
          lang === 'ar'
            ? 'هل أنت متاح فوراً لوظيفة دوام كامل أو عن بُعد أو للانتقال؟'
            : 'Are you immediately available for full-time, remote, or on-site roles?',
        a:
          lang === 'ar'
            ? 'نعم، متاح للانضمام الفوري كـ Junior Flutter Developer سواء بنظام العمل عن بُعد مع فرق إقليمية وعالمية، أو بدوام كامل/هجين في مصر (المنصورة، القاهرة، الإسكندرية) مع قابلية كاملة للانتقال دون فترة إشعار.'
            : 'Yes — I am available to start immediately as a Junior Flutter Developer for remote teams worldwide as well as full-time or hybrid roles across Egypt (Mansoura, Cairo, Alexandria) with zero notice-period delay.',
      },
      {
        q:
          lang === 'ar'
            ? 'لو عندي فكرة تطبيق أو مشروع فريلانس، كيف تسير خطوات التنفيذ وحتى النشر؟'
            : 'If I want to hire you for a freelance app or MVP, what does the process look like?',
        a:
          lang === 'ar'
            ? 'نبدأ بمكالمة سريعة لتحديد شاشات التطبيق وواجهات API المطلوبة، ثم أسلّم نسخة تجريبية أولى أسبوعياً للاختبار المباشر على هاتفك، وبعدها ننهي اختبارات الأداء ونجهّز الرفع الكامل على Google Play و App Store مع تسليم كود نظيف وموثّق.'
            : 'We start with a quick scope call to map screens, APIs, and milestones. You get working test builds weekly so you can review progress on your real phone, ending with store-ready Android/iOS releases and clean, documented source code.',
      },
      {
        q:
          lang === 'ar'
            ? 'ما الدليل العملي على جودة تطبيقاتك وقدرتك على تسليم منتج حقيقي؟'
            : 'What proof is there that your apps ship smoothly in real production?',
        a:
          lang === 'ar'
            ? `أبرز مثال عملي هو تطبيق Revio المنشور رسمياً على Google Play (تجاوز ${downloadsText} تحميل${ratingClauseAr})، إلى جانب أكثر من 7 تطبيقات Flutter مفتوحة المصدر على GitHub تشمل التجارة الإلكترونية والأفلام والدردشة الفورية والأخبار.`
            : `Revio is live on the Google Play Store (${downloadsText} downloads${ratingClauseEn}) built end-to-end from UI to release signing. Alongside it, 7+ open-source Flutter apps on GitHub prove real-world experience across e-commerce, streaming, real-time chat, and offline storage.`,
      },
      {
        q:
          lang === 'ar'
            ? 'كيف تضمن سهولة صيانة الكود والتعاون مع بقية فريق التطوير والواجهة الخلفية؟'
            : 'How do you keep your codebase maintainable when collaborating with a team?',
        a:
          lang === 'ar'
            ? 'أفصل واجهة المستخدم عن منطق العمل والبيانات باستخدام Clean Architecture و BLoC/Cubit، وأتبع أسلوب عمل Git واضحاً مع معالجة أخطاء الشبكة وتوثيق عقود API، مما يسهّل على أي مطور أو فريق قراءة الكود وتطوير ميزات جديدة دون تعارض.'
            : 'Every project separates UI, business logic, and network/data layers using Clean Architecture and BLoC/Cubit, paired with clean Git branches and predictable error handling—so backend engineers and teammates can onboard and extend features quickly.',
      },
      {
        q:
          lang === 'ar'
            ? 'هل دراستك الجامعية في الذكاء الاصطناعي تؤثر على التزامك بساعات العمل؟'
            : 'Does your AI degree at Kafrelsheikh University affect full-time availability?',
        a:
          lang === 'ar'
            ? 'لا إطلاقاً؛ جدول محاضراتي منظم ومتوافق بالكامل مع الالتزام بمواعيد التسليم وساعات العمل اليومية واجتماعات الفريق، بل تمنحني الدراسة تفوقاً في الخوارزميات وهياكل البيانات ودمج أدوات الذكاء الاصطناعي داخل التطبيقات.'
            : 'Not at all — my university schedule is structured around regular daily engineering hours, sprint standups, and client milestones, while sharpening my foundation in algorithms, data structures, and AI feature integration.',
      },
    ],
    [lang, downloadsText, ratingClauseAr, ratingClauseEn]
  );

  const handleToggleFaq = useCallback((idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  }, []);

  return (
    <section
      id="faq"
      className="scroll-mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 w-full"
    >
      <SectionReveal>
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div
            className={`text-xs font-semibold text-[#0369a1] dark:text-[#38bdf8] mb-2 ${
              lang === 'ar' ? 'font-sans' : 'font-mono'
            }`}
          >
            {lang === 'ar' ? 'إجابات للـ HR والعملاء' : 'Recruiter & Client FAQ'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {lang === 'ar'
              ? 'أسئلة عملية قبل أن نبدأ العمل معاً'
              : 'Practical Answers Before We Work Together'}
          </h2>
        </RevealOnScroll>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <FaqAccordionItem
              key={faq.q}
              faq={faq}
              idx={idx}
              isOpen={openIndex === idx}
              onToggle={handleToggleFaq}
            />
          ))}
        </div>

        {/* Direct Question / WhatsApp CTA Card */}
        <RevealOnScroll delay={0.12} className="mt-6 sm:mt-8">
          <div className="card-shimmer rounded-2xl bg-gradient-to-br from-emerald-500/[0.08] via-white to-[#0284ff]/[0.06] dark:from-emerald-500/[0.12] dark:via-[#0f1117] dark:to-[#0284ff]/[0.08] border border-emerald-500/25 dark:border-emerald-400/25 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                {lang === 'ar'
                  ? 'عندك سؤال إضافي أو تفاصيل مشروع؟'
                  : 'Have another question or project scope in mind?'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {lang === 'ar'
                  ? 'ابعتلي مباشرة على واتساب وهرد عليك في نفس اليوم بخصوص المقابلات أو الفريلانس.'
                  : 'Message me directly on WhatsApp for a same-day reply on interviews, freelance MVPs, or availability.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={AHMED_CONFIG.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-kinetic inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] sm:min-h-[40px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
              >
                <MessageCircle size={16} />
                <span>{lang === 'ar' ? 'اسألني على واتساب' : 'Ask on WhatsApp'}</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href={`mailto:${AHMED_CONFIG.email}?subject=${encodeURIComponent(
                  'Quick Question — Flutter Opportunity'
                )}`}
                className="btn-kinetic inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] sm:min-h-[40px] rounded-xl bg-white dark:bg-white/[0.06] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-white/15 hover:border-[#0284ff]/60 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Mail size={15} />
                <span>{lang === 'ar' ? 'أرسل إيميل' : 'Send Email'}</span>
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </SectionReveal>
    </section>
  );
};
