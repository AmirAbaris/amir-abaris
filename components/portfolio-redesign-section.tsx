"use client";

import { BeforeAfterSlider } from "@/components/before-after-slider";
import { useNoteLocale } from "@/components/note-locale-provider";

type DiffRow = {
  area: string;
  before: string;
  after: string;
};

type ComparisonSlide = {
  id: string;
  title: string;
  lead: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  ariaLabel: string;
  diffs: DiffRow[];
};

type RedesignContent = {
  presetLabels: {
    before: string;
    split: string;
    after: string;
  };
  hintText: string;
  tableHeaders: {
    area: string;
    before: string;
    after: string;
  };
  slides: ComparisonSlide[];
  processHeading: string;
  processIntro: string;
  processBullets: string[];
};

const contentEn: RedesignContent = {
  presetLabels: {
    before: "Before",
    split: "50 / 50",
    after: "After",
  },
  hintText: "Drag line or use arrow keys",
  tableHeaders: {
    area: "Area",
    before: "Before (pre-PR #7)",
    after: "After (PR #43)",
  },
  slides: [
    {
      id: "hero-above-the-fold",
      title: "1. Hero and above the fold",
      lead: "The first viewport moved from a dark-only bio and a 150px contribution grid to warm alabaster paper, editorial serif headings, and immediate visibility for Featured Work.",
      beforeSrc: "/notes/ui-redesign/before-hero.png",
      afterSrc: "/notes/ui-redesign/after-hero.png",
      beforeAlt: "Portfolio hero before PR #7 showing a dark-only canvas, 15px system sans heading, five social icons, a five-line bio, and a full-width GitHub contribution grid",
      afterAlt: "Portfolio hero at PR #43 in warm obsidian dark mode showing Source Serif 4 display heading, single pill Resume button, inline social chips, pill Ask my AI CTA, and Featured Work visible above the fold",
      beforeLabel: "Before · pre-PR #7",
      afterLabel: "After · PR #43",
      ariaLabel: "Compare hero section before and after redesign",
      diffs: [
        {
          area: "Surface and brand voice",
          before: "Generic dark-only canvas with a 15px system sans heading.",
          after: "Light-first warm alabaster paper (#faf9f6), warm obsidian dark mode, Source Serif 4 editorial headings, and Drafting Vermilion (#c43d1d) ink.",
        },
        {
          area: "Header and social links",
          before: "Five icon buttons plus a handwritten resume arrow.",
          after: "Single pill Resume button, theme toggle, and inline social chips in a two-line intro.",
        },
        {
          area: "Primary action",
          before: "A mailto: primary button next to a generic AI button.",
          after: "High-contrast #050505 pill Ask my AI button plus one-click CopyEmailButton.",
        },
        {
          area: "Above-the-fold focus",
          before: "A 150px GitHub contribution grid pushed projects off-screen.",
          after: "Contribution graph moved into a GitHub chip hover card, bringing Featured Work and Diffly's live demo into the first viewport.",
        },
      ],
    },
    {
      id: "projects-visual-hierarchy",
      title: "2. Featured work and hierarchy",
      lead: "Seven equal rows became a clear visual hierarchy led by a flagship Diffly card with autoplay video proof and collapsible engineering notes.",
      beforeSrc: "/notes/ui-redesign/before-projects.png",
      afterSrc: "/notes/ui-redesign/after-projects.png",
      beforeAlt: "Portfolio projects section before PR #7 showing a flat seven-row dark accordion with one-line text summaries and repeated proof pills",
      afterAlt: "Portfolio projects section at PR #43 showing a flagship 12px hairline card for Diffly with an autoplay demo video stage, Live site and View source links, an Engineering notes collapsible drawer, and a warm-paper Other projects strip",
      beforeLabel: "Before · pre-PR #7",
      afterLabel: "After · PR #43",
      ariaLabel: "Compare featured work section before and after redesign",
      diffs: [
        {
          area: "Visual proof",
          before: "Flat seven-row dark accordion with one-line text summaries.",
          after: "Flagship 12px hairline card for Diffly with a scroll-triggered autoplay demo video (ProjectVideoStage).",
        },
        {
          area: "Depth without clutter",
          before: "Expanded walls of text and noisy proof pills.",
          after: "Clean Live site and View source actions paired with a smooth shadcn/ui Collapsible Engineering notes drawer.",
        },
        {
          area: "Secondary projects",
          before: "All seven builds competing at the same visual weight.",
          after: "Three featured projects plus a compact warm-paper Other projects strip.",
        },
      ],
    },
  ],
  processHeading: "How the redesign shipped",
  processIntro: "Changes landed across PRs #7 through #43 in small, verifiable steps instead of a single rewrite.",
  processBullets: [
    "Locked tokens and variable fonts first. Defined warm alabaster paper (#faf9f6), warm obsidian dark mode, 1px hairlines, five layered shadows, and Source Serif 4, Inter, Geist, and Vazirmatn before refactoring components.",
    "Subtracted noise before adding features. Cut five redundant header icons, the 150px contribution grid, and repeated proof pills so real work appears in the first viewport.",
    "Showed live product proof via video. Replaced flat text rows with a flagship 12px Diffly card, a scroll-triggered ProjectVideoStage demo, and a Collapsible Engineering notes drawer.",
    "Layered personal brand ink onto a clean 696px editorial skeleton. Kept the single-column reading flow intact while adding Drafting Vermilion (#c43d1d) accents, pill CTAs, and notebook-highlighter metrics.",
  ],
};

const contentFa: RedesignContent = {
  presetLabels: {
    before: "قبل",
    split: "۵۰ / ۵۰",
    after: "بعد",
  },
  hintText: "خط را بکشید یا از کلیدهای جهت استفاده کنید",
  tableHeaders: {
    area: "بخش",
    before: "قبل (پیش از PR #7)",
    after: "بعد (PR #43)",
  },
  slides: [
    {
      id: "hero-above-the-fold",
      title: "۱. بخش اول و نمای بالای صفحه",
      lead: "نمای اول صفحه از یک صفحه‌ی صرفاً تاریک و نمودار ۱۵۰ پیکسلی گیت‌هاب به کاغذ گرم آلاباستر، تیتر سریف تحریریه و نمایش فوری بخش پروژه‌های برگزیده رسید.",
      beforeSrc: "/notes/ui-redesign/before-hero.png",
      afterSrc: "/notes/ui-redesign/after-hero.png",
      beforeAlt: "نمای بالای پورتفولیو پیش از PR #7 با پس‌زمینه‌ی صرفاً تاریک، تیتر ۱۵ پیکسلی، پنج آیکون شبکه اجتماعی، معرفی پنج‌خطی و نمودار کامل گیت‌هاب",
      afterAlt: "نمای بالای پورتفولیو در PR #43 در حالت تاریک آبسیدین گرم با تیتر Source Serif 4، دکمه‌ی کپسولی رزومه، چیپ‌های اجتماعی درون‌خطی، دکمه‌ی Ask my AI و نمایش بخش پروژه‌های برگزیده در نمای اول",
      beforeLabel: "قبل · پیش از PR #7",
      afterLabel: "بعد · PR #43",
      ariaLabel: "مقایسه‌ی بخش اول صفحه پیش و پس از بازطراحی",
      diffs: [
        {
          area: "سطح و هویت بصری",
          before: "بوم عمومی و صرفاً تاریک با تیتر ۱۵ پیکسلی و فونت پیش‌فرض سیستم.",
          after: "کاغذ گرم آلاباستر (#faf9f6) در حالت روشن، حالت تاریک آبسیدین گرم، تیترهای تحریریه با Source Serif 4 و رنگ مرکب شنگرفی (#c43d1d).",
        },
        {
          area: "هدر و لینک‌های اجتماعی",
          before: "پنج دکمه‌ی آیکونی در هدر همراه با فلش دست‌نویس برای رزومه.",
          after: "یک دکمه‌ی کپسولی رزومه، کلید تغییر تم و چیپ‌های اجتماعی درون‌خطی در معرفی دوخطی.",
        },
        {
          area: "دکمه‌ی اصلی",
          before: "دکمه‌ی اصلی mailto: کنار یک دکمه‌ی عمومی هوش مصنوعی.",
          after: "دکمه‌ی کپسولی پرکنتراست Ask my AI با رنگ #050505 کنار کپی یک‌کلیکی ایمیل (CopyEmailButton).",
        },
        {
          area: "تمرکز بالای صفحه",
          before: "نمودار ۱۵۰ پیکسلی فعالیت گیت‌هاب پروژه‌ها را از نمای اول بیرون می‌راند.",
          after: "نمودار فعالیت داخل کارت هاور چیپ گیت‌هاب رفت تا بخش پروژه‌های برگزیده و دموی زنده‌ی Diffly همان ابتدا دیده شوند.",
        },
      ],
    },
    {
      id: "projects-visual-hierarchy",
      title: "۲. پروژه‌های برگزیده و سلسله‌مراتب",
      lead: "هفت ردیف هم‌وزن جای خود را به یک سلسله‌مراتب روشن دادند که در صدر آن کارت شاخص Diffly با ویدیوی خودکار و یادداشت‌های فنی بازشونده قرار دارد.",
      beforeSrc: "/notes/ui-redesign/before-projects.png",
      afterSrc: "/notes/ui-redesign/after-projects.png",
      beforeAlt: "بخش پروژه‌های پورتفولیو پیش از PR #7 با فهرست تاریک هفت‌ردیفی، خلاصه‌های یک‌خطی و برچسب‌های تکراری",
      afterAlt: "بخش پروژه‌های پورتفولیو در PR #43 با کارت شاخص ۱۲ پیکسلی Diffly شامل ویدیوی دموی خودکار، لینک‌های Live site و View source، کشوی بازشونده‌ی Engineering notes و نوار Other projects",
      beforeLabel: "قبل · پیش از PR #7",
      afterLabel: "بعد · PR #43",
      ariaLabel: "مقایسه‌ی بخش پروژه‌های برگزیده پیش و پس از بازطراحی",
      diffs: [
        {
          area: "اثبات بصری",
          before: "فهرست تاریک و تخت هفت‌ردیفی با خلاصه‌های یک‌خطی متنی.",
          after: "کارت شاخص ۱۲ پیکسلی با خط‌دور مویی برای Diffly همراه با ویدیوی دموی خودکار با اسکرول (ProjectVideoStage).",
        },
        {
          area: "عمق بدون شلوغی",
          before: "دیوارهای متن بازشده و برچسب‌های شلوغ در هر ردیف.",
          after: "دکمه‌های تمیز Live site و View source کنار کشوی نرم Collapsible برای Engineering notes.",
        },
        {
          area: "پروژه‌های فرعی",
          before: "هر هفت پروژه با وزن بصری یکسان برای جلب توجه رقابت می‌کردند.",
          after: "سه پروژه‌ی برگزیده در بالا همراه با نوار فشرده‌ی Other projects روی پس‌زمینه‌ی کاغذ گرم.",
        },
      ],
    },
  ],
  processHeading: "چطور این بازطراحی را پیش بردیم",
  processIntro: "تغییرات از PR #7 تا PR #43 در گام‌های کوچک و قابل بررسی اجرا شدند، نه با یک بازنویسی یک‌باره.",
  processBullets: [
    "اول توکن‌ها و فونت‌های متغیر را قفل کردیم. رنگ کاغذ آلاباستر (#faf9f6)، حالت تاریک آبسیدین گرم، خط‌دورهای ۱ پیکسلی، پنج لایه سایه و فونت‌های Source Serif 4، Inter، Geist و وزیرمتن پیش از دست‌زدن به کامپوننت‌ها مشخص شدند.",
    "پیش از اضافه‌کردن قابلیت جدید، شلوغی را حذف کردیم. پنج آیکون تکراری هدر، نمودار ۱۵۰ پیکسلی گیت‌هاب و برچسب‌های اضافه کنار رفتند تا کار واقعی در همان نمای اول دیده شود.",
    "به‌جای توضیح متنی، محصول زنده را با ویدیو نشان دادیم. ردیف‌های تخت جای خود را به کارت شاخص ۱۲ پیکسلی Diffly، دموی ProjectVideoStage و کشوی بازشونده‌ی Engineering notes دادند.",
    "رنگ و هویت شخصی را روی اسکلت تمیز ۶۹۶ پیکسلی نشاندیم. ستون تک‌ستونه‌ی خوانش حفظ شد و رنگ شنگرفی (#c43d1d)، دکمه‌های کپسولی و هایلایت عددی به آن شخصیت دادند.",
  ],
};

export function PortfolioRedesignSection() {
  const { isFa } = useNoteLocale();
  const copy = isFa ? contentFa : contentEn;

  return (
    <div className="portfolio-compare-sections">
      {copy.slides.map((slide) => (
        <section
          key={slide.id}
          className="portfolio-note-block"
          aria-labelledby={slide.id}
        >
          <h2 id={slide.id} className="portfolio-note-block-heading text-balance">
            {slide.title}
          </h2>
          <p className="portfolio-note-prose">{slide.lead}</p>

          <BeforeAfterSlider
            beforeSrc={slide.beforeSrc}
            afterSrc={slide.afterSrc}
            beforeAlt={slide.beforeAlt}
            afterAlt={slide.afterAlt}
            beforeLabel={slide.beforeLabel}
            afterLabel={slide.afterLabel}
            width={1680}
            height={1400}
            ariaLabel={slide.ariaLabel}
            presetLabels={copy.presetLabels}
            hintText={copy.hintText}
          />

          <div className="portfolio-compare-table-wrap">
            <table className="portfolio-compare-table">
              <thead>
                <tr>
                  <th scope="col">{copy.tableHeaders.area}</th>
                  <th scope="col">{copy.tableHeaders.before}</th>
                  <th scope="col">{copy.tableHeaders.after}</th>
                </tr>
              </thead>
              <tbody>
                {slide.diffs.map((row) => (
                  <tr key={row.area}>
                    <th scope="row">{row.area}</th>
                    <td data-label={copy.tableHeaders.before}>{row.before}</td>
                    <td data-label={copy.tableHeaders.after}>{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <section
        className="portfolio-note-block"
        aria-labelledby="redesign-process"
      >
        <h2 id="redesign-process" className="portfolio-note-block-heading text-balance">
          {copy.processHeading}
        </h2>
        <p className="portfolio-note-prose">{copy.processIntro}</p>
        <ul className="portfolio-note-list">
          {copy.processBullets.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
