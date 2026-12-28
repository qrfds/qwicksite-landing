import type { Metadata } from "next";
import { Clock, Gift, Palette, Trash2, Wallet } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import ChallengeGames from "@/components/challenge/ChallengeGames";
import ChallengeTracking from "@/components/challenge/ChallengeTracking";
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

const cta =
  "inline-flex min-h-14 items-center justify-center rounded-full bg-gradient-to-b from-[#ffe29a] to-[#ffbe2e] px-8 text-lg font-black text-[#1b1204] shadow-[0_8px_0_#a86f08] transition hover:brightness-105 active:translate-y-1 active:shadow-[0_4px_0_#a86f08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default async function ChallengePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const ar = locale === "ar";
  const t = (en: string, arText: string) => (ar ? arText : en);
  const title = t("The Fingerprint Challenge", "تحدي البصمة");
  const description = t("Three stages and three gifts, from your first photo to your first order.", "٣ مراحل و٣ هدايا، من أول صورة لأول أوردر.");

  const stages = [
    { color: "#47c8e0", places: t("First 10", "أول ١٠"), task: t("Register, pick a theme and publish your store with 3 pieces", "سجّلوا، اختاروا ثيم، وانشروا المتجر بـ٣ قطع"), gift: t("1 month of Starter", "شهر خطة Starter هدية") },
    { color: "#ff6f91", places: t("First 5", "أول ٥"), task: t("Reach 10 products and put your store link in your bio", "كمّلوا ١٠ منتجات وحطوا لينك المتجر في البايو"), gift: t("2 months of Starter", "شهرين Starter") },
    { color: "#ffcf5c", places: t("First 3", "أول ٣"), task: t("Deliver your first real order from the store", "سلّموا أول أوردر حقيقي من المتجر"), gift: t("3 months of Starter", "تلات شهور Starter") },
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

      <main className="bg-[radial-gradient(120%_40%_at_50%_0%,#17496e,#071a2e_55%,#040c17)] text-white">
        <section className="container pb-14 pt-14 text-center md:pt-24">
          <p className="inline-block rounded-full bg-[#47c8e0] px-5 py-1.5 font-bold text-[#04121f]">{t("Stage 1 is open", "المرحلة الأولى مفتوحة")}</p>
          <h1 className="mx-auto mt-5 max-w-3xl text-balance bg-gradient-to-b from-[#fff3c4] via-[#ffcf5c] to-[#d99518] bg-clip-text py-2 text-5xl font-black leading-tight text-transparent sm:text-7xl">{title}</h1>
          <p className="mx-auto mt-3 max-w-xl text-lg text-[#cfeaf6] sm:text-2xl">{description}</p>
          <div className="mt-8 flex flex-col items-center gap-5">
            <a className={`${cta} w-full max-w-sm`} href={challengeRegister} data-track="hero">{t("Create my store free", "اعملوا متجركم ببلاش")}</a>
            <a className="inline-flex min-h-11 items-center text-[#cfeaf6] underline underline-offset-4" href="#games">{t("Or play first", "أو العبوا الأول")}</a>
          </div>
        </section>

        <section className="container pb-16" aria-labelledby="stages-title" data-section="stages">
          <h2 id="stages-title" className="text-center text-3xl font-black sm:text-4xl">{t("Three stages, three gifts", "٣ مراحل و٣ هدايا")}</h2>
          <ol className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
            {stages.map((s, i) => (
              <li key={s.task} className="relative flex flex-col rounded-3xl border border-white/15 bg-white/[0.06] p-6 pt-10 text-center">
                <span className="absolute -top-5 start-1/2 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full text-xl font-black text-[#04121f] rtl:translate-x-1/2" style={{ background: s.color }}>{i + 1}</span>
                <p className="flex-1 text-lg font-bold">{s.task}</p>
                <Gift className="mx-auto my-5" size={56 + i * 16} style={{ color: s.color }} aria-hidden="true" />
                <p className="text-sm text-[#cfeaf6]">{s.places}</p>
                <p className="text-2xl font-black text-[#ffcf5c]">{s.gift}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="games" className="container scroll-mt-20 pb-16" aria-labelledby="games-title" data-section="games">
          <h2 id="games-title" className="mb-8 text-center text-3xl font-black sm:text-4xl">{t("Play before you join", "العبوا قبل ما تدخلوا")}</h2>
          <div className="mx-auto max-w-5xl"><ChallengeGames ar={ar} /></div>
        </section>

        <section className="container pb-16" aria-labelledby="promise-title" data-section="promise">
          <h2 id="promise-title" className="text-center text-3xl font-black sm:text-4xl">{t("The fingerprint promise", "وعد البصمة")}</h2>
          <p className="mt-3 text-center text-[#cfeaf6]">{t("No two stores are alike. Yours carries your fingerprint.", "مفيش متجرين شبه بعض. متجر ببصمة صاحبه.")}</p>
          <ul className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {promise.map((p) => (
              <li key={p.title} className="rounded-3xl border border-white/15 bg-white/[0.06] p-6">
                <p.icon className="h-9 w-9 text-[#47c8e0]" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-black text-[#ffcf5c]">{p.title}</h3>
                <p className="mt-1 text-[#e3f4fb]">{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="container pb-20" aria-labelledby="rules-title" data-section="rules">
          <div className="mx-auto max-w-3xl">
            <h2 id="rules-title" className="text-3xl font-black">{t("The rules, in plain words", "الشروط بكلام واضح")}</h2>
            <ul className="mt-6 list-disc space-y-3 ps-6 leading-relaxed text-[#e3f4fb]">
              {rules.map((r) => <li key={r}>{r}</li>)}
            </ul>
            <div className="mt-10 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-3">
                  <summary className="min-h-11 cursor-pointer content-center font-bold">{f.q}</summary>
                  <p className="pb-2 pt-1 text-[#cfeaf6]">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-12 text-center">
              <a className={`${cta} w-full max-w-sm`} href={challengeRegister} data-track="bottom">{t("Create my store free", "اعملوا متجركم ببلاش")}</a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
