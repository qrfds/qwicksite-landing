"use client";

import { useState } from "react";
import styles from "./challenge.module.css";
import { challengeRegister } from "./links";
import { trackChallenge } from "./track";

type Props = { ar: boolean };

const button =
  "min-h-11 cursor-pointer rounded-full font-bold transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dcb768]";
const gold = `${button} ${styles.cta}`;

/** A soap, not the candle used in the Facebook contest, so the page never gives that answer away. */
const PRICE = 100;

function PriceGame({ ar }: Props) {
  const t = (en: string, arText: string) => (ar ? arText : en);
  const [guess, setGuess] = useState(70);
  const [shown, setShown] = useState(false);
  const num = (n: number) => n.toLocaleString(ar ? "ar-EG" : "en-US");
  const gap = guess - PRICE;
  const verdict =
    Math.abs(gap) <= 10
      ? t("Spot on. You count your time.", "برافو! حاسبين الوقت صح.")
      : gap < 0
        ? t("Too low. Your hour of work went for free.", "قليل قوي. ساعة الشغل راحت ببلاش.")
        : t("Higher than the formula. Good if your finish earns it.", "أعلى من المعادلة. حلو لو التشطيب يستاهل.");

  return (
    <div className={`${styles.panel} p-6 sm:p-8`}>
      <h3 className="text-2xl font-bold">{t("Game 1: price the soap", "اللعبة ١: سعّروا الصابونة")}</h3>
      <dl className="mt-5 grid grid-cols-3 gap-3 text-center">
        {[
          [t("Materials", "خامة"), 25],
          [t("Packaging", "تغليف"), 10],
          [t("1 hour", "ساعة شغل"), 40],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-[#dcb768]/25 bg-black/25 py-4">
            <dt className="text-sm text-[#aeb9c9]">{label}</dt>
            <dd className="text-3xl font-black tabular-nums">{num(Number(value))}</dd>
          </div>
        ))}
      </dl>
      <label htmlFor="soap-price" className="mt-6 flex items-baseline justify-between gap-4">
        <span>{t("Your price (EGP)", "السعر بالجنيه")}</span>
        <output className="text-4xl font-black tabular-nums text-[#e8cb85]">{num(guess)}</output>
      </label>
      <input
        id="soap-price"
        type="range"
        min={40}
        max={200}
        step={5}
        value={guess}
        onChange={(e) => {
          setGuess(Number(e.target.value));
          setShown(false);
        }}
        className="mt-2 h-11 w-full accent-[#e8cb85]"
      />
      <button type="button" className={`${gold} mt-3 w-full`} onClick={() => {
        setShown(true);
        trackChallenge("game_price", { guess });
      }}>
        {t("Reveal the answer", "اكشفوا السعر")}
      </button>
      <div aria-live="polite" className="mt-4 min-h-24">
        {shown && (
          <p className="leading-relaxed">
            <strong className="block text-lg">{verdict}</strong>
            <span className="text-[#aeb9c9]">
              {t("(25 + 10 + 40) plus 30% profit is about 100.", "(٢٥ + ١٠ + ٤٠) وفوقهم ٣٠٪ ربح = حوالي ١٠٠ جنيه.")}
            </span>
            <a className="mt-2 flex min-h-11 items-center font-bold text-[#e8cb85] underline underline-offset-4" href={challengeRegister} data-track="price_game">
              {t("Now put your own price in your own store", "حطوا سعركم في متجركم")}
            </a>
          </p>
        )}
      </div>
    </div>
  );
}

const squares: { en: string; ar: string; tipEn: string; tipAr: string }[] = [
  { en: "I have an idea", ar: "عندي فكرة", tipEn: "Make 3 pieces and photograph them this week.", tipAr: "اعملوا ٣ قطع بس وصوّروهم الأسبوع ده." },
  { en: "My photos are dark", ar: "صوري ضلمة", tipEn: "Shoot beside a window in the morning, flash off.", tipAr: "صوّروا جنب الشباك الصبح من غير فلاش." },
  { en: "“Price in DM”", ar: "«السعر خاص»", tipEn: "Write the price on the photo itself.", tipAr: "اكتبوا السعر على الصورة نفسها." },
  { en: "Few people see it", ar: "محدش بيشوف شغلي", tipEn: "Send it to 30 people you know and ask their opinion.", tipAr: "ابعتوه لـ٣٠ حد تعرفوهم واطلبوا رأيهم." },
  { en: "“I’ll think about it”", ar: "«هفكر وأرد»", tipEn: "Two days later: “It is still available if you like.”", tipAr: "بعد يومين ابعتوا: «القطعة لسه موجودة لو حابين»." },
  { en: "Orders lost in chat", ar: "الأوردرات تايهة في الشات", tipEn: "Give buyers a link where the address is required.", tipAr: "ادّوا العميل لينك فيه خانة العنوان إجبارية." },
];

function BoardGame({ ar }: Props) {
  const t = (en: string, arText: string) => (ar ? arText : en);
  const [picked, setPicked] = useState<number | null>(null);
  const card = picked === null ? null : squares[picked];

  return (
    <div className={`${styles.panel} p-6 sm:p-8`}>
      <h3 className="text-2xl font-bold">{t("Game 2: where are you stuck?", "اللعبة ٢: واقفين فين؟")}</h3>
      <p className="mt-2 text-[#aeb9c9]">{t("Tap your square and take its escape card.", "دوسوا على الخانة وخدوا كارت الهروب.")}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {squares.map((s, i) => (
          <button
            key={s.en}
            type="button"
            aria-pressed={picked === i}
            onClick={() => {
              setPicked(i);
              trackChallenge("game_board", { square: s.en });
            }}
            className={`${button} flex min-h-20 items-center justify-center rounded-2xl px-3 text-center ${
              picked === i ? "border border-[#fbf0cd] bg-gradient-to-b from-[#fbf0cd] to-[#dcb768] text-[#221703]" : "border border-[#dcb768]/30 bg-white/[0.04] text-[#f5f0e4] hover:border-[#dcb768]/70 hover:bg-white/[0.08]"
            }`}
          >
            {t(s.en, s.ar)}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-4 min-h-32">
        {card && (
          <div className="rounded-2xl border-2 border-dashed border-[#e8cb85] p-4">
            <p className="text-lg font-bold">{t(card.tipEn, card.tipAr)}</p>
            <a className="mt-2 inline-flex min-h-11 items-center font-bold text-[#e8cb85] underline underline-offset-4" href={challengeRegister} data-track="board_game">
              {t("Do it now in your own free store", "طبّقوها دلوقتي في متجركم المجاني")}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ChallengeGames({ ar }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <PriceGame ar={ar} />
      <BoardGame ar={ar} />
    </div>
  );
}
