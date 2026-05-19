"use client";

import { PERSONAL_INFO } from "@/constants/personalInfo";
import { PersonalInfo } from "@/components/PersonalInfo";
import { Container } from "@/components/Container";
import { AboutMe } from "@/components/AboutMe";
import { Banner } from "@/components/Banner";
import { useTranslations } from "next-intl";
import { Hobby } from "@/components/Hobby";
import Image from "next/image";
import Link from "next/link";

const Home = () => {
  const translation = useTranslations("common");

  const notifySocialClick = (platform: "linkedin" | "website") => {
    fetch("/api/social-click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ platform }),
    }).catch((err) => {
      console.error("Failed to log social link click", err);
    });
  };

  return (
    <Container classname="my-[20px]">
      <div className="relative">
        <Banner classname="!h-[492px] sm:!h-[292px]" />
        <div className="absolute px-[40px] top-[40px] sm:top-auto sm:-bottom-[40px] w-full flex flex-col justify-center items-center sm:justify-between sm:flex-row sm:items-start">
          <div className="relative z-10 w-[275px] h-[275px] shrink-0">
            <div
              className="absolute -inset-1 rounded-[16px] bg-gradient-to-br from-[#2eca7f] via-[#005900] to-[#003d00] opacity-90 blur-sm"
              aria-hidden
            />
            <div className="relative h-full w-full overflow-hidden rounded-[15px] border-2 border-white/90 shadow-[0_12px_40px_rgba(0,89,0,0.45)]">
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#005900]/50 via-transparent to-transparent z-10 pointer-events-none"
                aria-hidden
              />
              <Image
                title={translation("profileImageAlt")}
                alt={translation("profileImageAlt")}
                className="relative h-full w-full object-cover object-top"
                src="/images/profileImage.png"
                width={275}
                height={275}
                priority
              />
            </div>
          </div>
          <div className="pt-[20px] flex flex-col items-center">
            <p className="text-[24px] sm:text-[28px] md:text-[32px] font-bold text-[#FFFFFF] tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
              {translation("name")} {translation("lastName")}
            </p>
            <p className="text-[#FFFFFF] text-[18px] tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
              {translation("position")}
            </p>
            <div className="flex items-center justify-center">
              <Link
                href={PERSONAL_INFO.linkedin.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => notifySocialClick("linkedin")}
              >
                <Image
                  title={translation("linkedinImageAlt")}
                  alt={translation("linkedinImageAlt")}
                  src="/images/linkedin.png"
                  className="invert"
                  height={50}
                  width={50}
                />
              </Link>
              <Link
                href={PERSONAL_INFO.website.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => notifySocialClick("website")}
              >
                <Image
                  title={translation("websiteImageAlt")}
                  alt={translation("websiteImageAlt")}
                  src="/images/favicon.png"
                  className="invert"
                  height={50}
                  width={50}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="pt-[60px] shadow rounded-b-[15px] p-[40px] bg-[#FFFFFF]">
        <div className="flex flex-col-reverse sm:flex-row gap-[40px] sm:gap-[15px] justify-between mb-[40px]">
          <AboutMe />
          <PersonalInfo />
        </div>
        <Hobby />
      </div>
    </Container>
  );
};

export default Home;
