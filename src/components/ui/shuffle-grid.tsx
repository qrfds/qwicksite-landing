import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";
import { images } from "@/components/scrolling-card-section/images";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

type ImageTile = {
  id: number;
  src: string;
  alt: string;
};

const baseTiles: ImageTile[] = images.slice(0, 9).map((img, index) => ({
  id: index + 1,
  src: img.src,
  alt: img.alt,
}));

const generateSquares = (items: ImageTile[]) =>
  items.map((sq) => (
    <div
      key={sq.id}
      className="relative h-full w-full overflow-hidden rounded-md bg-muted"
    >
      <Image
        src={sq.src}
        alt={sq.alt}
        fill
        sizes="(max-width: 768px) 25vw, 150px"
        className="object-cover"
      />
    </div>
  ));

export const ShuffleHero = async () => {
  const t = await getTranslations("home.examples");

  return (
    <section className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-8 py-12 md:grid-cols-2">
      <div>
        <span className="mb-4 block text-xs font-medium text-primary md:text-sm">{t("badge")}</span>
        <h2 className="text-foreground text-3xl font-semibold md:text-5xl">{t("title")}</h2>
        <p className="my-4 text-base text-muted-foreground md:my-6 md:text-lg">{t("description")}</p>
        <Link
          href="https://app.qwicksite.com/register"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "bg-primary text-primary-foreground inline-flex rounded-md px-4 py-2 font-medium",
            "transition-all hover:bg-primary/90 active:scale-95",
            "focus-visible:ring-ring focus-visible:ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          )}
        >
          {t("cta")}
        </Link>
      </div>
      <ShuffleGrid />
    </section>
  );
};

const ShuffleGrid = () => {
  return (
    <div className="grid h-[450px] grid-cols-3 grid-rows-3 gap-1">
      {generateSquares(baseTiles)}
    </div>
  );
};
