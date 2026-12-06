import { useEffect, useState } from 'react';
import {
  X,
  BookOpen,
  Globe,
  Download,
  Calendar,
  MapPin,
  ArrowRight,
  Share2,
  Check
} from 'lucide-react';
import {
  DeclarationLang,
  FINAL_DECLARATION_COVER_IMAGE,
  FINAL_DECLARATION_DATA
} from '../data/finalDeclarationData.ts';

interface SolidarityPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDeclaration?: (lang: DeclarationLang) => void;
  onOpenProgram?: () => void;
}

export default function SolidarityPopupModal({
  isOpen,
  onClose,
  onOpenDeclaration
}: SolidarityPopupModalProps) {
  const [lang, setLang] = useState<DeclarationLang>('tr');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const data = FINAL_DECLARATION_DATA[lang];

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${data.title} — ${data.shareUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-stone-950/75 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="final-decl-popup-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FBF9F5] border border-stone-200 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Bar & Language Switch + Close */}
        <div className="bg-gradient-to-r from-[#0B4F71] via-[#15455E] to-[#1F3A33] px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[11px] font-extrabold uppercase tracking-wider">
              {lang === 'tr' ? 'Yeni · Sonuç Bildirgesi' : 'New · Final Declaration'}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-xs text-sky-100 font-semibold">
              <Calendar className="w-3.5 h-3.5 text-amber-300" />
              <span>{data.badge}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* TR / EN Switch */}
            <div className="inline-flex items-center bg-black/25 p-0.5 rounded-lg border border-white/20">
              <button
                type="button"
                onClick={() => setLang('tr')}
                className={`px-2.5 py-1 rounded-md text-xs font-extrabold transition-colors cursor-pointer ${
                  lang === 'tr'
                    ? 'bg-white text-[#0B4F71]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                🇹🇷 TR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-md text-xs font-extrabold transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-[#0B4F71]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                🌐 EN
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'tr' ? 'Pencereyi Kapat' : 'Close'}
              className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Cover Poster */}
          <div className="md:col-span-5 flex justify-center">
            <div
              onClick={() => {
                if (onOpenDeclaration) onOpenDeclaration(lang);
                onClose();
              }}
              className="w-56 sm:w-64 md:w-full max-w-[290px] rounded-xl overflow-hidden border border-stone-300 shadow-md bg-white cursor-pointer hover:shadow-lg transition-shadow"
            >
              <img
                src={FINAL_DECLARATION_COVER_IMAGE}
                alt={data.title}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Summary & Action Buttons */}
          <div className="md:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0B4F71]">
              <MapPin className="w-3.5 h-3.5 text-[#3E8226]" />
              <span>{data.dateLocation}</span>
            </div>

            <h2
              id="final-decl-popup-title"
              className="font-serif text-xl sm:text-2xl font-extrabold text-stone-900 leading-snug"
            >
              {data.title}
            </h2>

            <p className="font-serif text-sm sm:text-base font-bold text-[#0B4F71] leading-snug">
              {data.subtitle}
            </p>

            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              {lang === 'tr'
                ? "15–16–17 Kasım 2026 tarihlerinde Antalya'da Büyük İklim Adaleti Yürüyüşü, Halk Kürsüsü ve uluslararası oturumlarla tamamlanan Forumumuzun 11 bölüm ve 76 maddelik Sonuç Bildirgesi Türkçe ve İngilizce olarak yayınlanmıştır."
                : 'Following the Great Climate Justice March, the People’s Platform and two days of international sessions in Antalya on 15–17 November 2026, our 76-article Final Declaration across 11 chapters is now published in English and Turkish.'}
            </p>

            <div className="p-3.5 rounded-xl bg-[#1F3A33]/8 border-l-4 border-[#1F3A33] text-xs sm:text-sm font-bold text-[#1F3A33]">
              {lang === 'tr'
                ? '“COP31 bitti, mücadele sürüyor! Yaşamı savunacağız, geleceğimizi birlikte kuracağız!”'
                : '“COP31 is over. The struggle continues! We will defend life and build our future together!”'}
            </div>

            {/* Primary Reading Buttons */}
            <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (onOpenDeclaration) onOpenDeclaration('tr');
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0B4F71] hover:bg-[#083B54] text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Sonuç Bildirgesini Oku (TR)</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onOpenDeclaration) onOpenDeclaration('en');
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1F3A33] hover:bg-[#152823] text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
              >
                <Globe className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>Read Declaration (EN)</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>

            {/* Secondary PDF & Share Row */}
            <div className="pt-2 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={FINAL_DECLARATION_DATA.tr.pdfUrl}
                  download={FINAL_DECLARATION_DATA.tr.pdfFilename}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 text-xs font-bold transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#0B4F71]" />
                  <span>PDF İndir (TR)</span>
                </a>
                <a
                  href={FINAL_DECLARATION_DATA.en.pdfUrl}
                  download={FINAL_DECLARATION_DATA.en.pdfFilename}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 text-xs font-bold transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#1F3A33]" />
                  <span>PDF (EN)</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-[#0B4F71] border border-sky-200 text-xs font-bold transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-800">
                      {lang === 'tr' ? 'Kopyalandı!' : 'Copied!'}
                    </span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{lang === 'tr' ? 'Linki Kopyala' : 'Copy Link'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
