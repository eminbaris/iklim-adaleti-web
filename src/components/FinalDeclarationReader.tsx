/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import {
  FileText,
  Download,
  Share2,
  Check,
  Search,
  X,
  Globe,
  BookOpen,
  Printer,
  ZoomIn,
  Copy,
  Calendar,
  MapPin
} from 'lucide-react';
import {
  DeclarationLang,
  FINAL_DECLARATION_COVER_IMAGE,
  FINAL_DECLARATION_DATA
} from '../data/finalDeclarationData.ts';

interface FinalDeclarationReaderProps {
  lang: DeclarationLang;
  onChangeLang: (next: DeclarationLang) => void;
  onOpenSignModal?: () => void;
}

export default function FinalDeclarationReader({
  lang,
  onChangeLang
}: FinalDeclarationReaderProps) {
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedArticleNum, setCopiedArticleNum] = useState<number | null>(null);
  const [coverLightboxOpen, setCoverLightboxOpen] = useState(false);

  const content = FINAL_DECLARATION_DATA[lang];

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase(lang === 'tr' ? 'tr-TR' : 'en-US');
    const baseChapters =
      selectedChapterId === 'all'
        ? content.chapters
        : content.chapters.filter((ch) => ch.id === selectedChapterId);

    if (!q) return baseChapters;

    const numQuery = q.replace(/^(madde|art\.?|article)\s*/i, '').trim();
    const exactNum = /^\d+$/.test(numQuery) ? Number(numQuery) : null;

    return baseChapters
      .map((ch) => {
        const titleMatches =
          ch.fullTitle.toLocaleLowerCase(lang === 'tr' ? 'tr-TR' : 'en-US').includes(q) ||
          ch.shortTitle.toLocaleLowerCase(lang === 'tr' ? 'tr-TR' : 'en-US').includes(q);

        const matchingArticles = ch.articles.filter((art) => {
          if (exactNum !== null) {
            return art.num === exactNum;
          }
          return art.text.toLocaleLowerCase(lang === 'tr' ? 'tr-TR' : 'en-US').includes(q);
        });

        if (titleMatches && exactNum === null && matchingArticles.length === 0) {
          return ch;
        }
        return {
          ...ch,
          articles: matchingArticles
        };
      })
      .filter((ch) => ch.articles.length > 0);
  }, [content.chapters, lang, searchQuery, selectedChapterId]);

  const handleCopyShareLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${content.title} — ${content.shareUrl}`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleCopySingleArticle = (num: number, text: string) => {
    if (navigator.clipboard) {
      const prefix = lang === 'tr' ? `Madde ${num}` : `Article ${num}`;
      const citation = `${prefix}: "${text}" — ${content.title} (${content.shareUrl})`;
      navigator.clipboard.writeText(citation);
      setCopiedArticleNum(num);
      setTimeout(() => setCopiedArticleNum(null), 2200);
    }
  };

  const handleSelectChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    const readerEl = document.getElementById('final-declaration-content-top');
    if (readerEl) {
      readerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const whatsappText =
    lang === 'tr'
      ? `🌱 ULUSLARARASI İKLİM ADALETİ FORUMU SONUÇ BİLDİRGESİ (15–16–17 Kasım 2026, Antalya) yayında!\n\n"${content.subtitle}"\n\nTam metin (TR / EN): ${content.shareUrl}`
      : `🌱 FINAL DECLARATION OF THE INTERNATIONAL CLIMATE JUSTICE FORUM (15–17 November 2026, Antalya) is out!\n\n"${content.subtitle}"\n\nRead full text (EN / TR): ${content.shareUrl}`;

  const twitterText =
    lang === 'tr'
      ? `🌱 Uluslararası İklim Adaleti Forumu Sonuç Bildirgesi (15–17 Kasım 2026, Antalya) yayında! COP31 bitti, mücadele sürüyor! #İklimAdaleti #COP31`
      : `🌱 Final Declaration of the International Climate Justice Forum (15–17 Nov 2026, Antalya) is out! COP31 is over. The struggle continues! #ClimateJustice #COP31`;

  return (
    <div className="mb-14">
      {/* Main Featured Banner & Header Card */}
      <div className="bg-gradient-to-br from-[#0B4F71] via-[#123E54] to-[#1F3A33] text-white rounded-2xl p-5 sm:p-8 lg:p-10 shadow-md relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '22px 22px'
          }}
          aria-hidden="true"
        />

        {/* Top Language Switcher & Meta Badges */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/15">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-sky-100 border border-white/20">
              <Calendar className="w-3.5 h-3.5 text-amber-300" />
              <span>{content.badge}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-100 border border-emerald-300/30">
              <BookOpen className="w-3.5 h-3.5 text-emerald-300" />
              <span>{content.ui.readTimeLabel}</span>
            </span>
          </div>

          {/* Prominent TR / EN Language Switcher */}
          <div
            role="group"
            aria-label="Dil Seçimi / Language Switcher"
            className="inline-flex items-center bg-black/30 p-1 rounded-xl border border-white/20"
          >
            <button
              type="button"
              onClick={() => onChangeLang('tr')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                lang === 'tr'
                  ? 'bg-white text-[#0B4F71] shadow-xs'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <span>🇹🇷</span>
              <span>Türkçe</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-[#0B4F71] shadow-xs'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>English</span>
            </button>
          </div>
        </div>

        {/* Cover Image + Title & Primary Actions */}
        <div className="relative pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Official Cover Graphic */}
          <div className="lg:col-span-4 xl:col-span-3 flex justify-center">
            <div
              onClick={() => setCoverLightboxOpen(true)}
              className="group relative w-56 sm:w-64 lg:w-full max-w-[270px] rounded-xl overflow-hidden border-2 border-white/30 shadow-xl bg-white cursor-zoom-in"
            >
              <img
                src={FINAL_DECLARATION_COVER_IMAGE}
                alt={content.title}
                className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[11px] font-bold px-2.5 py-1 rounded-md inline-flex items-center gap-1">
                <ZoomIn className="w-3 h-3" />
                <span>{lang === 'tr' ? 'Büyüt' : 'Zoom'}</span>
              </div>
            </div>
          </div>

          {/* Headline, Motto, Quote & Download/Share Bar */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-300">
              <MapPin className="w-3.5 h-3.5" />
              <span>{content.dateLocation}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-white">
              {content.title}
            </h2>

            <p className="font-serif text-base sm:text-xl font-semibold text-sky-100 leading-snug">
              {content.subtitle}
            </p>

            <blockquote className="border-l-4 border-amber-300 pl-4 py-1 text-sm sm:text-base italic text-white/90 bg-white/5 rounded-r-lg pr-4">
              “{content.coverQuote}”
            </blockquote>

            {/* Action & Share Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <a
                href={content.pdfUrl}
                download={content.pdfFilename}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{content.ui.downloadPdf}</span>
              </a>

              <a
                href={
                  lang === 'tr'
                    ? FINAL_DECLARATION_DATA.en.pdfUrl
                    : FINAL_DECLARATION_DATA.tr.pdfUrl
                }
                download={
                  lang === 'tr'
                    ? FINAL_DECLARATION_DATA.en.pdfFilename
                    : FINAL_DECLARATION_DATA.tr.pdfFilename
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs sm:text-sm font-bold transition-colors"
              >
                <FileText className="w-4 h-4 text-sky-200" />
                <span>{lang === 'tr' ? 'English PDF' : 'Türkçe PDF'}</span>
              </a>

              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-stone-950 text-xs sm:text-sm font-extrabold transition-colors"
              >
                <span>{content.ui.shareWhatsapp}</span>
              </a>

              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  twitterText
                )}&url=${encodeURIComponent(content.shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-stone-950 hover:bg-stone-900 text-white border border-white/20 text-xs sm:text-sm font-bold transition-colors"
              >
                <span>{content.ui.shareTwitter}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span className="text-emerald-200">{content.ui.copiedLink}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-sky-200" />
                    <span>{content.ui.copyLink}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white/90 border border-white/20 text-xs sm:text-sm font-bold transition-colors cursor-pointer print:hidden"
              >
                <Printer className="w-4 h-4" />
                <span>{content.ui.printBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Reader Workspace: Sticky Sidebar TOC + Wide Single-Column Manifesto */}
      <div
        id="final-declaration-content-top"
        className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start scroll-mt-24"
      >
        {/* Left Column: Sticky Table of Contents & Search (Desktop) + Horizontal Filter Bar (Mobile) */}
        <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-28 space-y-4 print:hidden">
          {/* Search Input */}
          <div className="bg-[#FBF9F5] border border-stone-200/90 rounded-xl p-3.5 shadow-2xs">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={content.ui.searchPlaceholder}
                className="w-full pl-9 pr-8 py-2 bg-white border border-stone-300 rounded-lg text-xs sm:text-sm text-stone-800 placeholder:text-stone-400 focus:outline-2 focus:outline-[#0B4F71]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={content.ui.clearSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Mobile Horizontal Chapter Selector Pills */}
          <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            <button
              type="button"
              onClick={() => handleSelectChapter('all')}
              className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                selectedChapterId === 'all'
                  ? 'bg-[#0B4F71] text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 border border-stone-200'
              }`}
            >
              {content.ui.allSectionsBtn}
            </button>
            {content.chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleSelectChapter(ch.id)}
                className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  selectedChapterId === ch.id
                    ? 'bg-[#1F3A33] text-white shadow-xs'
                    : 'bg-stone-100 text-stone-700 border border-stone-200'
                }`}
              >
                {ch.roman ? `${ch.roman}. ${ch.shortTitle}` : ch.shortTitle}
              </button>
            ))}
          </div>

          {/* Desktop Chapter List Card */}
          <nav
            aria-label={content.ui.tocTitle}
            className="hidden lg:block bg-[#FBF9F5] border border-stone-200/90 rounded-2xl p-4 shadow-2xs max-h-[calc(100vh-12rem)] overflow-y-auto"
          >
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B4F71] px-2 pb-2.5 mb-2 border-b border-stone-200">
              {content.ui.tocTitle}
            </div>

            <div className="space-y-1">
              <button
                type="button"
                onClick={() => handleSelectChapter('all')}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-extrabold transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  selectedChapterId === 'all'
                    ? 'bg-[#0B4F71] text-white shadow-2xs'
                    : 'text-stone-800 hover:bg-stone-200/70'
                }`}
              >
                <span>{content.ui.allSectionsBtn}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded ${
                    selectedChapterId === 'all'
                      ? 'bg-white/20 text-white'
                      : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  1–76
                </span>
              </button>

              {content.chapters.map((ch) => {
                const isActive = selectedChapterId === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSelectChapter(ch.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                      isActive
                        ? 'bg-[#1F3A33] text-white shadow-2xs'
                        : 'text-stone-700 hover:bg-stone-200/60'
                    }`}
                  >
                    <span className="text-xs font-semibold leading-snug">
                      <strong className={isActive ? 'text-amber-300' : 'text-[#0B4F71]'}>
                        {ch.roman ? `${ch.roman}. ` : ''}
                      </strong>
                      {ch.shortTitle}
                    </span>
                    <span
                      className={`shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded mt-0.5 ${
                        isActive
                          ? 'bg-white/15 text-emerald-200'
                          : 'bg-stone-200/80 text-stone-600'
                      }`}
                    >
                      {ch.articles[0]?.num}–{ch.articles[ch.articles.length - 1]?.num}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Right Column: Clean Editorial Reading Sheet */}
        <div className="lg:col-span-8 xl:col-span-9 bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-8 md:p-10 shadow-xs">
          {filteredChapters.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="font-serif text-lg font-bold text-stone-700">
                {content.ui.noResults}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedChapterId('all');
                }}
                className="px-4 py-2 rounded-lg bg-[#0B4F71] text-white text-xs font-bold cursor-pointer"
              >
                {content.ui.allSectionsBtn}
              </button>
            </div>
          ) : (
            <div className="space-y-10 max-w-3xl mx-auto">
              {filteredChapters.map((chapter, cIdx) => (
                <section
                  key={chapter.id}
                  id={`decl-${chapter.id}`}
                  className={cIdx > 0 ? 'pt-8 border-t border-stone-200' : ''}
                >
                  {/* Chapter Heading */}
                  <div className="mb-6">
                    <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#3E8226] bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-md mb-2">
                      <span>{chapter.rangeLabel}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-extrabold text-[#0B4F71] leading-snug">
                      {chapter.fullTitle}
                    </h3>
                  </div>

                  {/* Numbered Articles */}
                  <div className="space-y-5">
                    {chapter.articles.map((art) => (
                      <div
                        key={art.num}
                        id={`madde-${art.num}`}
                        className="group relative rounded-xl p-3.5 sm:p-4 -mx-3.5 sm:-mx-4 hover:bg-[#FBF9F5] transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3 mb-1.5">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#0B4F71]/10 text-[#0B4F71] font-extrabold text-xs sm:text-[13px] tracking-wide">
                            {content.ui.articlePrefix} {art.num}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleCopySingleArticle(art.num, art.text)}
                            title={
                              lang === 'tr'
                                ? 'Bu maddeyi alıntı olarak kopyala'
                                : 'Copy this article as quote'
                            }
                            className="opacity-70 sm:opacity-0 group-hover:opacity-100 focus:opacity-100 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold text-stone-500 hover:text-[#0B4F71] hover:bg-white border border-transparent hover:border-stone-200 transition-all cursor-pointer print:hidden"
                          >
                            {copiedArticleNum === art.num ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-700">
                                  {lang === 'tr' ? 'Kopyalandı' : 'Copied'}
                                </span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>{lang === 'tr' ? 'Alıntıla' : 'Quote'}</span>
                              </>
                            )}
                          </button>
                        </div>

                        <p className="text-[15px] sm:text-[16.5px] text-stone-800 leading-[1.78] font-normal">
                          {art.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Bridge Callout after Article 12 */}
                  {chapter.bridgeStatement && !searchQuery && (
                    <div className="mt-6 p-4 sm:p-5 rounded-xl bg-[#0B4F71]/5 border-l-4 border-[#0B4F71] font-serif text-base sm:text-lg font-bold text-[#0B4F71] leading-relaxed">
                      {chapter.bridgeStatement}
                    </div>
                  )}

                  {/* Closing Manifesto Callout after Article 76 */}
                  {chapter.closingParagraphs && !searchQuery && (
                    <div className="mt-8 pt-6 border-t-2 border-stone-200 space-y-5">
                      {chapter.closingParagraphs.map((cp, idx) => (
                        <p
                          key={idx}
                          className="text-[15.5px] sm:text-[17px] text-stone-900 font-medium leading-[1.8]"
                        >
                          {cp}
                        </p>
                      ))}

                      {chapter.closingSlogans && (
                        <div className="mt-6 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#1F3A33] to-[#0B4F71] text-white text-center space-y-2 shadow-sm">
                          {chapter.closingSlogans.map((sl, idx) => (
                            <p
                              key={idx}
                              className={
                                idx === 0
                                  ? 'text-base sm:text-lg font-bold text-amber-300 tracking-wide'
                                  : 'font-serif text-xl sm:text-2xl font-extrabold tracking-tight text-white'
                              }
                            >
                              {sl}
                            </p>
                          ))}
                          {chapter.signature && (
                            <p className="pt-3 text-xs sm:text-sm font-extrabold tracking-widest text-sky-200 uppercase">
                              — {chapter.signature} —
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </section>
              ))}

              {/* Chapter Filter Navigation Footer when viewing a single chapter */}
              {selectedChapterId !== 'all' && (
                <div className="pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 print:hidden">
                  <button
                    type="button"
                    onClick={() => handleSelectChapter('all')}
                    className="px-4 py-2.5 rounded-xl bg-[#0B4F71] hover:bg-[#083B54] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    {content.ui.allSectionsBtn}
                  </button>

                  {(() => {
                    const currIdx = content.chapters.findIndex(
                      (c) => c.id === selectedChapterId
                    );
                    const nextCh =
                      currIdx >= 0 && currIdx < content.chapters.length - 1
                        ? content.chapters[currIdx + 1]
                        : null;
                    if (!nextCh) return null;
                    return (
                      <button
                        type="button"
                        onClick={() => handleSelectChapter(nextCh.id)}
                        className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-900 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                      >
                        {lang === 'tr' ? 'Sonraki Bölüm:' : 'Next Chapter:'}{' '}
                        {nextCh.roman ? `${nextCh.roman}. ` : ''}
                        {nextCh.shortTitle} →
                      </button>
                    );
                  })()}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Cover Image Lightbox */}
      {coverLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 overflow-auto"
          onClick={() => setCoverLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setCoverLightboxOpen(false)}
            className="fixed top-4 right-4 z-50 p-2.5 rounded-full bg-white/90 text-stone-900 hover:bg-white shadow-lg cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={FINAL_DECLARATION_COVER_IMAGE}
            alt={content.title}
            className="max-w-full max-h-[92vh] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
