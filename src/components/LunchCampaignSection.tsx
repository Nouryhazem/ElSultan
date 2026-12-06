import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { LUNCH_PROMOTION_CONFIG, getVilniusLunchState } from '../data/business';
import { Locale, MENU_ITEMS, MenuItem, formatCents } from '../data/menu';
import { LUNCH_CAMPAIGN_HERO_IMAGE } from '../data/productImages';
import { TranslationBundle } from '../i18n/translations';
import { EASE_APPLE, EditorialReveal, EditorialRule } from './ScrollReveal';
import { soundManager } from '../utils/sound';

interface LunchCampaignSectionProps {
  locale: Locale;
  t: TranslationBundle;
  onExploreLunchCategory: () => void;
  onSelectLunchDish: (dishId: string) => void;
}

export const LunchCampaignSection: React.FC<LunchCampaignSectionProps> = ({
  locale,
  t,
  onExploreLunchCategory,
  onSelectLunchDish,
}) => {
  const prefersReduced = useReducedMotion();
  const [vilniusClock, setVilniusClock] = useState(() => getVilniusLunchState());

  useEffect(() => {
    const id = window.setInterval(() => {
      setVilniusClock(getVilniusLunchState());
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (vilniusClock.isExpired) return null;

  const lunchMeals = LUNCH_PROMOTION_CONFIG.recommendedDishIds
    .map((id) => MENU_ITEMS.find((item) => item.id === id))
    .filter((item): item is MenuItem => Boolean(item && item.available));

  return (
    <section
      id="lunch-campaign"
      aria-labelledby="lunch-campaign-heading"
      className="relative bg-[#FAF5EB] text-[#191B1A] py-14 sm:py-20 lg:py-26 px-4 sm:px-8 lg:px-16 border-b border-[#191B1A]/12 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto space-y-10 lg:space-y-14">
        {/* Quiet Architectural Top Masthead */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em]">
            <span className="text-[#672938]">{t.lunchCampaign.eyebrow}</span>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[#191B1A]/75 tabular-nums">
              <span>{t.lunchCampaign.schedule}</span>
              {vilniusClock.isWindowActive && vilniusClock.vilniusTimeLabel && (
                <>
                  <span aria-hidden="true" className="text-[#191B1A]/28">
                    ·
                  </span>
                  <span className="text-[#672938] normal-case tracking-normal font-bold">
                    {t.lunchCampaign.activeStatus} ({vilniusClock.vilniusTimeLabel})
                  </span>
                </>
              )}
            </div>
          </div>
          <EditorialRule tone="dark" />
        </div>

        {/* Asymmetric Editorial Spread ("The Lunch Table") */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left 5 Columns: Crisp Editorial Typographic Hierarchy */}
          <EditorialReveal className="order-2 lg:order-1 lg:col-span-5 space-y-7">
            <div className="space-y-4">
              <h2
                id="lunch-campaign-heading"
                className="font-display text-[clamp(2.65rem,5vw,4.5rem)] leading-[0.9] tracking-[-0.03em] text-[#672938] tabular-nums text-balance"
              >
                {t.lunchCampaign.headline}
              </h2>
              <p className="text-base sm:text-lg text-[#191B1A]/82 leading-relaxed max-w-md">
                {t.lunchCampaign.supportingLine}
              </p>
            </div>

            {/* Clean Hairline Specification List */}
            <dl className="divide-y divide-[#191B1A]/12 border-t border-b border-[#191B1A]/12 text-xs sm:text-sm max-w-md">
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-[#191B1A]/58 font-bold uppercase tracking-[0.12em] text-[11px]">
                  01
                </dt>
                <dd className="font-bold text-[#191B1A] text-right">
                  {t.lunchCampaign.valueSoup}
                </dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-[#191B1A]/58 font-bold uppercase tracking-[0.12em] text-[11px]">
                  02
                </dt>
                <dd className="font-bold text-[#191B1A] text-right">
                  {t.lunchCampaign.valueSide}
                </dd>
              </div>
            </dl>

            {/* Primary Campaign Action */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  soundManager.playConfirm();
                  onExploreLunchCategory();
                }}
                className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#672938] text-[#F3EADA] text-xs font-bold uppercase tracking-[0.13em] hover:bg-[#4f1d29] active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#672938]"
              >
                <span>{t.lunchCampaign.ctaPrimary}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </EditorialReveal>

          {/* Right 7 Columns: Unobstructed 16:9 Tabletop Group Photograph */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.65, ease: EASE_APPLE }}
            className="order-1 lg:order-2 lg:col-span-7"
          >
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#EAE0CE] border border-[#191B1A]/10">
              <picture>
                {LUNCH_CAMPAIGN_HERO_IMAGE.webpSrcSet && (
                  <source
                    type="image/webp"
                    srcSet={LUNCH_CAMPAIGN_HERO_IMAGE.webpSrcSet}
                    sizes="(min-width: 1024px) 56vw, 100vw"
                  />
                )}
                <img
                  src={LUNCH_CAMPAIGN_HERO_IMAGE.src}
                  alt={LUNCH_CAMPAIGN_HERO_IMAGE.alt[locale]}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.015]"
                />
              </picture>
            </div>
          </motion.div>
        </div>

        {/* Baseline-Aligned 4-Meal Bistro Index */}
        {lunchMeals.length > 0 && (
          <div className="border-b border-[#191B1A]/14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {lunchMeals.map((meal, idx) => (
              <button
                key={meal.id}
                type="button"
                onClick={() => {
                  soundManager.playConfirm();
                  onSelectLunchDish(meal.id);
                }}
                className="group border-t border-[#191B1A]/12 lg:border-r lg:last:border-r-0 py-5 sm:px-5 sm:odd:pl-0 sm:even:pr-0 lg:px-6 lg:odd:px-6 lg:even:px-6 lg:first:pl-0 lg:last:pr-0 text-left flex flex-col justify-between gap-4 hover:bg-[#191B1A]/[0.025] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#672938]"
              >
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#191B1A]/45 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="block font-bold text-base sm:text-[17px] text-[#191B1A] group-hover:text-[#672938] transition-colors leading-snug">
                    {meal.name[locale]}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-3 pt-1">
                  <span className="font-display text-lg text-[#672938] tabular-nums tracking-[-0.015em]">
                    {formatCents(meal.basePriceCents)}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-4 h-4 text-[#191B1A]/35 group-hover:text-[#672938] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                  />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
