import { certificationItems, educationItems } from "../constants";
import SectionWrapper from "../hoc/SectionWrapper";
import { useLanguage } from "../utils/i18n";
import SectionHeading from "./SectionHeading";

const Records = ({ headingId, copyKey, items }) => {
  const { t } = useLanguage();

  return (
    <>
      <SectionHeading
        id={headingId}
        eyebrow={t(`${copyKey}.eyebrow`)}
        title={t(`${copyKey}.title`)}
        description={t(`${copyKey}.description`)}
      />

      <ol className="mt-12 flex flex-col gap-4">
        {items.map((item, index) => {
          const points = t(`${copyKey}.items.${item.id}.points`);
          const list = Array.isArray(points) ? points : [];

          return (
            <li key={item.id} className="surface p-6 sm:p-8">
              <p className="font-tech text-sm text-[#d5e2f4]">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                {t(`${copyKey}.items.${item.id}.title`)}
              </h3>
              <p className="mt-1 text-secondary">{t(`${copyKey}.items.${item.id}.context`)}</p>
              <ul className="mt-5 list-disc space-y-2 ps-5 leading-relaxed text-secondary">
                {list.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </>
  );
};

const Education = (props) => (
  <Records {...props} copyKey="education" items={educationItems} />
);

const Certifications = (props) => (
  <Records {...props} copyKey="certifications" items={certificationItems} />
);

export const EducationSection = SectionWrapper(Education, "education");
export const CertificationsSection = SectionWrapper(Certifications, "certifications");
