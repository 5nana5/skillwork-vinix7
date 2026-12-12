'use client';

import { ExternalLink, Globe, GraduationCap, Mail } from 'lucide-react';
import { useLang } from '@/lib/i18n';

export function AboutVinixSection() {
  const { t } = useLang();

  return (
    <section
      id="tentang"
      className="scroll-mt-24 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800/80 dark:bg-slate-900/60"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <span className="inline-block rounded-full bg-blue-600/10 px-3 py-1 text-xs font-bold text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
            {t.aboutBadge}
          </span>
          <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            {t.aboutTitle}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t.aboutBody}
          </p>

          <div className="pt-2">
            <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t.portalHeader}
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href="https://vinix7.id"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 transition hover:border-blue-500 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-blue-600/10 p-2 text-blue-600 dark:text-blue-400">
                    <Globe className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold">{t.webProfile}</div>
                    <div className="text-[11px] text-slate-500">https://vinix7.id</div>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-500" />
              </a>

              <a
                href="https://lms.vinix7.id/"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-amber-400/15 p-2 text-amber-500">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold">{t.lmsPortal}</div>
                    <div className="text-[11px] text-slate-500">https://lms.vinix7.id/</div>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-amber-400" />
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/50 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300">
            <Mail className="h-4 w-4 shrink-0 text-blue-500" />
            <span>{t.partnerNote}</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950 shadow-md dark:border-slate-800">
            <img
              src="/dokumentasi1.jpg"
              alt="Komunitas dan Peserta Program VINIX7"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="flex items-center justify-between bg-slate-900 px-4 py-2.5 text-xs text-slate-300">
              <span className="font-semibold text-white">VINIX7</span>
              <span className="text-[11px] text-amber-400">
                Talenta & Mentorship
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
