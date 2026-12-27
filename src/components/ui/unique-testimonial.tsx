import Image from "next/image";
import { getTranslations } from "next-intl/server";

const merchantLogos = [
  { src: "/images/clients/colorplay.webp", nameKey: 0 },
  { src: "/images/clients/11_11.webp", nameKey: 1 },
] as const;

export async function Testimonials() {
  const t = await getTranslations("home.testimonials");
  const items = t.raw("items") as Array<{ name: string; detail: string }>;

  return (
    <div className="flex flex-col items-center gap-8 py-4">
      <div className="max-w-2xl text-center">
        <h3 className="text-2xl font-semibold text-foreground md:text-3xl">{t("title")}</h3>
        <p className="mt-3 text-muted-foreground">{t("description")}</p>
      </div>

      <ul className="grid w-full max-w-4xl gap-4 sm:grid-cols-3">
        {items.map((item, index) => {
          const logo = merchantLogos.find((entry) => entry.nameKey === index);

          return (
            <li
              key={item.name}
              className="flex flex-col items-center rounded-2xl border border-border/60 bg-card/70 px-5 py-6 text-center"
            >
              {logo ? (
                <div className="mb-4 flex h-16 w-full items-center justify-center rounded-xl bg-white px-4">
                  <Image
                    src={logo.src}
                    alt={`${item.name} logo`}
                    width={160}
                    height={56}
                    className="h-12 w-auto object-contain"
                  />
                </div>
              ) : (
                <div
                  aria-hidden
                  className="mb-4 flex h-16 w-full items-center justify-center rounded-xl bg-primary/10 text-lg font-semibold text-primary"
                >
                  {item.name}
                </div>
              )}
              <p className="font-medium text-foreground">{item.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
