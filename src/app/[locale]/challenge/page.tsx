import type { Metadata } from "next";
import { El_Messiri } from "next/font/google";
import { ChevronDown, Clock, Crown, Gift, Palette, Trash2, Wallet } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import ChallengeGames from "@/components/challenge/ChallengeGames";
import ChallengeTracking from "@/components/challenge/ChallengeTracking";
import { CtaDock, DaysLeft } from "@/components/challenge/ChallengeExtras";
import Fingerprint from "@/components/challenge/Fingerprint";
import styles from "@/components/challenge/challenge.module.css";
import { challengeRegister } from "@/components/challenge/links";
import type { AppLocale } from "@/i18n/routing";
import { createBreadcrumbSchema, createPageMetadata, createWebPageSchema } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ar = locale === "ar";
  return createPageMetadata({
    locale: locale as AppLocale,
    path: "/challenge",
    title: ar ? "تحدي البصمة: متجر ببلاش وهدايا لأول أوردر | QwickSite" : "The Fingerprint Challenge: a Free Store and Gifts | QwickSite",
    description: ar
      ? "٣ مراحل و٣ هدايا للبراندات الصغيرة في مصر: اعملوا متجركم بنفسكم ببلاش، وهدايا لحد أول أوردر."
      : "Three stages and three gifts for small brands in Egypt: build your own store for free, with gifts up to your first order.",
    image: "/images/fingerprint-challenge.jpg",
  });
}

const display = El_Messiri({ subsets: ["arabic", "latin"], weight: ["600", "700"] });
const heading = `${display.className} text-3xl font-bold leading-snug sm:text-5xl`;

export default async function ChallengePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const ar = locale === "ar";
  const t = (en: string, arText: string) => (ar ? arText : en);
  const num = (n: number) => n.toLocaleString(ar ? "ar-EG" : "en-US");
  const title = t("The Fingerprint Challenge", "تحدي البصمة");
  const description = t("Three stages and three gifts, from your first photo to your first order.", "٣ مراحل و٣ هدايا، من أول صورة لأول أوردر.");

  const stages = [
    { places: t("First 10", "أول ١٠"), task: t("Register, pick a theme and publish your store with 3 pieces", "سجّلوا، اختاروا ثيم، وانشروا المتجر بـ٣ قطع"), gift: t("1 month of Starter", "شهر خطة Starter هدية") },
    { places: t("First 5", "أول ٥"), task: t("Reach 10 products and put your store link in your bio", "كمّلوا ١٠ منتجات وحطوا لينك المتجر في البايو"), gift: t("2 months of Starter", "شهرين Starter") },
    { places: t("First 3", "أول ٣"), task: t("Deliver your first real order from the store", "سلّموا أول أوردر حقيقي من المتجر"), gift: t("3 months of Starter", "تلات شهور Starter") },
  ];

  const promise = [
    { icon: Palette, title: t("Start from a ready theme", "ابدأوا من ثيم جاهز"), text: t("Add your photos and prices over it.", "وحطوا عليه الصور والأسعار.") },
    { icon: Clock, title: t("14 days to try", "١٤ يوم تجربة"), text: t("Paid plans, with no payment details.", "للخطط المدفوعة، من غير بيانات دفع.") },
    { icon: Wallet, title: t("Not one pound", "من غير ولا جنيه"), text: t("The free plan covers up to 10 products.", "الخطة المجانية لحد ١٠ منتجات.") },
    { icon: Trash2, title: t("Not you? Delete it", "مش شبهكم؟ امسحوه"), text: t("You owe nothing.", "ومفيش حاجة عليكم.") },
  ];

  const rules = [
    t("Open to small brands in Egypt until 31 January 2027, or until the places are filled.", "للبراندات الصغيرة في مصر لحد ٣١ يناير ٢٠٢٧، أو لحد ما الأماكن تخلص."),
    t("One entry per brand. Places go by the time each stage is completed. No random draws.", "مشاركة واحدة لكل براند. الأماكن بأسبقية إتمام المرحلة، ومفيش قرعة."),
    t("No forms to claim: we check the stores and add each gift to the account that earned it.", "مش محتاجين تطلبوا الهدية: بنراجع المتاجر ونضيفها على الحساب اللي كسبها."),
    t("A real order means a delivered and paid order from a customer. We may ask you to confirm it.", "الأوردر الحقيقي: أوردر من عميل اتسلّم واتدفع. ممكن نطلب منكم تأكيده."),
    t("Gifts are added to your QwickSite account. They have no cash value and nothing renews by itself.", "الهدايا بتتضاف على حسابكم في Qwicksite، ملهاش قيمة نقدية ومفيش تجديد تلقائي."),
    t("This challenge is run by QwickSite. It is not sponsored or endorsed by Facebook or Meta.", "التحدي من Qwicksite، ومش برعاية أو اعتماد من فيسبوك أو Meta."),
  ];

  const faqs = [
    { q: t("Do I need to know how to build a website?", "لازم نعرف نعمل مواقع؟"), a: t("No. You start from a ready theme and add your products.", "لأ. بتبدأوا من ثيم جاهز وتضيفوا المنتجات.") },
    { q: t("What happens after the gift month?", "بعد شهر الهدية يحصل إيه؟"), a: t("Nothing is charged. You return to the free plan unless you choose to pay.", "مفيش أي خصم. بترجعوا للخطة المجانية إلا لو اخترتوا تدفعوا.") },
    { q: t("Can I join without a brand name?", "ينفع ندخل من غير اسم براند؟"), a: t("Yes. We start with your products and you can name it later.", "أيوه. ابدأوا بالمنتجات وسمّوه بعدين.") },
  ];

  return (
    <div className="min-h-screen">
      <JsonLd
        id="qwicksite-challenge-schema"
        data={[
          createWebPageSchema({ locale: locale as AppLocale, path: "/challenge", title, description }),
          createBreadcrumbSchema(locale as AppLocale, "/challenge", [
            { name: t("Home", "الرئيسية"), path: "/" },
            { name: title, path: "/challenge" },
          ]),
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ]}
      />
      <Header />
      <ChallengeTracking />

      <main className={styles.page}>
        <section className="container relative pb-20 pt-16 text-center md:pt-28">
          <Fingerprint className="pointer-events-none absolute left-1/2 top-2 -z-10 h-[34rem] -translate-x-1/2 opacity-30 [mask-image:radial-gradient(closest-side,#000_35%,transparent)] md:h-[46rem]" />
          <p className={`${styles.eyebrow} ${styles.rise}`}>{t("Stage 1 is open", "المرحلة الأولى مفتوحة")}</p>
          <h1 className={`${display.className} ${styles.foil} mx-auto mt-6 max-w-4xl text-balance py-3 text-[3.4rem] font-bold leading-[1.2] sm:text-8xl`}>{title}</h1>
          <p className={`${styles.rise} mx-auto mt-4 max-w-xl text-balance text-lg leading-relaxed text-[var(--mist)] sm:text-2xl`}>{description}</p>
          <div id="hero-cta" className={`${styles.rise} mt-10 flex flex-col items-center gap-4`}>
            <a className={`${styles.cta} w-full max-w-sm`} href={challengeRegister} data-track="hero">{t("Create my store free", "اعملوا متجركم ببلاش")}</a>
            <a className="inline-flex min-h-11 items-center gap-1 text-[var(--mist)] transition hover:text-[var(--ivory)] focus-visible:outline-2 focus-visible:outline-[var(--gold-2)]" href="#games">
              {t("Or play first", "أو العبوا الأول")}<ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <dl className={`${styles.panel} mx-auto mt-12 grid max-w-2xl grid-cols-3 divide-x divide-white/10 py-5 rtl:divide-x-reverse`}>
            {[
              { value: t("0", "٠"), label: t("EGP to start", "جنيه عشان تبدأوا") },
              { value: t("10", "١٠"), label: t("products free", "منتجات مجانًا") },
              { value: <DaysLeft ar={ar} />, label: t("days left", "يوم متبقي") },
            ].map((n) => (
              <div key={n.label} className="flex flex-col-reverse gap-1 px-2">
                <dt className="text-xs text-[var(--mist)] sm:text-sm">{n.label}</dt>
                <dd className={`${display.className} ${styles.foil} text-4xl font-bold sm:text-5xl`}>{n.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="container pb-24" aria-labelledby="stages-title" data-section="stages">
          <div className="text-center">
            <p className={styles.eyebrow}>{t("The climb", "السلم")}</p>
            <h2 id="stages-title" className={`${heading} mt-3`}>{t("Three stages, three gifts", "٣ مراحل و٣ هدايا")}</h2>
          </div>
          <ol className="mx-auto mt-16 grid max-w-5xl items-end gap-14 md:grid-cols-3 md:gap-6">
            {stages.map((s, i) => {
              const Icon = i === 2 ? Crown : Gift;
              const step = ["md:min-h-[25rem]", "md:min-h-[28rem]", "md:min-h-[31rem]"][i];
              return (
                <li key={s.task} className={`${styles.reveal} flex`}>
                  <div className={`${styles.panel} ${styles.lift} ${step} flex w-full flex-col items-center px-6 pb-8 pt-14 text-center`}>
                    <span className={`${styles.medal} ${display.className} absolute -top-8 text-3xl font-bold`}>{num(i + 1)}</span>
                    <p className="flex-1 text-lg font-semibold leading-relaxed">{s.task}</p>
                    <Icon className="my-6 text-[var(--gold-2)]" size={52 + i * 14} strokeWidth={1.1} aria-hidden="true" />
                    <p className="rounded-full border border-[#dcb768]/40 px-4 py-1 text-sm text-[var(--gold-1)]">{s.places}</p>
                    <p className={`${display.className} ${styles.foil} mt-3 text-3xl font-bold`}>{s.gift}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="games" className="container scroll-mt-20 pb-24" aria-labelledby="games-title" data-section="games">
          <div className="mb-12 text-center">
            <p className={styles.eyebrow}>{t("One minute", "دقيقة واحدة")}</p>
            <h2 id="games-title" className={`${heading} mt-3`}>{t("Play before you join", "العبوا قبل ما تدخلوا")}</h2>
          </div>
          <div className={`${styles.reveal} mx-auto max-w-5xl`}><ChallengeGames ar={ar} /></div>
        </section>

        <section className="container pb-24" aria-labelledby="promise-title" data-section="promise">
          <div className="text-center">
            <h2 id="promise-title" className={heading}>{t("The fingerprint promise", "وعد البصمة")}</h2>
            <p className="mt-4 text-lg text-[var(--mist)]">{t("No two stores are alike. Yours carries your fingerprint.", "مفيش متجرين شبه بعض. متجر ببصمة صاحبه.")}</p>
          </div>
          <ul className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {promise.map((p) => (
              <li key={p.title} className={`${styles.reveal} flex`}>
                <div className={`${styles.panel} ${styles.lift} w-full p-7`}>
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-[#dcb768]/45 bg-[#dcb768]/10">
                    <p.icon className="h-6 w-6 text-[var(--gold-2)]" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <h3 className={`${display.className} mt-5 text-2xl font-bold text-[var(--gold-1)]`}>{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-[var(--mist)]">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="container pb-24" aria-labelledby="rules-title" data-section="rules">
          <div className="mx-auto max-w-3xl">
            <h2 id="rules-title" className={`${heading} text-center`}>{t("The rules, in plain words", "الشروط بكلام واضح")}</h2>
            <ul className={`${styles.panel} mt-10 space-y-4 p-7 leading-relaxed text-[#d9dfe8] sm:p-10`}>
              {rules.map((r) => (
                <li key={r} className="flex gap-4">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--gold-2)]" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t border-[#dcb768]/25">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-[#dcb768]/25">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-bold focus-visible:outline-2 focus-visible:outline-[var(--gold-2)]">
                    {f.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-[var(--gold-2)] transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-5 leading-relaxed text-[var(--mist)]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className={`${styles.panel} ${styles.reveal} mx-auto mt-20 max-w-4xl px-6 py-14 text-center`}>
            <Fingerprint className="mx-auto h-28 opacity-80" />
            <h2 className={`${heading} ${styles.foil} mt-6 py-2`}>{t("Your store, your fingerprint", "متجركم ببصمتكم")}</h2>
            <p className="mt-3 text-[var(--mist)]">{t("Start free. Publish when you are ready.", "ابدأوا ببلاش، وانشروا لما تكونوا جاهزين.")}</p>
            <a className={`${styles.cta} mt-8 w-full max-w-sm`} href={challengeRegister} data-track="bottom">{t("Create my store free", "اعملوا متجركم ببلاش")}</a>
          </div>
        </section>

        <CtaDock label={t("Create my store free", "اعملوا متجركم ببلاش")} />
      </main>

      <Footer />
    </div>
  );
}
