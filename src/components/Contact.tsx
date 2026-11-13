import React, { useState } from 'react';
import { Send, Mail, Phone, CheckCircle2, Sparkles } from 'lucide-react';
import { GithubIcon, TelegramIcon } from './icons/SocialIcons';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Frontend Development',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }

    // Trigger confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback if confetti fails
    }

    setSubmitted(true);

    // Prepare telegram direct link
    const telegramText = encodeURIComponent(
      `Assalomu alaykum Abdulaziz!\n\nIsmim: ${formData.name}\nEmail: ${formData.email}\nLoyiha turi: ${formData.projectType}\nXabar: ${formData.message}`
    );

    // Open Telegram after brief delay
    setTimeout(() => {
      window.open(`https://t.me/abdulaziz_obidov02?text=${telegramText}`, '_blank');
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="max-w-2xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/50">
            ✦ LET'S CONNECT
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Have a Project in Mind?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            I'm always open to discussing new opportunities, exciting projects, or just having a chat about tech and ideas.
          </p>

          {/* Social Icons row */}
          <div className="flex items-center gap-3 pt-4">
            <a
              href={personalInfo.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-sky-500 hover:border-sky-400/60 transition-all shadow-sm"
              title="Telegram"
            >
              <TelegramIcon className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-indigo-600 hover:border-indigo-400/60 transition-all shadow-sm"
              title="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-rose-500 hover:border-rose-400/60 transition-all shadow-sm"
              title="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
              className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-emerald-500 hover:border-emerald-400/60 transition-all shadow-sm"
              title="Phone"
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Contact Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Form: Form Inputs */}
          <div className="lg:col-span-8 glass-panel p-8 sm:p-10 rounded-3xl border border-white/80 dark:border-slate-800 shadow-xl">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-500 text-emerald-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Rahmat! Xabaringiz qabul qilindi.
                </h3>
                <p className="text-slate-600 dark:text-slate-300 max-w-md mx-auto text-sm">
                  Telegram ilovangiz ochilmoqda, xabarni to'g'ridan-to'g'ri yuborishingiz mumkin. Tez orada siz bilan bog'lanaman!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200"
                >
                  Yana xabar yozish
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 text-slate-900 dark:text-white text-sm transition-all"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 text-slate-900 dark:text-white text-sm transition-all"
                    />
                  </div>
                </div>

                {/* Project Type Select */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Project Type
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 text-slate-900 dark:text-white text-sm transition-all"
                  >
                    <option value="Frontend Development">Frontend Development (React / Next.js)</option>
                    <option value="Full-Stack Web App">Full-Stack Web App (Node.js, PostgreSQL)</option>
                    <option value="AI Solutions & Chatbots">AI Solutions & Chatbots (OpenAI, Gemini)</option>
                    <option value="Telegram Bot & Mini App">Telegram Bot & Mini App (TMA)</option>
                    <option value="Other Consulting">Boshqa loyiha yoki maslahat</option>
                  </select>
                </div>

                {/* Message Textarea */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about your project, timeline and goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 text-slate-900 dark:text-white text-sm transition-all resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn-gradient w-full py-4 rounded-2xl text-white font-bold text-base shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right Card: Feature Highlights */}
          <div className="lg:col-span-4 glass-panel p-8 rounded-3xl border border-white/80 dark:border-slate-800 shadow-xl space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
              <Sparkles className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Let's Build Something Amazing Together
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Har bir loyihaga individual yondashuv, yuqori sifat va muddatlarga qat'iy rioya etish.
              </p>
            </div>

            <div className="space-y-3.5 pt-2 border-t border-slate-200/80 dark:border-slate-800">
              {[
                "Tezkor javob (24 soat ichida)",
                "Shaffof va aniq muloqot",
                "Mijoz maqsadiga yo'naltirilgan yechim",
                "Uzoq muddatli qo'llab-quvvatlash"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Direct Telegram fast badge */}
            <div className="pt-4">
              <a
                href={personalInfo.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/50 flex items-center justify-between text-sky-700 dark:text-sky-300 hover:bg-sky-100 transition-colors group"
              >
                <span className="text-xs font-bold">Telegram'da tezkor yozish</span>
                <TelegramIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
