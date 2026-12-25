import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowUpRight, CheckCircle2, Mail, Phone, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, TelegramIcon } from './icons/SocialIcons';
import { Magnetic } from './spatial/Magnetic';
import { ScrollCameraSection } from './spatial/ScrollCameraSection';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Frontend Development',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    try {
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#10B981', '#F59E0B', '#F8FAFC'],
      });
    } catch {
      // ignore if confetti fails in restricted environment
    }

    setSubmitted(true);

    const telegramText = encodeURIComponent(
      `Assalomu alaykum Abdulaziz!\n\nIsmim: ${formData.name}\nEmail: ${formData.email}\nLoyiha turi: ${formData.projectType}\nXabar: ${formData.message}`
    );

    setTimeout(() => {
      window.open(`https://t.me/abdulaziz_obidov02?text=${telegramText}`, '_blank');
    }, 1000);
  };

  const directChannels = [
    {
      label: 'Telegram',
      handle: personalInfo.telegram,
      href: personalInfo.telegramUrl,
      icon: TelegramIcon,
      accent: 'emerald',
      external: true,
    },
    {
      label: 'GitHub',
      handle: 'abdulaziz-obidov',
      href: personalInfo.github,
      icon: GithubIcon,
      accent: 'amber',
      external: true,
    },
    {
      label: 'Email',
      handle: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      accent: 'emerald',
      external: false,
    },
    {
      label: 'Phone',
      handle: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s+/g, '')}`,
      icon: Phone,
      accent: 'amber',
      external: false,
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative">
      <ScrollCameraSection className="max-w-6xl mx-auto">
        <div className="space-y-3 max-w-2xl mb-12">
          <p className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.2em] text-slate-400">
            <span className="text-amber-400">06</span> // Initiate Project
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] leading-[1.06]">
            Have a Project in Mind?
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Yangi g&apos;oya, veb-ilova, AI yordamchi yoki Telegram Mini App bo&apos;yicha hamkorlik uchun to&apos;g&apos;ridan-to&apos;g&apos;ri yozing.
          </p>
        </div>

        {/* Split Obsidian Contact Monolith */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Cols: Project Inquiry Form */}
          <div
            data-accent="emerald"
            className="lg:col-span-7 obsidian-card rounded-3xl p-6 sm:p-8 lg:p-9 min-w-0 flex flex-col justify-center"
          >
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl obsidian-well border border-emerald-500/45 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  Rahmat! Xabaringiz tayyorlandi.
                </h3>
                <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
                  Telegram ilovangiz ochilmoqda — xabarni to&apos;g&apos;ridan-to&apos;g&apos;ri yuborishingiz mumkin. Tez orada javob beraman!
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-obsidian-glass min-h-[44px] px-6 rounded-xl text-xs font-semibold mt-2 cursor-pointer"
                >
                  Yana xabar yozish
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 block"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Sardor Alimov"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full min-h-[46px] px-4 rounded-xl obsidian-well text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/70 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 block"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full min-h-[46px] px-4 rounded-xl obsidian-well text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/70 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-type"
                    className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 block"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-type"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full min-h-[46px] px-4 rounded-xl obsidian-well text-sm text-[#F8FAFC] focus:outline-none focus:border-emerald-500/70 transition-colors"
                  >
                    <option value="Frontend Development" className="bg-[#0B0D12]">
                      Frontend Development (React / Next.js)
                    </option>
                    <option value="Full-Stack Web App" className="bg-[#0B0D12]">
                      Full-Stack Web App (Node.js, PostgreSQL)
                    </option>
                    <option value="AI Solutions & Chatbots" className="bg-[#0B0D12]">
                      AI Solutions &amp; Chatbots (OpenAI, Gemini)
                    </option>
                    <option value="Telegram Bot & Mini App" className="bg-[#0B0D12]">
                      Telegram Bot &amp; Mini App (TMA)
                    </option>
                    <option value="Other Consulting" className="bg-[#0B0D12]">
                      Boshqa loyiha yoki maslahat
                    </option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 block"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Loyihangiz maqsadi, muddati va asosiy talablarini qisqacha yozing..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-4 rounded-xl obsidian-well text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/70 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-obsidian-emerald w-full min-h-[48px] rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Send via Telegram</span>
                  <Send className="w-4 h-4 text-emerald-400" />
                </button>
              </form>
            )}
          </div>

          {/* Right 5 Cols: Direct Magnetic Contact Channels & Guarantees */}
          <div
            data-accent="amber"
            className="lg:col-span-5 obsidian-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-7 min-w-0"
          >
            <div className="space-y-3">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-amber-400">
                Direct Channels
              </p>
              <h3 className="font-display text-2xl font-bold text-[#F8FAFC] leading-snug">
                Let&apos;s Build Something Enduring
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Har bir loyihaga individual yondashuv, toza arxitektura va belgilangan muddatga qat&apos;iy rioya qilish.
              </p>
            </div>

            <div className="space-y-2.5">
              {directChannels.map((ch) => {
                const Icon = ch.icon;
                const isEmerald = ch.accent === 'emerald';
                return (
                  <Magnetic key={ch.label} strength={0.14} maxShift={5} className="w-full">
                    <a
                      href={ch.href}
                      target={ch.external ? '_blank' : undefined}
                      rel={ch.external ? 'noopener noreferrer' : undefined}
                      className={`w-full min-h-[58px] px-4 py-3 rounded-xl obsidian-well flex items-center justify-between gap-3 transition-colors group ${
                        isEmerald
                          ? 'hover:border-emerald-500/50'
                          : 'hover:border-amber-500/50'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center shrink-0 ${
                            isEmerald ? 'text-emerald-400' : 'text-amber-400'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium text-slate-400">
                            {ch.label}
                          </div>
                          <div className="font-mono-tech text-xs text-[#F8FAFC] truncate">
                            {ch.handle}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#F8FAFC] transition-colors shrink-0" />
                    </a>
                  </Magnetic>
                );
              })}
            </div>

            <div className="pt-4 border-t border-white/[0.06] space-y-2.5">
              {[
                '24 soat ichida tezkor javob',
                'Shaffof jarayon va muntazam yangilanishlar',
                'Ishga tushirgandan keyingi texnik ko\'mak',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollCameraSection>
    </section>
  );
};
