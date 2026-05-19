import { ResumeCard } from "@/components/ResumeCard";
import { LANGUAGE_SKILLS } from "@/constants/languageSkills";
import { useTranslations } from "next-intl";

const Languages = () => {
  const translation = useTranslations("languages");

  return (
    <div className="flex flex-col gap-[15px]">
      {LANGUAGE_SKILLS.map((language, index) => (
        <ResumeCard
          key={index}
          title={translation(language.titleKey)}
          percent={language.percent}
        />
      ))}
    </div>
  );
};

export { Languages };
