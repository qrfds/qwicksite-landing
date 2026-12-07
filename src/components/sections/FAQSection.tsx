import { ChevronDown } from "lucide-react";
import { getTranslations } from "next-intl/server";

type FaqItem = { question: string; answer: string };

// Native <details>/<summary> instead of a Radix accordion: closed Radix panels are not in the HTML at all, so
// crawlers and AI engines saw the questions but none of the answers (and the FAQPage schema described text
// that was not on the page). <details> keeps every answer in the server-rendered HTML and needs no JS.
// Items come from HomePage with live values such as the starting price already filled in.
const FAQSection = async ({ items }: { items: FaqItem[] }) => {
  const t = await getTranslations("home.faq");

  return (
    <section id="support" className="py-20">
      <div className="container max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {t("title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t("description")}
          </p>
        </div>

        <div className="space-y-6">
          {items.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-border bg-card/80 shadow-soft backdrop-blur-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-6 py-4 text-start font-medium text-foreground transition-colors hover:bg-card/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-medium">{faq.question}</h3>
                <ChevronDown
                  aria-hidden
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="px-6 pb-5 pt-1 leading-relaxed text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
