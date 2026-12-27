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
    after: "After (current)",
  },
  slides: [
    {
      id: "hero-above-the-fold",
      title: "1. Hero and above the fold",
      lead: "The first viewport went from a plain text bio and a 150px contribution grid to a sharper identity block that surfaces Experience and Skills on first load.",
      beforeSrc: "/notes/ui-redesign/before-hero.png",
      afterSrc: "/notes/ui-redesign/after-hero.png",
      beforeAlt: "Portfolio hero before PR #7 showing a 15px system sans heading, five social icons, a five-line bio, and a full-width GitHub contribution grid",
      afterAlt: "Current portfolio hero showing a pixel display heading, Resume chip, two-line positioning with inline social keycaps, Ask my AI primary CTA, and Experience visible above the fold",
      beforeLabel: "Before · pre-PR #7",
      afterLabel: "After · PR #32",
      ariaLabel: "Compare hero section before and after redesign",
      diffs: [
        {
          area: "Typography and identity",
          before: "15px system sans heading paired with a five-line bio.",
          after: "Pixel display heading, unified six-step type scale, and two-line positioning.",
        },
        {
          area: "Header and social links",
          before: "Five icon buttons in the header plus a handwritten resume arrow.",
          after: "Single Resume chip, theme toggle, and inline pixel keycap badges inside the bio.",
        },
        {
          area: "Primary CTA",
          before: "A mailto: primary button next to a generic AI button.",
          after: "Ask my AI primary button paired with a one-click CopyEmailButton.",
        },
        {
          area: "Above-the-fold focus",
          before: "A 150px GitHub contribution grid pushed real work below the fold.",
          after: "Contribution graph folded into a GitHub keycap hover preview, surfacing Experience and Skills right away.",
        },
      ],
    },
    {
      id: "projects-visual-hierarchy",
      title: "2. Projects and visual hierarchy",
      lead: "Instead of treating seven projects as identical rows, the redesign separates flagship case studies from side experiments and makes outcomes scannable in seconds.",
      beforeSrc: "/notes/ui-redesign/before-projects.png",
      afterSrc: "/notes/ui-redesign/after-projects.png",
      beforeAlt: "Portfolio projects section before PR #7 showing a flat seven-row accordion with single-sentence descriptions and text stack labels",
      afterAlt: "Current portfolio projects section showing three featured case studies with Problem, Decision, and Result rows, monochrome stack icons, and a compact Other projects strip",
      beforeLabel: "Before · pre-PR #7",
      afterLabel: "After · PR #32",
      ariaLabel: "Compare projects section before and after redesign",
      diffs: [
        {
          area: "Project hierarchy",
          before: "Flat seven-row accordion where every project had equal weight.",
          after: "Three featured projects on top plus a compact Other projects strip.",
        },
        {
          area: "Scannable case studies",
          before: "Single-sentence descriptions with little proof of engineering depth.",
          after: "Problem, Decision, and Result ladder with concrete numbers (41 challenges, 6 languages, 85%+ test coverage).",
        },
        {
          area: "Stack and visual noise",
          before: "Verbose text stack labels and repeated proof badges on every row.",
          after: "Monochrome stack icons and dashed pixel-grid dividers.",
        },
      ],
    },
  ],
  processHeading: "How we shipped the redesign",
  processIntro: "The changes landed in small, reversible pull requests instead of a big-bang rewrite.",
  processBullets: [
    "Locked design tokens first. Established the 60-30-10 color palette, sharp 0px geometry, pixel bevels, and light/dark variables before touching page sections.",
    "Unified the type scale. Replaced ad-hoc font sizes with six semantic type tokens, pairing a pixel display face for headings with tabular monospace metadata.",
    "Subtracted duplicate UI before adding features. Removed redundant header icons, the tall contribution grid, and noisy proof pills so Experience, Skills, and three flagship projects carry the page.",
    "Finished with interactive craft. Added inline social keycap hover previews, one-click email copying, keyboard-friendly disclosures, and full bilingual RTL support for notes.",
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
    after: "بعد (نسخه‌ی فعلی)",
  },
  slides: [
    {
      id: "hero-above-the-fold",
      title: "۱. بخش اول و نمای بالای صفحه",
      lead: "نمای اول صفحه از یک معرفی متنی ساده و نمودار ۱۵۰ پیکسلی فعالیت گیت‌هاب به یک هدر مشخص رسید که تجربه‌ی کاری و مهارت‌ها را همان لحظه‌ی اول نشان می‌دهد.",
      beforeSrc: "/notes/ui-redesign/before-hero.png",
      afterSrc: "/notes/ui-redesign/after-hero.png",
      beforeAlt: "نمای بالای پورتفولیو پیش از PR #7 با تیتر ۱۵ پیکسلی، پنج آیکون شبکه اجتماعی، معرفی پنج‌خطی و نمودار کامل گیت‌هاب",
      afterAlt: "نمای بالای فعلی پورتفولیو با تیتر پیکسلی، دکمه‌ی رزومه، معرفی دوخطی با نشان‌های تعاملی، دکمه‌ی اصلی Ask my AI و نمایش تجربه‌ی کاری بالای صفحه",
      beforeLabel: "قبل · پیش از PR #7",
      afterLabel: "بعد · نسخه‌ی فعلی",
      ariaLabel: "مقایسه‌ی بخش اول صفحه پیش و پس از بازطراحی",
      diffs: [
        {
          area: "تایپوگرافی و هویت",
          before: "تیتر ۱۵ پیکسلی با فونت پیش‌فرض سیستم و یک معرفی پنج‌خطی.",
          after: "تیتر با فونت پیکسلی، مقیاس تایپوگرافی یکپارچه و معرفی کوتاه دوخطی.",
        },
        {
          area: "هدر و لینک‌های اجتماعی",
          before: "پنج دکمه‌ی آیکونی در هدر همراه با فلش دست‌نویس برای رزومه.",
          after: "یک دکمه‌ی رزومه، کلید تغییر تم و نشان‌های پیکسلی تعاملی داخل متن معرفی.",
        },
        {
          area: "دکمه‌ی اصلی",
          before: "دکمه‌ی اصلی mailto: کنار یک دکمه‌ی عمومی هوش مصنوعی.",
          after: "دکمه‌ی اصلی Ask my AI کنار دکمه‌ی کپی یک‌کلیکی ایمیل (CopyEmailButton).",
        },
        {
          area: "تمرکز بالای صفحه",
          before: "نمودار ۱۵۰ پیکسلی فعالیت گیت‌هاب بخش کارها را به پایین صفحه هل می‌داد.",
          after: "نمودار فعالیت داخل پیش‌نمایش هاور نشان گیت‌هاب رفت تا تجربه‌ی کاری و مهارت‌ها همان ابتدا دیده شوند.",
        },
      ],
    },
    {
      id: "projects-visual-hierarchy",
      title: "۲. پروژه‌ها و سلسله‌مراتب بصری",
      lead: "به‌جای نمایش هفت پروژه با وزن برابر، بازطراحی سه پروژه‌ی اصلی را از کارهای جانبی جدا کرد و نتیجه‌ی هر پروژه را در چند ثانیه خوانا کرد.",
      beforeSrc: "/notes/ui-redesign/before-projects.png",
      afterSrc: "/notes/ui-redesign/after-projects.png",
      beforeAlt: "بخش پروژه‌های پورتفولیو پیش از PR #7 با فهرست تخت هفت‌ردیفی، توضیح یک‌جمله‌ای و برچسب‌های متنی ابزارها",
      afterAlt: "بخش پروژه‌های فعلی پورتفولیو با سه پروژه‌ی برگزیده، ساختار مسئله و تصمیم و نتیجه، آیکون‌های تک‌رنگ و نوار فشرده‌ی سایر پروژه‌ها",
      beforeLabel: "قبل · پیش از PR #7",
      afterLabel: "بعد · نسخه‌ی فعلی",
      ariaLabel: "مقایسه‌ی بخش پروژه‌ها پیش و پس از بازطراحی",
      diffs: [
        {
          area: "سلسله‌مراتب پروژه‌ها",
          before: "فهرست تخت هفت‌ردیفی که همه‌ی پروژه‌ها را هم‌وزن نشان می‌داد.",
          after: "سه پروژه‌ی برگزیده در بالا همراه با نوار فشرده‌ی Other projects.",
        },
        {
          area: "مطالعه‌ی موردی خوانا",
          before: "توضیح‌های یک‌جمله‌ای بدون نمایش جزئیات تصمیم‌های فنی.",
          after: "ساختار مسئله، تصمیم و نتیجه با عددهای مشخص (۴۱ چالش، ۶ زبان و بیش از ۸۵٪ پوشش تست).",
        },
        {
          area: "ابزارها و شلوغی بصری",
          before: "برچسب‌های متنی طولانی و نشان‌های تکراری در هر ردیف.",
          after: "آیکون‌های تک‌رنگ استک و جداکننده‌های خط‌چین روی شبکه‌ی پیکسلی.",
        },
      ],
    },
  ],
  processHeading: "چطور این بازطراحی را پیش بردیم",
  processIntro: "تغییرات به‌جای یک بازنویسی یک‌باره، در چند پول‌ریکوئست کوچک و قابل بررسی اجرا شدند.",
  processBullets: [
    "اول توکن‌های سیستم طراحی را تثبیت کردیم. پالت ۶۰-۳۰-۱۰، گوشه‌های تیز صفر پیکسلی، سایه‌های پیکسلی و متغیرهای حالت روشن و تاریک پیش از دست‌زدن به بخش‌های صفحه مشخص شدند.",
    "مقیاس تایپوگرافی را یکدست کردیم. اندازه‌های پراکنده جای خود را به شش سطح معنادار دادند و تیترهای پیکسلی کنار متادیتای مونو با اعداد هم‌عرض قرار گرفتند.",
    "پیش از اضافه‌کردن قابلیت جدید، شلوغی‌ها را حذف کردیم. پنج آیکون تکراری هدر، نمودار بلند گیت‌هاب و برچسب‌های اضافه کنار رفتند تا تجربه‌ی کاری، مهارت‌ها و سه پروژه‌ی اصلی در مرکز توجه بمانند.",
    "در آخر روی جزئیات تعاملی کار کردیم. کارت‌های پیش‌نمایش روی نشان‌های اجتماعی، کپی یک‌کلیکی ایمیل، تعامل کامل با کیبورد و پشتیبانی دوزبانه‌ی راست‌چین برای یادداشت‌ها اضافه شدند.",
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
                    <td>{row.before}</td>
                    <td>{row.after}</td>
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
