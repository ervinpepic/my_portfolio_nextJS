import { GoArrowUpRight } from "react-icons/go";
import { Certificate } from "../../types/Certificate";
import DeleteBtn from "../forms/Buttons/DeleteBtn";
import { cardStyle } from "./CardStyle";

const BaseCardLayout = ({
  certificatesBySchool,
  sessionStatus,
  handleDelete,
  deleteLoading,
}: {
  certificatesBySchool: Record<string, Certificate[]>;
  handleDelete: (schoolName: string, certificateTitle: string) => void;
  deleteLoading: boolean;
  sessionStatus: string;
}) => {
  const {
    schoolNameClass,
    cardClass,
    certTitleClass,
    certSubtitleClass,
    paragraphClass,
    certLinkClass,
  } = cardStyle;

  return (
    <div className="space-y-4">
      {Object.entries(certificatesBySchool).map(
        ([schoolName, certificates]) => (
          <section key={schoolName}>
            <h2 className={schoolNameClass}>{schoolName}</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-4">
              {certificates.map((certificate, index) => (
                <div key={index} className={cardClass}>
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className={certTitleClass}>{certificate.title}</h3>
                        <h4 className={certSubtitleClass}>
                          {certificate.subtitle}
                        </h4>
                      </div>
                      {sessionStatus === "authenticated" && (
                        <DeleteBtn
                          deleteFunction={() =>
                            handleDelete(schoolName, certificate.title)
                          }
                          loading={deleteLoading}
                        />
                      )}
                    </div>
                    <p className={paragraphClass}>{certificate.description}</p>
                  </div>

                  {certificate.url && (
                    <div className="mt-5 border-t border-gh-border/70 pt-4">
                      <a
                        className={certLinkClass}
                        href={certificate.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>View Certificate</span>
                        <span
                          aria-hidden="true"
                          className="text-[10px] text-gh-muted/70"
                        >
                          <GoArrowUpRight />
                        </span>
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )
      )}
    </div>
  );
};

export default BaseCardLayout;
