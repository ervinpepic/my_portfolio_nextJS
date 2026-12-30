import { SkillGroup, Skills } from "../../types";

/** BaseCardLayout component representing a card layout for displaying skills and tools.
 *
 * @param {Skills} props - The props for the BaseCardLayout component.
 * @returns {JSX.Element} The rendered BaseCardLayout component.
 */
const SkillGroupList = ({ groups }: { groups: SkillGroup[] }) => (
  <div className="mt-4 space-y-2.5">
    {groups.map((group) => (
      <div
        key={group.name}
        className="flex flex-wrap items-center gap-1 sm:gap-1.5"
      >
        <span className="inline-flex items-center whitespace-nowrap rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400 sm:px-2.5">
          {group.name}
        </span>
        {group.items.map((item) => (
          <span
            key={item}
            className="inline-flex items-center whitespace-nowrap rounded-full border border-gh-border bg-gh-bg px-2 py-0.5 text-xs font-medium text-gh-text transition group-hover:border-gh-muted/40 sm:px-2.5"
          >
            {item}
          </span>
        ))}
      </div>
    ))}
  </div>
);

const BaseCardLayout = ({
  title,
  subtitles,
  programmingLang,
  otherSkills,
  primaryIcons,
  secondaryIcons,
}: Skills) => {
  return (
    <>
      {/* Card 1: Primary Domain */}
      <div className="group flex flex-col justify-between rounded-2xl border border-gh-border bg-gh-surface p-5 transition duration-200 hover:border-gh-muted/50 sm:p-6">
        <div>
          <h2 className="text-base font-semibold text-gh-text">{title}</h2>
          <p className="mt-0.5 text-sm text-gh-muted">{subtitles.first}</p>
          <SkillGroupList groups={programmingLang} />
        </div>

        {primaryIcons.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-gh-border/70 pt-3.5 text-lg text-gh-muted">
            {primaryIcons.map((Icon, index) => (
              <span
                key={index}
                className="inline-flex transition hover:text-gh-text"
              >
                <Icon />
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Card 2: Secondary Domain */}
      <div className="group flex flex-col justify-between rounded-2xl border border-gh-border bg-gh-surface p-5 transition duration-200 hover:border-gh-muted/50 sm:p-6">
        <div>
          <h2 className="text-base font-semibold text-gh-text">
            {subtitles.second}
          </h2>
          <p className="mt-0.5 text-sm text-gh-muted">{subtitles.secondDesc}</p>
          <SkillGroupList groups={otherSkills} />
        </div>

        {secondaryIcons.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-gh-border/70 pt-3.5 text-lg text-gh-muted">
            {secondaryIcons.map((Icon, index) => (
              <span
                key={index}
                className="inline-flex transition hover:text-gh-text"
              >
                <Icon />
              </span>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default BaseCardLayout;
