"use client";

import { useTranslations } from "next-intl";
import classNames from "classnames";

interface Props {
  classname?: string;
  title?: string;
}

const Banner: React.FC<Props> = ({ classname, title }) => {
  const translation = useTranslations("common");

  return (
    <div
      title={translation("bannerImageAlt")}
      className={classNames(
        "relative w-full h-[292px] rounded-t-[15px] overflow-hidden flex items-center justify-center",
        classname
      )}
    >
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: "url('/images/banner-hero.png')" }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#003d00]/85 via-[#005900]/55 to-[#2eca7f]/40"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(46,202,127,0.25) 0%, transparent 40%)",
        }}
        aria-hidden
      />
      {title && (
        <h1 className="relative z-10 text-[#FFFFFF] text-[32px] tracking-wide font-bold drop-shadow-md">
          {title}
        </h1>
      )}
    </div>
  );
};

export { Banner };
